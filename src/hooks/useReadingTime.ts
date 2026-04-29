'use client';

import { useState, useMemo } from 'react';

const STORAGE_KEY = 'alchimie-reading-times';
const WORDS_PER_MINUTE = 200;

function readCachedTimes(): Record<string, number> {
  if (typeof window === 'undefined') return {};
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function writeCachedTimes(times: Record<string, number>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(times));
  } catch {
    // Ignore write errors
  }
}

export function useReadingTime() {
  const [readingTimes, setReadingTimes] = useState(readCachedTimes);

  const totalReadingTime = useMemo(() => {
    return Object.values(readingTimes).reduce((sum, t) => sum + t, 0);
  }, [readingTimes]);

  const refreshReadingTimes = useMemo(() => {
    return () => {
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
        writeCachedTimes(times);
        setReadingTimes(times);
      } catch {
        // Ignore errors
      }
    };
  }, []);

  return { readingTimes, totalReadingTime, refreshReadingTimes };
}
