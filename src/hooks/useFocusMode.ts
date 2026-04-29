'use client';

import { useCallback } from 'react';
import { useLocalStorageState } from './useLocalStorageState';

const STORAGE_KEY = 'alchimie-focus-mode';

export function useFocusMode() {
  const [focusMode, setFocusModeRaw] = useLocalStorageState<boolean>(STORAGE_KEY, false);

  const toggleFocusMode = useCallback(() => {
    setFocusModeRaw((prev) => !prev);
  }, [setFocusModeRaw]);

  const exitFocusMode = useCallback(() => {
    setFocusModeRaw(false);
  }, [setFocusModeRaw]);

  // Sync theme class to DOM whenever focusMode changes
  // (handled in page.tsx via className)

  return { focusMode, toggleFocusMode, exitFocusMode };
}
