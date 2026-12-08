import 'dotenv/config';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { GoogleGenAI } from '@google/genai';
import { ARCHIVE_DOCUMENTS, type ArchiveDocument } from '../src/data/gddData';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const OUTPUT_DIR = path.resolve(__dirname, '../public/audio/archives');

const FLASH_38_IDS = new Set([
  'doc-lock-4',
  'doc-2',
  'doc-ctx-3',
  'doc-3',
  'doc-lock-5',
  'doc-lock-7',
  'doc-lock-8',
  'doc-lock-9'
]);

const STYLE_DIRECTIVES_25: Record<string, string> = {
  'doc-ctx-1': 'Say cautiously, gravely, and quietly in an Argentine Spanish accent',
  'doc-ctx-2': 'Say solemnly, darkly, and slowly in an Argentine Spanish accent',
  'doc-ctx-4': 'Say urgently and seriously in low tones in an Argentine Spanish accent',
  'doc-1': 'Say soberly and gravely like a classified documentary narrator in Argentine Spanish',
  'doc-lock-2': 'Say quietly, tensely, and deliberately in an Argentine Spanish accent',
  'doc-ctx-5': 'Say urgently and tensely like a clandestine radio operator in Argentine Spanish',
  'doc-lock-6': 'Say solemnly and heavily with deep quiet gravity in Argentine Spanish'
};

function wrapPcmAsWav(pcmBuffer: Buffer, sampleRate = 24000, channels = 1, bitsPerSample = 16): Buffer {
  const byteRate = (sampleRate * channels * bitsPerSample) / 8;
  const blockAlign = (channels * bitsPerSample) / 8;
  const header = Buffer.alloc(44);
  header.write('RIFF', 0);
  header.writeUInt32LE(36 + pcmBuffer.length, 4);
  header.write('WAVE', 8);
  header.write('fmt ', 12);
  header.writeUInt32LE(16, 16);
  header.writeUInt16LE(1, 20);
  header.writeUInt16LE(channels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write('data', 36);
  header.writeUInt32LE(pcmBuffer.length, 40);
  return Buffer.concat([header, pcmBuffer]);
}

function buildDramaticText(doc: ArchiveDocument): string {
  // Subtle natural pauses and breaths for expressive Gemini 3.8 acting
  if (doc.id === 'doc-lock-4') {
    return `${doc.codigo}. ${doc.titulo}. <breath> ${doc.contenido.replace('. ', '... <breath> ')}`;
  }
  if (doc.id === 'doc-ctx-3') {
    return `${doc.codigo}. ${doc.titulo}. <breath> ${doc.contenido}`;
  }
  if (doc.id === 'doc-2') {
    return `${doc.codigo}. ${doc.titulo}. ${doc.contenido}`;
  }
  return `${doc.codigo}. ${doc.titulo}. ${doc.contenido}`;
}

async function synthesizeWithGemini38(
  ai: GoogleGenAI,
  doc: ArchiveDocument
): Promise<Buffer> {
  const response = await ai.models.generateContent({
    model: 'gemini-3.8-flash-tts',
    contents: [
      {
        role: 'user',
        parts: [
          {
            text: buildDramaticText(doc),
            speechMetadata: {
              style: doc.vozEstilo
            }
          }
        ]
      }
    ],
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: doc.vozNombre }
        }
      }
    }
  });

  const inline = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
  if (!inline?.data) throw new Error('Empty audio from gemini-3.8-flash-tts');
  const buf = Buffer.from(inline.data, 'base64');
  return buf.subarray(0, 4).toString('ascii') === 'RIFF' ? buf : wrapPcmAsWav(buf);
}

async function synthesizeWithGemini25(
  ai: GoogleGenAI,
  doc: ArchiveDocument
): Promise<Buffer> {
  const directive =
    STYLE_DIRECTIVES_25[doc.id] ||
    'Say gravely, tensely, and soberly in an Argentine Spanish accent';
  const promptText = `${directive}: ${doc.codigo}. ${doc.titulo}. ${doc.contenido}`;

  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-preview-tts',
    contents: [
      {
        role: 'user',
        parts: [{ text: promptText }]
      }
    ],
    config: {
      responseModalities: ['AUDIO'],
      speechConfig: {
        voiceConfig: {
          prebuiltVoiceConfig: { voiceName: doc.vozNombre }
        }
      }
    }
  });

  const inline = response.candidates?.[0]?.content?.parts?.[0]?.inlineData;
  if (!inline?.data) throw new Error('Empty audio from gemini-2.5-flash-preview-tts');
  const buf = Buffer.from(inline.data, 'base64');
  return buf.subarray(0, 4).toString('ascii') === 'RIFF' ? buf : wrapPcmAsWav(buf);
}

