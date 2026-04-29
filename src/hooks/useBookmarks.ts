'use client';

import { useState, useCallback } from 'react';

const BOOKMARKS_KEY = 'alchimie-bookmarks';

function readBookmarks(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(BOOKMARKS_KEY);
    if (stored) return JSON.parse(stored) as string[];
  } catch { /* ignore */ }
  return [];
}

function writeBookmarks(data: string[]) {
  try {
    localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(data));
  } catch { /* ignore */ }
}

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useState<string[]>(() => readBookmarks());

  const toggleBookmark = useCallback((sectionId: string) => {
    setBookmarks(prev => {
      const updated = prev.includes(sectionId)
        ? prev.filter(id => id !== sectionId)
        : [...prev, sectionId];
      writeBookmarks(updated);
      return updated;
    });
  }, []);

  const isBookmarked = useCallback(
    (sectionId: string) => bookmarks.includes(sectionId),
    [bookmarks]
  );

  return {
    bookmarks,
    toggleBookmark,
    isBookmarked,
  };
}
