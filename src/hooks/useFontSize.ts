'use client';

import { useState, useCallback } from 'react';

const FONT_SIZE_KEY = 'alchimie-font-size';

export interface FontSizeOption {
  id: string;
  label: string;
  size: number;
}

export const fontSizeOptions: FontSizeOption[] = [
  { id: 'petit', label: 'Petit', size: 14 },
  { id: 'normal', label: 'Normal', size: 17 },
  { id: 'grand', label: 'Grand', size: 20 },
  { id: 'tres-grand', label: 'Très grand', size: 23 },
  { id: 'immense', label: 'Immense', size: 26 },
];

const DEFAULT_SIZE = fontSizeOptions[1]; // "normal" 17px

function readFontSize(): FontSizeOption {
  if (typeof window === 'undefined') return DEFAULT_SIZE;
  try {
    const stored = localStorage.getItem(FONT_SIZE_KEY);
    if (stored) {
      const found = fontSizeOptions.find(o => o.id === stored);
      if (found) return found;
    }
  } catch { /* ignore */ }
  return DEFAULT_SIZE;
}

export function useFontSize() {
  const [fontSize, setFontSize] = useState<FontSizeOption>(() => readFontSize());

  const setFontSizeById = useCallback((id: string) => {
    const option = fontSizeOptions.find(o => o.id === id);
    if (!option) return;
    setFontSize(option);
    try {
      localStorage.setItem(FONT_SIZE_KEY, option.id);
    } catch { /* ignore */ }
  }, []);

  const increaseFontSize = useCallback(() => {
    const currentIdx = fontSizeOptions.findIndex(o => o.id === fontSize.id);
    if (currentIdx < fontSizeOptions.length - 1) {
      const next = fontSizeOptions[currentIdx + 1];
      setFontSize(next);
      try {
        localStorage.setItem(FONT_SIZE_KEY, next.id);
      } catch { /* ignore */ }
    }
  }, [fontSize]);

  const decreaseFontSize = useCallback(() => {
    const currentIdx = fontSizeOptions.findIndex(o => o.id === fontSize.id);
    if (currentIdx > 0) {
      const prev = fontSizeOptions[currentIdx - 1];
      setFontSize(prev);
      try {
        localStorage.setItem(FONT_SIZE_KEY, prev.id);
      } catch { /* ignore */ }
    }
  }, [fontSize]);

  return {
    fontSize,
    setFontSize: setFontSizeById,
    increaseFontSize,
    decreaseFontSize,
  };
}