function encodeWavToMp3(wavBuffer: Buffer, mp3Path: string, isRadioDoc: boolean): void {
  const tmpWav = `${mp3Path}.tmp.wav`;
  fs.writeFileSync(tmpWav, wavBuffer);
  try {
    const args = ['-y', '-i', tmpWav];
    if (isRadioDoc) {
      // Subtle vintage 1978 AM tape warmth while preserving total voice clarity
      args.push('-af', 'highpass=f=220,lowpass=f=4200,acompressor=threshold=-18dB:ratio=2.5');
    } else {
      args.push('-af', 'acompressor=threshold=-20dB:ratio=2');
    }
    args.push('-codec:a', 'libmp3lame', '-b:a', '128k', mp3Path);
    execFileSync('ffmpeg', args, { stdio: 'ignore' });
  } finally {
    if (fs.existsSync(tmpWav)) fs.unlinkSync(tmpWav);
  }
}

async function run() {
  if (!process.env.GEMINI_API_KEY) {
    throw new Error('GEMINI_API_KEY missing');
  }

  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const markerFile = path.join(OUTPUT_DIR, '.gemini-expressive-done.json');
  const doneSet = new Set<string>(
    fs.existsSync(markerFile)
      ? (JSON.parse(fs.readFileSync(markerFile, 'utf-8')) as string[])
      : []
  );

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    apiVersion: 'v1beta',
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
  });

  // Order: prioritized Gemini 3.8 docs first, then Gemini 2.5 docs
  const ordered = [
    ...ARCHIVE_DOCUMENTS.filter((d) => FLASH_38_IDS.has(d.id)),
    ...ARCHIVE_DOCUMENTS.filter((d) => !FLASH_38_IDS.has(d.id))
  ];

  let flash38Exhausted = false;
  let flash25Exhausted = false;

  for (const doc of ordered) {
    if (doneSet.has(doc.id)) {
      console.log(`[SKIP] ${doc.id} already recorded with Gemini expressive voice`);
      continue;
    }

    const prefer38 = FLASH_38_IDS.has(doc.id);
    let wavBuf: Buffer | null = null;
    let modelUsed = '';

    if (prefer38 && !flash38Exhausted) {
      try {
        wavBuf = await synthesizeWithGemini38(ai, doc);
        modelUsed = 'gemini-3.8-flash-tts';
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
          flash38Exhausted = true;
          console.warn(`[QUOTA] gemini-3.8-flash-tts exhausted, falling back to 2.5 for ${doc.id}`);
        } else {
          console.warn(`[ERR 3.8] ${doc.id}: ${msg.slice(0, 140)}`);
        }
      }
    }

    if (!wavBuf && !flash25Exhausted) {
      try {
        wavBuf = await synthesizeWithGemini25(ai, doc);
        modelUsed = 'gemini-2.5-flash-preview-tts';
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) {
          flash25Exhausted = true;
          console.warn(`[QUOTA] gemini-2.5-flash-preview-tts exhausted on ${doc.id}`);
        } else {
          console.warn(`[ERR 2.5] ${doc.id}: ${msg.slice(0, 140)}`);
        }
      }
    }

    if (!wavBuf && !flash38Exhausted) {
      try {
        wavBuf = await synthesizeWithGemini38(ai, doc);
        modelUsed = 'gemini-3.8-flash-tts';
      } catch (err) {
        console.warn(`[RETRY 3.8 FAIL] ${doc.id}: ${err instanceof Error ? err.message.slice(0, 140) : err}`);
      }
    }

    if (!wavBuf) {
      console.warn(`[KEPT EXISTING] ${doc.id} (could not upgrade due to quota)`);
      continue;
    }

    const mp3Path = path.join(OUTPUT_DIR, `${doc.id}.mp3`);
    const isRadioDoc = doc.id === 'doc-2' || doc.id === 'doc-3' || doc.id === 'doc-lock-4';
    encodeWavToMp3(wavBuf, mp3Path, isRadioDoc);
    const size = fs.statSync(mp3Path).size;
    doneSet.add(doc.id);
    fs.writeFileSync(markerFile, JSON.stringify([...doneSet], null, 2), 'utf-8');
    console.log(`[OK] ${doc.id}.mp3 (${modelUsed}, ${doc.vozNombre}, ${size} bytes)`);
  }
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
