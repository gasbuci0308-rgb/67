import 'dotenv/config';
import { execFileSync } from 'node:child_process';
import crypto from 'node:crypto';
import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_VOICES = new Set(['Puck', 'Charon', 'Kore', 'Fenrir', 'Zephyr']);
const TTS_CACHE_DIR = path.resolve(__dirname, '.tts-cache');
const PRERECORDED_DIR = path.resolve(__dirname, 'public/audio/archives');
const GEMINI_DONE_MANIFEST = path.join(PRERECORDED_DIR, '.gemini-expressive-done.json');

const ttsAi = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  apiVersion: 'v1beta',
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build'
    }
  }
});

interface CachedTtsPayload {
  audioBase64: string;
  mimeType: string;
}

const ttsCache = new Map<string, CachedTtsPayload>();

function readGeminiDoneSet(): Set<string> {
  try {
    if (!fs.existsSync(GEMINI_DONE_MANIFEST)) return new Set();
    const arr = JSON.parse(fs.readFileSync(GEMINI_DONE_MANIFEST, 'utf-8')) as string[];
    return new Set(Array.isArray(arr) ? arr : []);
  } catch {
    return new Set();
  }
}

function markGeminiDone(docId: string): void {
  try {
    fs.mkdirSync(PRERECORDED_DIR, { recursive: true });
    const done = readGeminiDoneSet();
    done.add(docId);
    fs.writeFileSync(GEMINI_DONE_MANIFEST, JSON.stringify([...done], null, 2), 'utf-8');
  } catch {
    // Non-fatal
  }
}

function readPrerecordedGeminiMp3(docId: string): CachedTtsPayload | null {
  try {
    if (!docId || !/^[a-zA-Z0-9_-]+$/.test(docId)) return null;
    const done = readGeminiDoneSet();
    if (!done.has(docId)) return null;
    const mp3Path = path.join(PRERECORDED_DIR, `${docId}.mp3`);
    if (!fs.existsSync(mp3Path)) return null;
    const buf = fs.readFileSync(mp3Path);
    if (buf.length < 1000) return null;
    return { audioBase64: buf.toString('base64'), mimeType: 'audio/mpeg' };
  } catch {
    return null;
  }
}

function persistPrerecordedGeminiMp3(docId: string, wavBase64: string): void {
  try {
    if (!docId || !/^[a-zA-Z0-9_-]+$/.test(docId)) return;
    fs.mkdirSync(PRERECORDED_DIR, { recursive: true });
    const mp3Path = path.join(PRERECORDED_DIR, `${docId}.mp3`);
    const tmpWav = `${mp3Path}.tmp.wav`;
    fs.writeFileSync(tmpWav, Buffer.from(wavBase64, 'base64'));
    try {
      const isRadioDoc = docId === 'doc-2' || docId === 'doc-3' || docId === 'doc-lock-4';
      const args = ['-y', '-i', tmpWav];
      if (isRadioDoc) {
        args.push('-af', 'highpass=f=220,lowpass=f=4200,acompressor=threshold=-18dB:ratio=2.5');
      } else {
        args.push('-af', 'acompressor=threshold=-20dB:ratio=2');
      }
      args.push('-codec:a', 'libmp3lame', '-b:a', '128k', mp3Path);
      execFileSync('ffmpeg', args, { stdio: 'ignore' });
      markGeminiDone(docId);
    } finally {
      if (fs.existsSync(tmpWav)) fs.unlinkSync(tmpWav);
    }
  } catch {
    // Non-fatal if ffmpeg unavailable
  }
}

function readDiskTtsCache(hashKey: string): CachedTtsPayload | null {
  try {
    const filePath = path.join(TTS_CACHE_DIR, `${hashKey}.json`);
    if (!fs.existsSync(filePath)) return null;
    const raw = fs.readFileSync(filePath, 'utf-8');
    const parsed = JSON.parse(raw) as Partial<CachedTtsPayload>;
    if (typeof parsed.audioBase64 === 'string' && parsed.audioBase64.length > 0) {
      return {
        audioBase64: parsed.audioBase64,
        mimeType: typeof parsed.mimeType === 'string' ? parsed.mimeType : 'audio/wav'
      };
    }
  } catch {
    // Cache read failures are non-fatal
  }
  return null;
}

function writeDiskTtsCache(hashKey: string, payload: CachedTtsPayload): void {
  try {
    fs.mkdirSync(TTS_CACHE_DIR, { recursive: true });
    const filePath = path.join(TTS_CACHE_DIR, `${hashKey}.json`);
    fs.writeFileSync(filePath, JSON.stringify(payload), 'utf-8');
  } catch {
    // Cache write failures are non-fatal
  }
}

