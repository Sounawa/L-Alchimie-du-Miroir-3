'use client';

import { useCallback, useEffect } from 'react';
import { useLocalStorageState } from './useLocalStorageState';

const THEME_KEY = 'alchimie-theme';

export type Theme = 'dark' | 'light';

const DEFAULT_THEME: Theme = 'dark';

function applyThemeToDOM(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove('theme-dark', 'theme-light');
  root.classList.add(theme === 'light' ? 'theme-light' : 'theme-dark');
}

export function useTheme() {
  const [theme, setTheme] = useLocalStorageState<Theme>(THEME_KEY, DEFAULT_THEME);

  // Apply theme to DOM whenever it changes
  useEffect(() => {
    applyThemeToDOM(theme);
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((prev: Theme) => (prev === 'dark' ? 'light' : 'dark'));
  }, [setTheme]);

  return {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
    isLight: theme === 'light',
  };
}
