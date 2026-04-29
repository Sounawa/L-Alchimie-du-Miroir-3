'use client';

import { useState, useCallback } from 'react';

const COMPLETION_KEY = 'alchimie-completed-sections';

function readCompletedSections(): string[] {
  if (typeof window === 'undefined') return [];
  try {
    const stored = localStorage.getItem(COMPLETION_KEY);
    if (stored) return JSON.parse(stored) as string[];
  } catch { /* ignore */ }
  return [];
}

function writeCompletedSections(data: string[]) {
  try {
    localStorage.setItem(COMPLETION_KEY, JSON.stringify(data));
  } catch { /* ignore */ }
}

export function useSectionCompletion() {
  const [completedSections, setCompletedSections] = useState<string[]>(() => readCompletedSections());

  const markSectionCompleted = useCallback((sectionId: string) => {
    setCompletedSections(prev => {
      if (prev.includes(sectionId)) return prev;
      const updated = [...prev, sectionId];
      writeCompletedSections(updated);
      return updated;
    });
  }, []);

  const isSectionCompleted = useCallback(
    (sectionId: string) => completedSections.includes(sectionId),
    [completedSections]
  );

  const completionCount = completedSections.length;

  return {
    completedSections,
    completionCount,
    markSectionCompleted,
    isSectionCompleted,
  };
}
