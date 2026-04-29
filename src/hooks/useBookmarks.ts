'use client';

import { useCallback } from 'react';
import { useLocalStorageState } from './useLocalStorageState';

const BOOKMARKS_KEY = 'alchimie-bookmarks';
const EMPTY_BOOKMARKS: string[] = [];

export function useBookmarks() {
  const [bookmarks, setBookmarks] = useLocalStorageState<string[]>(BOOKMARKS_KEY, EMPTY_BOOKMARKS);

  const toggleBookmark = useCallback(
    (sectionId: string) => {
      setBookmarks((prev) =>
        prev.includes(sectionId)
          ? prev.filter((id) => id !== sectionId)
          : [...prev, sectionId],
      );
    },
    [setBookmarks],
  );

  const isBookmarked = useCallback(
    (sectionId: string) => bookmarks.includes(sectionId),
    [bookmarks],
  );

  return {
    bookmarks,
    toggleBookmark,
    isBookmarked,
  };
}
