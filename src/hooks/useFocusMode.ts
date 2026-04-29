'use client';

import { useState, useCallback } from 'react';

const STORAGE_KEY = 'alchimie-focus-mode';

function readFocusMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

function writeFocusMode(value: boolean): void {
  try {
    localStorage.setItem(STORAGE_KEY, String(value));
  } catch {
    // Ignore write errors
  }
}

export function useFocusMode() {
  const [focusMode, setFocusMode] = useState(readFocusMode);

  const toggleFocusMode = useCallback(() => {
    setFocusMode(prev => {
      const next = !prev;
      writeFocusMode(next);
      return next;
    });
  }, []);

  const exitFocusMode = useCallback(() => {
    setFocusMode(false);
    writeFocusMode(false);
  }, []);

  return { focusMode, toggleFocusMode, exitFocusMode };
}
