'use client';

import { useCallback } from 'react';
import { useLocalStorageState } from './useLocalStorageState';

const COMPLETION_KEY = 'alchimie-completed-sections';
const EMPTY_COMPLETED: string[] = [];

export function useSectionCompletion() {
  const [completedSections, setCompletedSections] = useLocalStorageState<string[]>(
    COMPLETION_KEY,
    EMPTY_COMPLETED,
  );

  const markSectionCompleted = useCallback(
    (sectionId: string) => {
      setCompletedSections((prev) => {
        if (prev.includes(sectionId)) return prev;
        return [...prev, sectionId];
      });
    },
    [setCompletedSections],
  );

  const isSectionCompleted = useCallback(
    (sectionId: string) => completedSections.includes(sectionId),
    [completedSections],
  );

  const completionCount = completedSections.length;

  return {
    completedSections,
    completionCount,
    markSectionCompleted,
    isSectionCompleted,
  };
}