function classifyGeminiTtsError(err: unknown): { status: number; code: string; error: string } {
  const rawMessage = err instanceof Error ? err.message : String(err ?? '');
  const numericStatus =
    typeof err === 'object' && err !== null && 'status' in err
      ? Number((err as { status?: unknown }).status)
      : NaN;

  const isQuota =
    numericStatus === 429 ||
    rawMessage.includes('429') ||
    rawMessage.includes('RESOURCE_EXHAUSTED') ||
    rawMessage.toLowerCase().includes('quota');

  if (isQuota) {
    return {
      status: 429,
      code: 'QUOTA_EXCEEDED',
      error:
        'Se alcanzó el límite diario gratuito de Gemini TTS (10 lecturas/día). Podés usar las Voces Pregrabadas, la voz del navegador, o configurar una clave con facturación en Settings > Secrets.'
    };
  }

  const isAuth =
    numericStatus === 401 ||
    numericStatus === 403 ||
    rawMessage.includes('API_KEY') ||
    rawMessage.includes('PERMISSION_DENIED');

  if (isAuth) {
    return {
      status: 403,
      code: 'KEY_INVALID',
      error:
        'La clave GEMINI_API_KEY fue rechazada o no tiene permisos. Revisá tu configuración en Settings > Secrets.'
    };
  }

  return {
    status: 502,
    code: 'TTS_UPSTREAM_ERROR',
    error: 'No se pudo generar la lectura de voz desde el servidor en este momento.'
  };
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  app.use(express.json({ limit: '64kb' }));

  app.post('/api/archive-tts', async (req, res) => {
    try {
      const { docId, title, text, voiceName, voiceStyle, forceRegenerate } = req.body ?? {};

      if (typeof text !== 'string' || text.trim().length === 0) {
        res.status(400).json({ error: 'Falta el texto del archivo para leer.' });
        return;
      }

      if (text.length > 2800) {
        res.status(400).json({ error: 'El texto excede el límite permitido.' });
        return;
      }

      const safeVoice =
        typeof voiceName === 'string' && ALLOWED_VOICES.has(voiceName) ? voiceName : 'Charon';
      const safeStyle =
        typeof voiceStyle === 'string' && voiceStyle.trim().length > 0
          ? voiceStyle.trim().slice(0, 220)
          : 'Spanish narrator reading a declassified 1970s Argentine dossier clearly and gravely';

      const safeId = typeof docId === 'string' ? docId.slice(0, 40) : '';

      if (!forceRegenerate) {
        const prerecorded = readPrerecordedGeminiMp3(safeId);
        if (prerecorded) {
          res.json(prerecorded);
          return;
        }
      }

      const rawCacheKey = `flash38:${safeId}:${safeVoice}:${safeStyle}:${text}`;
      const hashKey = crypto.createHash('sha256').update(rawCacheKey).digest('hex');

      if (!forceRegenerate) {
        const memCached = ttsCache.get(hashKey);
        if (memCached) {
          res.json(memCached);
          return;
        }

        const diskCached = readDiskTtsCache(hashKey);
        if (diskCached) {
          ttsCache.set(hashKey, diskCached);
          res.json(diskCached);
          return;
        }
      }

      if (!process.env.GEMINI_API_KEY) {
        res.status(500).json({
          code: 'MISSING_KEY',
          error: 'No se encontró GEMINI_API_KEY en el servidor. Configurala en Settings > Secrets.'
        });
        return;
      }

      const spokenText =
        typeof title === 'string' && title.trim().length > 0
          ? `${title.trim()}. ${text.trim()}`
          : text.trim();

      const response = await ttsAi.models.generateContent({
        model: 'gemini-3.8-flash-tts',
        contents: [
          {
            role: 'user',
            parts: [
              {
                text: spokenText,
                speechMetadata: {
                  style: safeStyle
                }
              }
            ]
          }
        ],
        config: {
          responseModalities: ['AUDIO'],
          speechConfig: {
            voiceConfig: {
              prebuiltVoiceConfig: { voiceName: safeVoice }
            }
          }
        }
      });

      const inlineData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
      const base64Audio = inlineData?.data;
      const mimeType = inlineData?.mimeType || 'audio/wav';

      if (!base64Audio) {
        res.status(502).json({
          code: 'EMPTY_AUDIO',
          error: 'El servicio de voz no devolvió audio para este documento.'
        });
        return;
      }

      const payload: CachedTtsPayload = { audioBase64: base64Audio, mimeType };
      ttsCache.set(hashKey, payload);
      writeDiskTtsCache(hashKey, payload);
      persistPrerecordedGeminiMp3(safeId, base64Audio);

      res.json(payload);
    } catch (err: unknown) {
      const classified = classifyGeminiTtsError(err);
      if (classified.status === 429) {
        console.warn('Límite de cuota gratuita alcanzado en /api/archive-tts (HTTP 429).');
      } else {
        console.warn(`Error controlado en /api/archive-tts (${classified.code}):`, classified.status);
      }
      res.status(classified.status).json({
        code: classified.code,
        error: classified.error
      });
    }
  });

  if (process.env.NODE_ENV === 'production') {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distPath, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build not found');
      }
    });
  } else {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
