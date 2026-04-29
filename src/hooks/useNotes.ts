'use client';

import { useState, useCallback } from 'react';

const NOTES_KEY = 'alchimie-section-notes';

function readNotes(): Record<string, string> {
  if (typeof window === 'undefined') return {};
  try {
    const stored = localStorage.getItem(NOTES_KEY);
    if (stored) return JSON.parse(stored) as Record<string, string>;
  } catch { /* ignore */ }
  return {};
}

function writeNotes(data: Record<string, string>) {
  try {
    localStorage.setItem(NOTES_KEY, JSON.stringify(data));
  } catch { /* ignore */ }
}

export function useNotes() {
  const [notes, setNotes] = useState<Record<string, string>>(() => readNotes());

  const setNote = useCallback((sectionId: string, text: string) => {
    setNotes(prev => {
      const updated = { ...prev };
      if (text.trim()) {
        updated[sectionId] = text;
      } else {
        delete updated[sectionId];
      }
      writeNotes(updated);
      return updated;
    });
  }, []);

  const getNote = useCallback(
    (sectionId: string) => notes[sectionId] ?? '',
    [notes]
  );

  const hasNote = useCallback(
    (sectionId: string) => !!notes[sectionId]?.trim(),
    [notes]
  );

  const clearAllNotes = useCallback(() => {
    const empty: Record<string, string> = {};
    writeNotes(empty);
    setNotes(empty);
  }, []);

  return {
    notes,
    setNote,
    getNote,
    hasNote,
    clearAllNotes,
  };
}
