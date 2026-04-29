'use client';

import { useCallback } from 'react';
import { useLocalStorageState } from './useLocalStorageState';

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

function idToOption(id: string): FontSizeOption {
  const found = fontSizeOptions.find((o) => o.id === id);
  return found ?? DEFAULT_SIZE;
}

export function useFontSize() {
  const [fontId, setFontId] = useLocalStorageState<string>(FONT_SIZE_KEY, DEFAULT_SIZE.id);
  const fontSize = idToOption(fontId);

  const setFontSizeById = useCallback(
    (id: string) => {
      if (fontSizeOptions.find((o) => o.id === id)) {
        setFontId(id);
      }
    },
    [setFontId],
  );

  const increaseFontSize = useCallback(() => {
    const currentIdx = fontSizeOptions.findIndex((o) => o.id === fontId);
    if (currentIdx < fontSizeOptions.length - 1) {
      setFontId(fontSizeOptions[currentIdx + 1].id);
    }
  }, [fontId, setFontId]);

  const decreaseFontSize = useCallback(() => {
    const currentIdx = fontSizeOptions.findIndex((o) => o.id === fontId);
    if (currentIdx > 0) {
      setFontId(fontSizeOptions[currentIdx - 1].id);
    }
  }, [fontId, setFontId]);

  return {
    fontSize,
    setFontSize: setFontSizeById,
    increaseFontSize,
    decreaseFontSize,
  };
}
