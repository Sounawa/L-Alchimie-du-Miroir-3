'use client';

import { useMemo, useCallback } from 'react';
import { useLocalStorageState } from './useLocalStorageState';

const STORAGE_KEY = 'alchimie-reading-times';
const WORDS_PER_MINUTE = 200;
const EMPTY_TIMES: Record<string, number> = {};

export function useReadingTime() {
  const [readingTimes, setReadingTimes] = useLocalStorageState<Record<string, number>>(
    STORAGE_KEY,
    EMPTY_TIMES,
  );

  const totalReadingTime = useMemo(() => {
    return Object.values(readingTimes).reduce((sum, t) => sum + t, 0);
  }, [readingTimes]);

  const refreshReadingTimes = useCallback(() => {
    try {
      const sectionIds = [
        'cover', 'avertissement', 'sommaire', 'introduction',
        'point-noir', 'noms-divins', 'dhikr-coeur', 'etats-spirituels',
        'qiyam-al-layl', 'seance-nocturne', 'programme-40-jours', 'annexes',
        'quatrieme-de-couverture',
      ];
      const times: Record<string, number> = {};
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const stripped = (el.textContent ?? '').replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim();
          const wordCount = stripped.length === 0 ? 0 : stripped.split(' ').length;
          times[id] = Math.max(1, Math.ceil(wordCount / WORDS_PER_MINUTE));
        }
      }
      setReadingTimes(times);
    } catch {
      // Ignore errors
    }
  }, [setReadingTimes]);

  return { readingTimes, totalReadingTime, refreshReadingTimes };
}
