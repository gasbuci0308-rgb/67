/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import {
  DossierLoreView,
  ArsenalView,
  BestiaryView,
  LevelsView,
  ArchivesView
} from './components/DossierViews';
import { DoomFpsPrototype } from './components/DoomFpsPrototype';
import { soundEngine } from './audio/soundEngine';

type ActiveSection = 'dossier' | 'arsenal' | 'bestiario' | 'niveles' | 'archivos' | 'prototipo';

export default function App() {
  const [section, setSection] = useState<ActiveSection>('dossier');

  const navigate = (next: ActiveSection) => {
    if (next !== 'prototipo') {
      soundEngine.stopRainAmbience();
    }
    if (next !== 'archivos') {
      soundEngine.stopRadioTape();
    }
    soundEngine.playClick(460);
    setSection(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#09090b] text-[#e7e2d8] archive-grain flex flex-col">
      {/* Three-Zone Top Bar Contract */}
      <header className="sticky top-0 z-50 bg-[#0b0b0e]/90 backdrop-blur-md border-b border-stone-800/80 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-8">
          <button
            onClick={() => navigate('dossier')}
            className="font-display text-lg sm:text-xl font-bold tracking-wider uppercase text-[#e7e2d8] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Sombra y Silencio
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-stone-400">
            {(
              [
                ['dossier', 'Dossier'],
                ['arsenal', 'Arsenal'],
                ['bestiario', 'Bestiario'],
                ['niveles', 'Niveles'],
                ['archivos', 'Archivos']
              ] as const
            ).map(([key, label]) => (
              <button
                key={key}
                onClick={() => navigate(key)}
                className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  section === key
                    ? 'text-[#e7e2d8] underline decoration-red-600 decoration-2 underline-offset-8'
                    : 'hover:text-stone-200'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>

          <div className="flex items-center shrink-0">
            <button
              onClick={() => navigate('prototipo')}
              className={`px-4 py-2 text-xs font-display font-semibold tracking-wider uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                section === 'prototipo'
                  ? 'bg-amber-600 text-black'
                  : 'bg-[#991b1b] hover:bg-[#b91c1c] text-white'
              }`}
            >
              Prototipo FPS
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Secondary Navigation */}
      <nav className="flex md:hidden overflow-x-auto gap-4 px-6 py-2.5 bg-[#0f0f12] border-b border-stone-800 text-xs font-mono text-stone-400">
        {(
          [
            ['dossier', 'Dossier'],
            ['arsenal', 'Arsenal'],
            ['bestiario', 'Bestiario'],
            ['niveles', 'Niveles'],
            ['archivos', 'Archivos'],
            ['prototipo', 'Prototipo']
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            onClick={() => navigate(key)}
            className={`whitespace-nowrap shrink-0 pb-0.5 ${
              section === key
                ? 'text-[#e7e2d8] border-b border-red-600'
                : 'text-stone-400'
            }`}
          >
            {label}
          </button>
        ))}
      </nav>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-6 py-8 sm:py-12">
        {section === 'dossier' && <DossierLoreView onLaunchProto={() => navigate('prototipo')} />}
        {section === 'arsenal' && <ArsenalView />}
        {section === 'bestiario' && <BestiaryView />}
        {section === 'niveles' && <LevelsView onLaunchProto={() => navigate('prototipo')} />}
        {section === 'archivos' && <ArchivesView onLaunchProto={() => navigate('prototipo')} />}
        {section === 'prototipo' && <DoomFpsPrototype onOpenArchives={() => navigate('archivos')} />}
      </main>

      {/* Quiet Archival Footer */}
      {section !== 'prototipo' && (
        <footer className="border-t border-stone-800/80 px-6 py-6 text-xs font-mono text-stone-500">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
            <span>Archivo de Diseño · Sombra y Silencio (La Plata y Buenos Aires, 1974–1983)</span>
            <span>Memoria, Verdad y Democracia</span>
          </div>
        </footer>
      )}
    </div>
  );
}
