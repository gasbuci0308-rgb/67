import React, { useEffect, useRef, useState } from 'react';
import {
  Volume2,
  Square,
  FileText,
  Radio,
  Crosshair,
  Eye,
  Shield,
  MapPin,
  Loader2,
  AlertCircle,
  Lock,
  RotateCcw,
  BookOpen
} from 'lucide-react';
import {
  GAME_CONCEPT,
  ARSENAL_DATA,
  BESTIARY_DATA,
  LEVELS_DATA,
  ARCHIVE_DOCUMENTS
} from '../data/gddData';
import { soundEngine } from '../audio/soundEngine';
import {
  isArchiveUnlocked,
  resetUnlockedArchives,
  useUnlockedArchives
} from '../utils/archiveUnlocks';

export const DossierLoreView: React.FC<{ onLaunchProto: () => void }> = ({ onLaunchProto }) => {
  const [truthLevel, setTruthLevel] = useState(35);

  const activeThreshold =
    truthLevel <= 25
      ? GAME_CONCEPT.mecanicaVerdad.niveles[0]
      : truthLevel <= 50
      ? GAME_CONCEPT.mecanicaVerdad.niveles[1]
      : truthLevel <= 75
      ? GAME_CONCEPT.mecanicaVerdad.niveles[2]
      : GAME_CONCEPT.mecanicaVerdad.niveles[3];

  return (
    <div className="space-y-14">
      {/* Classified Dossier Masthead */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start border-b border-stone-800 pb-12">
        <div className="lg:col-span-8 space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono text-stone-400">
            <span className="text-red-500 font-semibold">EXPEDIENTE GDD-01</span>
            <span aria-hidden="true">·</span>
            <span>LA PLATA Y BUENOS AIRES 1974–1983</span>
            <span aria-hidden="true">·</span>
            <span>TERROR PSICOLÓGICO EN PRIMERA PERSONA</span>
          </div>

          <h1 className="font-display text-4xl sm:text-6xl font-bold tracking-tight text-[#e7e2d8] uppercase leading-none text-balance">
            {GAME_CONCEPT.titulo}
          </h1>

          <p className="font-mono text-sm text-amber-500/90 tracking-wide">
            {GAME_CONCEPT.subtitulo}
          </p>

          <p className="text-stone-300 text-base sm:text-lg leading-relaxed max-w-2xl">
            {GAME_CONCEPT.logline}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={onLaunchProto}
              className="px-6 py-3 bg-[#991b1b] hover:bg-[#b91c1c] text-white font-display text-sm tracking-wider uppercase transition-colors cursor-pointer"
            >
              Probar Prototipo Primera Persona
            </button>
            <span className="text-xs font-mono text-stone-500">
              Motor raycasting 2.5D · 5 fases encadenadas
            </span>
          </div>
        </div>

        {/* Archival Stamp Card */}
        <div className="lg:col-span-4 dossier-surface border border-stone-800 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-stone-400">CLASIFICACIÓN DE ARCHIVO</span>
            <span className="noir-stamp px-2 py-0.5 text-[10px] font-mono font-bold">
              DESCLASIFICADO
            </span>
          </div>
          <dl className="divide-y divide-stone-800/80 text-xs font-mono">
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-stone-500">Género</dt>
              <dd className="text-stone-200 text-right">Survival Horror Táctico FPS</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-stone-500">Escenario</dt>
              <dd className="text-stone-200 text-right">La Plata · Avellaneda · Corrientes · TV 78</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-stone-500">Período Histórico</dt>
              <dd className="text-stone-200 text-right tabular-nums">1974 – 1983</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-stone-500">Protagonista</dt>
              <dd className="text-stone-200 text-right">{GAME_CONCEPT.protagonista.nombre}</dd>
            </div>
            <div className="py-2.5 flex justify-between gap-4">
              <dt className="text-stone-500">Objetivo</dt>
              <dd className="text-amber-400 text-right">Rescate, verdad y democracia</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Protagonist File: Martín Sosa */}
      <section className="dossier-surface border border-stone-800 p-6 sm:p-8 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-800 pb-4">
          <div>
            <div className="text-xs font-mono text-red-500 uppercase tracking-widest">
              Legajo del Enlace Clandestino
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#e7e2d8] uppercase mt-1">
              {GAME_CONCEPT.protagonista.nombre}
            </h2>
          </div>
          <span className="text-xs font-mono text-amber-400">
            {GAME_CONCEPT.protagonista.edad}
          </span>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-stone-300 leading-relaxed">
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono text-stone-400 uppercase tracking-wider">
              Motivación Personal · La Búsqueda de Lucía
            </div>
            <p>{GAME_CONCEPT.protagonista.motivacion}</p>
          </div>
          <div className="space-y-1.5">
            <div className="text-[11px] font-mono text-red-400 uppercase tracking-wider">
              Sacrificio Final · Planta TV 78
            </div>
            <p>{GAME_CONCEPT.protagonista.destino}</p>
          </div>
        </div>
      </section>

      {/* Narrative Arc 1974 - 1981 */}
      <section className="space-y-6">
        <div className="space-y-1">
          <div className="text-xs font-mono text-stone-500 uppercase tracking-widest">
            01. Sinopsis y Arco Narrativo
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#e7e2d8] uppercase">
            De los primeros hostigamientos al golpe y la apertura
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {GAME_CONCEPT.actos.map((acto) => (
            <article
              key={acto.periodo}
              className="dossier-surface border border-stone-800 p-6 flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="text-[11px] font-mono text-red-500 tracking-wider">
                  {acto.periodo}
                </div>
                <h3 className="font-display text-xl font-semibold text-[#e7e2d8] uppercase">
                  {acto.titulo}
                </h3>
                <p className="text-sm text-stone-300 leading-relaxed">{acto.resumen}</p>
              </div>
              <div className="pt-4 border-t border-stone-800/80 text-[11px] font-mono text-stone-500">
                Archivo Histórico · Memoria y Resistencia
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Core Mechanic: El Peso de la Verdad (Interactive Simulator) */}
      <section className="dossier-surface border border-stone-800 p-6 sm:p-8 space-y-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 space-y-3">
            <div className="text-xs font-mono text-amber-500 uppercase tracking-widest">
              02. Mecánica Central del Sistema
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#e7e2d8] uppercase">
              {GAME_CONCEPT.mecanicaVerdad.nombre}
            </h2>
            <p className="text-sm text-stone-300 leading-relaxed">
              {GAME_CONCEPT.mecanicaVerdad.descripcion}
            </p>
          </div>

          <div className="lg:col-span-6 bg-[#0a0a0c] border border-stone-800 p-5 space-y-4">
            <div className="flex items-center justify-between text-xs font-mono">
              <label htmlFor="truth-slider" className="text-stone-400">
                SIMULADOR DE ARCHIVO RECUPERADO
              </label>
              <span className="text-amber-400 font-bold tabular-nums">{truthLevel}% VERDAD</span>
            </div>
            <input
              id="truth-slider"
              type="range"
              min={0}
              max={100}
              value={truthLevel}
              onChange={(e) => setTruthLevel(Number(e.target.value))}
              className="w-full accent-red-700 cursor-pointer"
            />
            <div className="pt-2 border-t border-stone-800 space-y-1.5">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-stone-500">{activeThreshold.umbral}</span>
                <span className="text-red-400 font-semibold uppercase">
                  {activeThreshold.estado}
                </span>
              </div>
              <p className="text-sm text-stone-200 leading-relaxed">{activeThreshold.efecto}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Audiovisual & Diegetic HUD Direction */}
      <section className="space-y-6">
        <div className="space-y-1">
          <div className="text-xs font-mono text-stone-500 uppercase tracking-widest">
            03. Dirección Audiovisual y HUD Diegético
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#e7e2d8] uppercase">
            Estética de Buenos Aires nocturna bajo lluvia
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="dossier-surface border border-stone-800 p-6 space-y-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-amber-500">
              Iluminación Chiaroscuro
            </h3>
            <p className="text-sm text-stone-300 leading-relaxed">
              {GAME_CONCEPT.direccionAudiovisual.iluminacion}
            </p>
          </div>
          <div className="dossier-surface border border-stone-800 p-6 space-y-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-amber-500">
              Arquitectura y Textura Porteña
            </h3>
            <p className="text-sm text-stone-300 leading-relaxed">
              {GAME_CONCEPT.direccionAudiovisual.estetica}
            </p>
          </div>
          <div className="dossier-surface border border-stone-800 p-6 space-y-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-amber-500">
              Diseño Sonoro e Interferencias AM
            </h3>
            <p className="text-sm text-stone-300 leading-relaxed">
              {GAME_CONCEPT.direccionAudiovisual.sonido}
            </p>
          </div>
          <div className="dossier-surface border border-stone-800 p-6 space-y-2">
            <h3 className="font-mono text-xs uppercase tracking-wider text-amber-500">
              Interfaz Diegética de Supervivencia
            </h3>
            <p className="text-sm text-stone-300 leading-relaxed">
              {GAME_CONCEPT.direccionAudiovisual.hudDiegetico}
            </p>
          </div>
        </div>
      </section>

      {/* Canonical Tragic & Democratic Ending */}
      <section className="space-y-6 border-t border-stone-800 pt-10">
        <div className="space-y-1">
          <div className="text-xs font-mono text-red-500 uppercase tracking-widest">
            04. Desenlace Canónico · Sacrificio y Democracia
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#e7e2d8] uppercase">
            {GAME_CONCEPT.finalTragico.titulo}
          </h2>
          <p className="text-sm text-stone-400">{GAME_CONCEPT.finalTragico.subtitulo}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {GAME_CONCEPT.finalTragico.capitulos.map((cap, idx) => (
            <article
              key={cap.fecha}
              className={`border p-6 space-y-3 ${
                idx === 0
                  ? 'bg-[#150c0e] border-red-900/70'
                  : idx === 2
                  ? 'bg-[#121310] border-amber-800/60'
                  : 'bg-[#121215] border-stone-800'
              }`}
            >
              <div className="text-[11px] font-mono text-amber-400 tracking-wider">
                {cap.fecha}
              </div>
              <h3 className="font-display text-xl font-bold text-[#e7e2d8] uppercase">
                {cap.encabezado}
              </h3>
              <p className="text-sm text-stone-300 leading-relaxed">{cap.texto}</p>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};

export const ArsenalView: React.FC = () => {
  return (
    <div className="space-y-10">
      <div className="border-b border-stone-800 pb-6 space-y-2">
        <div className="text-xs font-mono text-red-500 uppercase tracking-widest">
          Registro Balístico · 1974–1983
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#e7e2d8] uppercase">
          Arsenal de Supervivencia: Pistola .45 y Cuchillo Tramontina
        </h2>
        <p className="text-sm text-stone-400 max-w-2xl">
          Martín Sosa no es un soldado, sino un tipógrafo clandestino: solo cuenta con una vieja
          Ballester-Molina .45 y un cuchillo Tramontina de cocina. Cada bala cuenta y rompe el
          silencio de la cuadra; el cuchillo no hace ruido y nunca se agota.
        </p>
      </div>

      {/* Tactical Comparison Table */}
      <div className="overflow-x-auto border border-stone-800 dossier-surface">
        <table className="w-full text-left border-collapse text-xs font-mono">
          <thead>
            <tr className="border-b border-stone-800 bg-[#0d0d10] text-stone-400 uppercase">
              <th className="py-3.5 px-4">Arma</th>
              <th className="py-3.5 px-4">Calibre</th>
              <th className="py-3.5 px-4">Cargador</th>
              <th className="py-3.5 px-4">Radio Acústico</th>
              <th className="py-3.5 px-4">Impacto en Sigilo y Cordura</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-800/80 text-stone-300">
            {ARSENAL_DATA.map((w) => (
              <tr key={w.id} className="hover:bg-stone-900/50 transition-colors">
                <td className="py-3.5 px-4 font-semibold text-[#e7e2d8]">
                  {w.nombre}
                  <div className="text-[10px] text-stone-500 font-normal mt-0.5">{w.codigo}</div>
                </td>
                <td className="py-3.5 px-4 tabular-nums">{w.calibre}</td>
                <td className="py-3.5 px-4 tabular-nums">{w.cargador}</td>
                <td className="py-3.5 px-4 tabular-nums text-amber-400">{w.ruidoMetros} m</td>
                <td className="py-3.5 px-4 font-sans text-xs text-stone-300">{w.impactoCordura}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Detailed Weapon Files */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ARSENAL_DATA.map((w) => (
          <article key={w.id} className="dossier-surface border border-stone-800 p-6 space-y-4">
            <div className="flex items-start justify-between gap-4 border-b border-stone-800 pb-3">
              <div>
                <div className="text-[11px] font-mono text-stone-500">
                  {w.codigo} · {w.origen}
                </div>
                <h3 className="font-display text-2xl font-bold text-[#e7e2d8] uppercase mt-1">
                  {w.nombre}
                </h3>
              </div>
              <Crosshair className="w-5 h-5 text-red-500 shrink-0" />
            </div>

            <div className="space-y-2.5 text-sm">
              <p className="text-stone-300">
                <strong className="text-stone-100">Ventajas:</strong> {w.ventajas}
              </p>
              <p className="text-stone-300">
                <strong className="text-stone-100">Desventajas:</strong> {w.desventajas}
              </p>
              <p className="text-stone-400">
                <strong className="text-stone-200">Sigilo y Retroceso:</strong> {w.sigilo}.{' '}
                {w.retroceso}.
              </p>
            </div>

            <div className="pt-3 border-t border-stone-800/80 text-xs font-mono text-amber-500/90">
              Aplicación en campo: {w.usoTactico}
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export const BestiaryView: React.FC = () => {
  const [filter, setFilter] = useState<'Todas' | 'Humana' | 'Sobrenatural'>('Todas');
  const items =
    filter === 'Todas'
      ? BESTIARY_DATA
      : BESTIARY_DATA.filter((item) => item.categoria === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-800 pb-6">
        <div className="space-y-2">
          <div className="text-xs font-mono text-red-500 uppercase tracking-widest">
            Inteligencia de Campo · Amenaza Dual
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#e7e2d8] uppercase">
            Bestiario: Represión Armada y Terror Espectral
          </h2>
          <p className="text-sm text-stone-400 max-w-2xl">
            Dos arquetipos de fuerzas tácticas humanas y tres manifestaciones sobrenaturales nacidas
            de la censura, las escuchas ilegales y la desaparición forzada.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#121215] border border-stone-800 self-start">
          {(['Todas', 'Humana', 'Sobrenatural'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap ${
                filter === cat
                  ? 'bg-[#991b1b] text-white'
                  : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {items.map((enemy) => (
          <article
            key={enemy.id}
            className="dossier-surface border border-stone-800 p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-6"
          >
            <div className="lg:col-span-4 space-y-2 border-b lg:border-b-0 lg:border-r border-stone-800 pb-4 lg:pb-0 lg:pr-6">
              <div className="flex items-center gap-2 text-xs font-mono">
                {enemy.categoria === 'Humana' ? (
                  <Shield className="w-4 h-4 text-red-500" />
                ) : (
                  <Eye className="w-4 h-4 text-amber-500" />
                )}
                <span className="text-stone-400 uppercase">{enemy.subtitulo}</span>
              </div>
              <h3 className="font-display text-2xl font-bold text-[#e7e2d8] uppercase">
                {enemy.nombre}
              </h3>
              <div className="text-xs font-mono text-red-400 pt-2">{enemy.amenaza}</div>
            </div>

            <div className="lg:col-span-8 space-y-3 text-sm text-stone-300 leading-relaxed">
              <p>
                <strong className="text-stone-100">Morfología y Estética:</strong> {enemy.apariencia}
              </p>
              <p>
                <strong className="text-stone-100">Comportamiento e IA:</strong>{' '}
                {enemy.comportamientoIA}
              </p>
              <p className="text-amber-400/90 font-mono text-xs pt-2 border-t border-stone-800/80">
                <strong>Contramedida táctica:</strong> {enemy.debilidad}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export const LevelsView: React.FC<{ onLaunchProto: () => void }> = ({ onLaunchProto }) => {
  return (
    <div className="space-y-8">
      <div className="border-b border-stone-800 pb-6 space-y-2">
        <div className="text-xs font-mono text-red-500 uppercase tracking-widest">
          Cartografía Clandestina · La Plata y Buenos Aires
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#e7e2d8] uppercase">
          Diseño de 5 Niveles Clave
        </h2>
        <p className="text-sm text-stone-400 max-w-2xl">
          Cinco escenarios encadenados cronológicamente: desde la Noche de los Lápices en La Plata
          (septiembre de 1976) hasta la imprenta de Avellaneda, el sótano clandestino, Avenida
          Corrientes y la Planta TV 78 del Mundial.
        </p>
      </div>

      <div className="space-y-6">
        {LEVELS_DATA.map((lvl) => (
          <article
            key={lvl.id}
            className="dossier-surface border border-stone-800 p-6 sm:p-8 space-y-6"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-stone-800 pb-4">
              <div className="flex items-baseline gap-4">
                <span className="font-display text-4xl font-bold text-red-600 tabular-nums">
                  {lvl.numero}
                </span>
                <div>
                  <div className="text-xs font-mono text-amber-500 flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5" /> {lvl.ubicacion} · {lvl.anio}
                  </div>
                  <h3 className="font-display text-2xl font-bold text-[#e7e2d8] uppercase mt-1">
                    {lvl.titulo}
                  </h3>
                </div>
              </div>
              <button
                onClick={onLaunchProto}
                className="px-4 py-2 border border-stone-700 hover:border-red-600 text-xs font-mono text-stone-200 hover:text-white transition-colors self-start sm:self-auto cursor-pointer"
              >
                Jugar Nivel en Primera Persona
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 text-sm">
              <div className="lg:col-span-6 space-y-3">
                <p className="text-stone-300 leading-relaxed">{lvl.sinopsis}</p>
                <p className="text-stone-400 leading-relaxed">
                  <strong className="text-stone-200">Arquitectura y Flujo:</strong>{' '}
                  {lvl.arquitectura}
                </p>
              </div>
              <div className="lg:col-span-3 space-y-2">
                <div className="text-xs font-mono text-stone-400 uppercase">
                  Narrativa Ambiental
                </div>
                <ul className="space-y-2 text-xs text-stone-300 list-disc list-inside">
                  {lvl.narrativaAmbiental.map((n, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-3 space-y-2">
                <div className="text-xs font-mono text-amber-500 uppercase">
                  Objetivos Tácticos
                </div>
                <ul className="space-y-2 text-xs text-stone-300 list-disc list-inside">
                  {lvl.objetivos.map((o, idx) => (
                    <li key={idx} className="leading-relaxed">
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

const TTS_BROWSER_CACHE_NAME = 'sombra-archive-tts-v1';

type VoiceEngine = 'prerecorded' | 'gemini';

const VOICE_INTENTION_LABELS: Record<string, string> = {
  Charon: 'Voz grave, sobria y contenida',
  Fenrir: 'Voz tensa, seca y autoritaria',
  Kore: 'Voz femenina seria e inquietante',
  Puck: 'Voz alerta, cautelosa y urgente',
  Zephyr: 'Voz grave, firme y emotiva'
};

async function readBrowserTtsCache(
  engine: VoiceEngine,
  docId: string,
  voiceName: string
): Promise<string | null> {
  try {
    if (typeof window === 'undefined' || !('caches' in window)) return null;
    const cache = await window.caches.open(TTS_BROWSER_CACHE_NAME);
    const match = await cache.match(
      `/__tts_cache/${encodeURIComponent(engine)}_${encodeURIComponent(docId)}_${encodeURIComponent(voiceName)}`
    );
    if (!match) return null;
    const dataUrl = await match.text();
    return dataUrl.startsWith('data:') ? dataUrl : null;
  } catch {
    return null;
  }
}

async function writeBrowserTtsCache(
  engine: VoiceEngine,
  docId: string,
  voiceName: string,
  dataUrl: string
): Promise<void> {
  try {
    if (typeof window === 'undefined' || !('caches' in window)) return;
    const cache = await window.caches.open(TTS_BROWSER_CACHE_NAME);
    await cache.put(
      `/__tts_cache/${encodeURIComponent(engine)}_${encodeURIComponent(docId)}_${encodeURIComponent(voiceName)}`,
      new Response(dataUrl, { headers: { 'Content-Type': 'text/plain' } })
    );
  } catch {
    // Non-fatal if browser blocks Cache API
  }
}

export const ArchivesView: React.FC<{ onLaunchProto?: () => void }> = ({
  onLaunchProto
}) => {
  const unlockedIds = useUnlockedArchives();
  const [filter, setFilter] = useState<
    'Todos' | 'Notas Escritas' | 'Con Audio' | 'Desbloqueados' | 'Bloqueados'
  >('Todos');
  const [voiceEngine, setVoiceEngine] = useState<VoiceEngine>('prerecorded');
  const [confirmReset, setConfirmReset] = useState(false);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [speechMode, setSpeechMode] = useState<'tts' | 'browser' | null>(null);
  const [loadingId, setLoadingId] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [quotaExceeded, setQuotaExceeded] = useState(false);
  const [lastFailedDocId, setLastFailedDocId] = useState<string | null>(null);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const cacheRef = useRef<Record<string, string>>({});

  const stopPlayback = () => {
    if (abortRef.current) {
      abortRef.current.abort();
      abortRef.current = null;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    soundEngine.stopRadioTape();
    setPlayingId(null);
    setSpeechMode(null);
    setLoadingId(null);
  };

  useEffect(() => {
    return () => {
      stopPlayback();
    };
  }, []);

  const handleEngineChange = (nextEngine: VoiceEngine) => {
    if (nextEngine === voiceEngine) return;
    stopPlayback();
    setErrorMsg(null);
    setLastFailedDocId(null);
    setVoiceEngine(nextEngine);
    soundEngine.playClick(460);
  };

  const unlockedCount = ARCHIVE_DOCUMENTS.filter((doc) =>
    isArchiveUnlocked(doc, unlockedIds)
  ).length;
  const totalCount = ARCHIVE_DOCUMENTS.length;
  const progressPct = Math.round((unlockedCount / totalCount) * 100);

  const visibleDocs = ARCHIVE_DOCUMENTS.filter((doc) => {
    const open = isArchiveUnlocked(doc, unlockedIds);
    if (filter === 'Notas Escritas') return !doc.tieneAudio;
    if (filter === 'Con Audio') return doc.tieneAudio;
    if (filter === 'Desbloqueados') return open;
    if (filter === 'Bloqueados') return !open;
    return true;
  });

  const playBrowserSpeech = (doc: (typeof ARCHIVE_DOCUMENTS)[number]) => {
    if (!isArchiveUnlocked(doc, unlockedIds)) return;

    if (playingId === doc.id && speechMode === 'browser') {
      soundEngine.playClick(340);
      stopPlayback();
      return;
    }

    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      setErrorMsg('Este navegador no soporta síntesis de voz local.');
      return;
    }

    stopPlayback();
    soundEngine.playClick(480);

    const utterance = new SpeechSynthesisUtterance(
      `${doc.codigo}. ${doc.titulo}. ${doc.contenido}`
    );
    utterance.lang = 'es-AR';

    const voices = window.speechSynthesis.getVoices();
    const spanishVoice =
      voices.find((v) => v.lang.toLowerCase().startsWith('es-ar')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('es-419')) ||
      voices.find((v) => v.lang.toLowerCase().startsWith('es'));
    if (spanishVoice) {
      utterance.voice = spanishVoice;
    }

    const voiceTuning: Record<string, { pitch: number; rate: number }> = {
      Charon: { pitch: 0.85, rate: 0.94 },
      Fenrir: { pitch: 0.8, rate: 0.98 },
      Kore: { pitch: 1.06, rate: 0.96 },
      Puck: { pitch: 1.0, rate: 1.02 },
      Zephyr: { pitch: 0.94, rate: 0.92 }
    };
    const tuning = voiceTuning[doc.vozNombre] || { pitch: 0.95, rate: 0.96 };
    utterance.pitch = tuning.pitch;
    utterance.rate = tuning.rate;

    utterance.onend = () => {
      setPlayingId(null);
      setSpeechMode(null);
    };
    utterance.onerror = () => {
      setPlayingId(null);
      setSpeechMode(null);
    };

    setPlayingId(doc.id);
    setSpeechMode('browser');
    window.speechSynthesis.speak(utterance);
  };

  const toggleVoiceReading = async (doc: (typeof ARCHIVE_DOCUMENTS)[number]) => {
    if (!isArchiveUnlocked(doc, unlockedIds)) {
      return;
    }
    setErrorMsg(null);
    setLastFailedDocId(null);

    if (playingId === doc.id || loadingId === doc.id) {
      soundEngine.playClick(340);
      stopPlayback();
      return;
    }

    stopPlayback();
    soundEngine.playClick(520);

    const engine = voiceEngine;
    const cacheKey = `${engine}:${doc.id}:${doc.vozNombre}`;

    const playAudioUrl = (srcUrl: string) => {
      const audio = new Audio(srcUrl);
      audioRef.current = audio;
      setPlayingId(doc.id);
      setSpeechMode('tts');
      setLoadingId(null);
      audio.onended = () => {
        if (audioRef.current === audio) {
          audioRef.current = null;
        }
        setPlayingId(null);
        setSpeechMode(null);
      };
      audio.onerror = () => {
        if (audioRef.current === audio) {
          audioRef.current = null;
        }
        setPlayingId(null);
        setSpeechMode(null);
        setErrorMsg('No se pudo reproducir el audio generado para este archivo.');
      };
      audio.play().catch(() => {
        setPlayingId(null);
        setSpeechMode(null);
        setErrorMsg('El navegador bloqueó la reproducción automática; volvé a hacer clic.');
      });
    };

    if (engine === 'prerecorded') {
      playAudioUrl(`/audio/archives/${encodeURIComponent(doc.id)}.mp3`);
      return;
    }

    if (cacheRef.current[cacheKey]) {
      playAudioUrl(cacheRef.current[cacheKey]);
      return;
    }

    const browserCachedUrl = await readBrowserTtsCache(engine, doc.id, doc.vozNombre);
    if (browserCachedUrl) {
      cacheRef.current[cacheKey] = browserCachedUrl;
      playAudioUrl(browserCachedUrl);
      return;
    }

    const controller = new AbortController();
    abortRef.current = controller;
    setLoadingId(doc.id);

    const endpoint = '/api/archive-tts';

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          docId: doc.id,
          title: `${doc.codigo}. ${doc.titulo}`,
          text: doc.contenido,
          voiceName: doc.vozNombre,
          voiceStyle: doc.vozEstilo
        })
      });

      const data = await res.json();
      if (!res.ok) {
        if (res.status === 429 || data?.code === 'QUOTA_EXCEEDED') {
          setQuotaExceeded(true);
        }
        setLastFailedDocId(doc.id);
        throw new Error(data?.error || 'Error al sintetizar la lectura del archivo.');
      }

      if (!data?.audioBase64) {
        throw new Error('No se recibió audio desde el servidor.');
      }

      const dataUrl = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
      cacheRef.current[cacheKey] = dataUrl;
      void writeBrowserTtsCache(engine, doc.id, doc.vozNombre, dataUrl);
      playAudioUrl(dataUrl);
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      setLoadingId(null);
      setPlayingId(null);
      setSpeechMode(null);
      setLastFailedDocId(doc.id);
      setErrorMsg(
        err instanceof Error ? err.message : 'No se pudo generar la lectura de este archivo.'
      );
    }
  };

  const lastFailedDoc = lastFailedDocId
    ? ARCHIVE_DOCUMENTS.find((d) => d.id === lastFailedDocId)
    : undefined;
  const supportsBrowserSpeech = typeof window !== 'undefined' && 'speechSynthesis' in window;

  return (
    <div className="space-y-8">
      <div className="border-b border-stone-800 pb-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="space-y-2">
            <div className="text-xs font-mono text-red-500 uppercase tracking-widest">
              Archivo Clasificado de la Resistencia · 1974–1983
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#e7e2d8] uppercase text-balance">
              Documentos, Cintas y Notas Históricas de la Dictadura
            </h2>
            <p className="text-sm text-stone-400 max-w-2xl leading-relaxed">
              Reúne expedientes sonoros con locución pregrabada, cintas interceptadas y crónicas
              históricas de solo texto sobre hechos reales de la dictadura argentina (1976–1983),
              además de legajos que se desclasifican durante las cinco fases del juego.
            </p>
          </div>

          <div className="flex flex-col items-start lg:items-end gap-3 shrink-0">
            {/* Voice Engine Selector */}
            <div className="flex items-center gap-1 p-1 bg-[#121215] border border-stone-800">
              <button
                onClick={() => handleEngineChange('prerecorded')}
                className={`px-3 py-1.5 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  voiceEngine === 'prerecorded'
                    ? 'bg-amber-700 text-white'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
                title="Audios pregrabados con la intención vocal de cada archivo"
              >
                Voces Pregrabadas
              </button>
              <button
                onClick={() => handleEngineChange('gemini')}
                className={`px-3 py-1.5 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  voiceEngine === 'gemini'
                    ? 'bg-[#991b1b] text-white'
                    : 'text-stone-400 hover:text-stone-200'
                }`}
                title="Síntesis en vivo Gemini 3.8 TTS (requiere cuota disponible en API Key)"
              >
                Gemini TTS (Vivo)
              </button>
            </div>

            {/* Archive Status Filter */}
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#121215] border border-stone-800">
              {(
                ['Todos', 'Notas Escritas', 'Con Audio', 'Desbloqueados', 'Bloqueados'] as const
              ).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1.5 text-xs font-mono transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    filter === tab
                      ? 'bg-[#991b1b] text-white'
                      : 'text-stone-400 hover:text-stone-200'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Declassification Progress Meter & Optional Reset */}
        <div className="bg-[#121215] border border-stone-800 px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-stone-300">PROGRESO DE DESCLASIFICACIÓN</span>
              <span className="text-amber-400 font-semibold tabular-nums">
                {unlockedCount} / {totalCount} ARCHIVOS ({progressPct}%)
              </span>
            </div>
            <div className="w-full h-1.5 bg-[#09090b] overflow-hidden">
              <div
                className="h-full bg-[#991b1b] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-2">
            {unlockedIds.length > 0 && !confirmReset && (
              <button
                onClick={() => setConfirmReset(true)}
                className="px-3 py-1.5 text-xs font-mono border border-stone-700 text-stone-400 hover:text-white hover:border-stone-500 transition-colors flex items-center gap-1.5 whitespace-nowrap cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Reiniciar Progreso
              </button>
            )}
            {confirmReset && (
              <div className="flex items-center gap-2 text-xs font-mono">
                <span className="text-stone-400">¿Volver a sellar?</span>
                <button
                  onClick={() => {
                    stopPlayback();
                    resetUnlockedArchives();
                    setConfirmReset(false);
                  }}
                  className="px-2.5 py-1 bg-[#991b1b] hover:bg-[#b91c1c] text-white cursor-pointer whitespace-nowrap"
                >
                  Confirmar
                </button>
                <button
                  onClick={() => setConfirmReset(false)}
                  className="px-2.5 py-1 border border-stone-700 text-stone-300 hover:text-white cursor-pointer whitespace-nowrap"
                >
                  Cancelar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {errorMsg && (
        <div className="bg-red-950/40 border border-red-800/80 px-4 py-3 text-xs font-mono text-red-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-2.5">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0 mt-0.5 sm:mt-0" />
            <span>{errorMsg}</span>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {voiceEngine === 'gemini' && (
              <button
                onClick={() => handleEngineChange('prerecorded')}
                className="px-3 py-1.5 border border-amber-500 bg-amber-900/40 hover:bg-amber-800/60 text-amber-200 hover:text-white transition-colors whitespace-nowrap cursor-pointer"
              >
                Usar Voces Pregrabadas
              </button>
            )}
            {lastFailedDoc && supportsBrowserSpeech && (
              <button
                onClick={() => playBrowserSpeech(lastFailedDoc)}
                className="px-3 py-1.5 border border-stone-600 bg-[#141418] hover:border-amber-400 text-stone-200 hover:text-white transition-colors whitespace-nowrap cursor-pointer flex items-center gap-1.5"
              >
                <Volume2 className="w-3.5 h-3.5" /> Voz del navegador
              </button>
            )}
          </div>
        </div>
      )}

      {visibleDocs.length === 0 ? (
        <div className="bg-[#121215] border border-stone-800 p-8 text-center space-y-3">
          <p className="font-mono text-xs text-stone-400">
            No hay archivos en esta categoría todavía.
          </p>
          {onLaunchProto && (
            <button
              onClick={onLaunchProto}
              className="px-5 py-2 bg-[#991b1b] hover:bg-[#b91c1c] text-white text-xs font-mono uppercase cursor-pointer"
            >
              Ir al Prototipo FPS
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {visibleDocs.map((doc) => {
            const unlocked = isArchiveUnlocked(doc, unlockedIds);
            const isPlaying = playingId === doc.id;
            const isLoading = loadingId === doc.id;
            const traitLabel =
              VOICE_INTENTION_LABELS[doc.vozNombre] || 'Voz clasificada con intención dramática';

            if (!unlocked) {
              return (
                <article
                  key={doc.id}
                  className="bg-[#0e0e11] border border-stone-800/90 p-6 flex flex-col justify-between space-y-5"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-red-500 font-semibold">{doc.codigo}</span>
                      <span className="text-stone-500">{doc.fecha}</span>
                    </div>
                    <div className="text-[10px] font-mono text-stone-500 tracking-wider uppercase">
                      {doc.fasePista || 'SECTOR CLASIFICADO'} · {doc.origen}
                    </div>
                    <h3 className="font-display text-xl font-bold text-stone-400 uppercase flex items-center gap-2">
                      <Lock className="w-4 h-4 text-red-600 shrink-0" />
                      <span>Expediente Sellado</span>
                    </h3>

                    <div className="bg-[#08080a] border border-stone-800 p-4 space-y-2.5">
                      <div className="flex items-center justify-between gap-3">
                        <span className="noir-stamp px-2 py-0.5 text-[10px] font-mono font-bold">
                          CLASIFICADO · PISTA REQUERIDA
                        </span>
                      </div>
                      <p className="font-mono text-xs text-stone-400 leading-relaxed">
                        El texto y la grabación de este archivo permanecerán ocultos hasta que
                        encuentres su pista correspondiente dentro del juego.
                      </p>
                      <p className="font-mono text-xs text-amber-400/90 leading-relaxed pt-1 border-t border-stone-800/70">
                        Pista de búsqueda: {doc.pistaUbicacion}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-stone-800 flex items-center justify-between gap-4">
                    <span className="text-[11px] font-mono text-stone-500">
                      Audio bloqueado hasta desclasificar
                    </span>
                    {onLaunchProto && (
                      <button
                        onClick={onLaunchProto}
                        className="px-3.5 py-2 text-xs font-mono border border-stone-700 hover:border-red-600 text-stone-200 hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        Buscar en Prototipo
                      </button>
                    )}
                  </div>
                </article>
              );
            }

            const isTextOnly = !doc.tieneAudio;

            return (
              <article
                key={doc.id}
                className={`dossier-surface border p-6 flex flex-col justify-between space-y-5 transition-colors ${
                  isPlaying
                    ? 'border-amber-600/80'
                    : isTextOnly
                    ? 'border-stone-800/90'
                    : 'border-stone-800'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between text-[11px] font-mono">
                    <span className="text-red-500 font-semibold">{doc.codigo}</span>
                    <span className="text-stone-500">{doc.fecha}</span>
                  </div>
                  <div className="text-[10px] font-mono text-stone-400 tracking-wider uppercase">
                    {doc.clasificacion} · {doc.origen}
                  </div>
                  <h3 className="font-display text-xl font-bold text-[#e7e2d8] uppercase flex items-center gap-2">
                    {isTextOnly ? (
                      <BookOpen className="w-4 h-4 text-red-400 shrink-0" />
                    ) : (
                      <FileText className="w-4 h-4 text-amber-500 shrink-0" />
                    )}
                    <span>{doc.titulo}</span>
                  </h3>
                  <p className="font-mono text-xs text-stone-300 leading-relaxed bg-[#0a0a0c] border border-stone-800/90 p-4">
                    {doc.contenido}
                  </p>
                </div>

                {isTextOnly ? (
                  <div className="pt-3 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
                    <span className="text-stone-300">Nota Histórica · Solo Texto</span>
                    <span className="text-[10px] text-stone-500">
                      {doc.frecuencia || 'Archivo documental de memoria'}
                    </span>
                  </div>
                ) : (
                  <div className="pt-3 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3">
                    <div className="space-y-0.5 text-[11px] font-mono">
                      <div className="flex items-center gap-2 text-stone-300">
                        <Radio
                          className={`w-3.5 h-3.5 ${
                            isPlaying ? 'text-red-500 animate-pulse' : 'text-amber-500'
                          }`}
                        />
                        <span>
                          {isPlaying
                            ? `Leyendo${speechMode === 'browser' ? ' (Navegador)' : ''}: ${doc.vozRol}`
                            : doc.vozRol}
                        </span>
                      </div>
                      <div className="text-[10px] text-stone-500 pl-5">
                        {doc.frecuencia} ·{' '}
                        {voiceEngine === 'prerecorded' ? traitLabel : `Gemini (${doc.vozNombre})`}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {quotaExceeded && voiceEngine === 'gemini' && supportsBrowserSpeech && !isPlaying && (
                        <button
                          onClick={() => playBrowserSpeech(doc)}
                          className="px-3 py-2 text-xs font-mono border border-amber-700/80 text-amber-300 hover:border-amber-500 hover:text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
                          title="Lectura local con la voz del navegador mientras la cuota diaria esté agotada"
                        >
                          Voz Navegador
                        </button>
                      )}

                      <button
                        onClick={() => toggleVoiceReading(doc)}
                        className={`px-3.5 py-2 text-xs font-mono flex items-center gap-2 border transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                          isPlaying
                            ? 'bg-[#991b1b] border-[#b91c1c] text-white'
                            : isLoading
                            ? 'bg-stone-900 border-amber-600/70 text-amber-400'
                            : 'border-stone-700 text-stone-200 hover:border-amber-500 hover:text-white'
                        }`}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-3.5 h-3.5 animate-spin" /> Generando Voz...
                          </>
                        ) : isPlaying ? (
                          <>
                            <Square className="w-3 h-3 fill-current" /> Detener Lectura
                          </>
                        ) : (
                          <>
                            <Volume2 className="w-3.5 h-3.5" /> Escuchar Archivo
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
};
