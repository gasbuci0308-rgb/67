import { useEffect, useState } from 'react';
import { ARCHIVE_DOCUMENTS, ArchiveDocument } from '../data/gddData';

const STORAGE_KEY = 'sombra_silencio_unlocked_archives_v1';
const UNLOCK_EVENT = 'sombra-archive-unlock-change';

const PICKUP_TO_ARCHIVE: Record<string, string> = {
  'ev-lap-1': 'doc-lap-1',
  'ev-lap-2': 'doc-lap-2',
  'ev-lap-3': 'doc-lap-3',
  'ev-1': 'doc-1',
  'ev-2': 'doc-1',
  'ev-3': 'doc-lock-2',
  'ev-4': 'doc-3',
  'ev-2b': 'doc-lock-6',
  'ev-sot-3': 'doc-3',
  'ev-sot-4': 'doc-lock-4',
  'pris-1': 'doc-lock-4',
  'ev-5': 'doc-lock-5',
  'ev-corr-2': 'doc-lock-5',
  'ev-corr-3': 'doc-lock-2',
  'ev-corr-4': 'doc-1',
  'ev-corr-5': 'doc-3',
  'ev-6': 'doc-lock-8',
  'ev-7': 'doc-lock-7',
  'ev-8': 'doc-lock-9',
  'ev-tv-4': 'doc-ctx-5',
  'ev-tv-5': 'doc-lock-8',
  'ev-tv-6': 'doc-lock-7',
  'ev-easter-1': 'doc-easter-sosa',
  'ev-pmajo-2': 'nota-hist-madres',
  'ev-pmajo-3': 'nota-hist-malvinas',
  'ev-pmajo-4': 'doc-lock-5',
  'ev-pmajo-5': 'doc-lock-2',
  'ev-pmajo-6': 'doc-lap-1',
  'ev-pmajo-7': 'doc-lock-6',
  'ev-easter-2': 'doc-easter-sable',
  'ev-mayo-2': 'doc-epilogo-2',
  'ev-mayo-3': 'nota-hist-abuelas',
  'ev-mayo-4': 'doc-lock-4',
  'ev-mayo-5': 'doc-lock-6',
  'ev-mayo-6': 'doc-easter-sosa',
  'ev-mayo-7': 'doc-easter-sable',
  'ev-mayo-8': 'doc-epilogo-1'
};

export function getUnlockedArchiveIds(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((id): id is string => typeof id === 'string');
  } catch {
    return [];
  }
}

export function isArchiveUnlocked(doc: ArchiveDocument, unlockedIds: string[]): boolean {
  if (!doc.bloqueadoPorDefecto) return true;
  return unlockedIds.includes(doc.id);
}

export function unlockArchiveByPickup(pickupId: string): ArchiveDocument | null {
  const targetDocId = PICKUP_TO_ARCHIVE[pickupId];
  if (!targetDocId || typeof window === 'undefined') return null;

  const doc = ARCHIVE_DOCUMENTS.find((d) => d.id === targetDocId);
  if (!doc) return null;

  const current = getUnlockedArchiveIds();
  if (current.includes(targetDocId)) {
    return null;
  }

  const next = [...current, targetDocId];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota issues gracefully
  }
  window.dispatchEvent(new CustomEvent(UNLOCK_EVENT, { detail: next }));
  return doc;
}

export function unlockVictoryArchives(): ArchiveDocument[] {
  if (typeof window === 'undefined') return [];
  const epilogueIds = ['doc-epilogo-1', 'doc-epilogo-2'];
  const current = getUnlockedArchiveIds();
  const newlyUnlocked: ArchiveDocument[] = [];
  const next = [...current];

  for (const id of epilogueIds) {
    if (!next.includes(id)) {
      const doc = ARCHIVE_DOCUMENTS.find((d) => d.id === id);
      if (doc) {
        next.push(id);
        newlyUnlocked.push(doc);
      }
    }
  }

  if (newlyUnlocked.length > 0) {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage quota issues gracefully
    }
    window.dispatchEvent(new CustomEvent(UNLOCK_EVENT, { detail: next }));
  }

  return newlyUnlocked;
}

export function resetUnlockedArchives(): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  window.dispatchEvent(new CustomEvent(UNLOCK_EVENT, { detail: [] }));
}

export function useUnlockedArchives(): string[] {
  const [unlockedIds, setUnlockedIds] = useState<string[]>(() => getUnlockedArchiveIds());

  useEffect(() => {
    const sync = () => setUnlockedIds(getUnlockedArchiveIds());
    const handleStorage = (e: StorageEvent) => {
      if (e.key === STORAGE_KEY) sync();
    };
    window.addEventListener(UNLOCK_EVENT, sync);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(UNLOCK_EVENT, sync);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  return unlockedIds;
}
