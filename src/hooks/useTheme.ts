'use client';

import { useState, useEffect, useCallback } from 'react';

const THEME_KEY = 'alchimie-theme';

export type Theme = 'dark' | 'light';

function readTheme(): Theme {
  if (typeof window === 'undefined') return 'dark';
  try {
    const stored = localStorage.getItem(THEME_KEY);
    if (stored === 'light' || stored === 'dark') return stored;
  } catch { /* ignore */ }
  return 'dark';
}

function applyThemeToDOM(theme: Theme) {
  const root = document.documentElement;
  root.classList.remove('theme-dark', 'theme-light');
  root.classList.add(theme === 'light' ? 'theme-light' : 'theme-dark');
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => readTheme());

  // Apply theme to DOM on mount
  useEffect(() => {
    applyThemeToDOM(theme);
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(prev => {
      const next: Theme = prev === 'dark' ? 'light' : 'dark';
      try {
        localStorage.setItem(THEME_KEY, next);
      } catch { /* ignore */ }
      applyThemeToDOM(next);
      return next;
    });
  }, []);

  return {
    theme,
    toggleTheme,
    isDark: theme === 'dark',
    isLight: theme === 'light',
  };
}
