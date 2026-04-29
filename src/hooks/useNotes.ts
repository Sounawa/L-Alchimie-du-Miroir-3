'use client';

import { useCallback } from 'react';
import { useLocalStorageState } from './useLocalStorageState';

const NOTES_KEY = 'alchimie-section-notes';
const EMPTY_NOTES: Record<string, string> = {};

export function useNotes() {
  const [notes, setNotes] = useLocalStorageState<Record<string, string>>(NOTES_KEY, EMPTY_NOTES);

  const setNote = useCallback(
    (sectionId: string, text: string) => {
      setNotes((prev) => {
        const updated = { ...prev };
        if (text.trim()) {
          updated[sectionId] = text;
        } else {
          delete updated[sectionId];
        }
        return updated;
      });
    },
    [setNotes],
  );

  const getNote = useCallback(
    (sectionId: string) => notes[sectionId] ?? '',
    [notes],
  );

  const hasNote = useCallback(
    (sectionId: string) => !!notes[sectionId]?.trim(),
    [notes],
  );

  const clearAllNotes = useCallback(() => {
    setNotes({});
  }, [setNotes]);

  return {
    notes,
    setNote,
    getNote,
    hasNote,
    clearAllNotes,
  };
}
