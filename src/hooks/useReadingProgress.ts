'use client';

import { useState, useEffect, useCallback, useRef } from 'react';

const STORAGE_KEY = 'alchimie-reading-progress';

interface ReadingProgress {
  scrollPosition: number;
  scrollPercentage: number;
  visitedSections: string[];
  lastSection: string;
  lastVisitTime: number;
}

const defaultProgress: ReadingProgress = {
  scrollPosition: 0,
  scrollPercentage: 0,
  visitedSections: [],
  lastSection: 'cover',
  lastVisitTime: 0,
};

function readProgress(): ReadingProgress {
  if (typeof window === 'undefined') return defaultProgress;
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) return JSON.parse(stored) as ReadingProgress;
  } catch { /* ignore */ }
  return defaultProgress;
}

function writeProgress(data: ReadingProgress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch { /* ignore */ }
}

export function useReadingProgress(sectionIds: readonly string[]) {
  const [progress, setProgress] = useState<ReadingProgress>(defaultProgress);
  const [loaded, setLoaded] = useState(false);
  const scrollHandlerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Load from localStorage on mount
  useEffect(() => {
    setProgress(readProgress());
    setLoaded(true);
  }, []);

  // Track scroll
  useEffect(() => {
    if (!loaded) return;
    const handleScroll = () => {
      // Throttle writes to localStorage (every 500ms)
      if (scrollHandlerRef.current) return;
      scrollHandlerRef.current = setTimeout(() => {
        scrollHandlerRef.current = null;
        const scrollY = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min((scrollY / docHeight) * 100, 100) : 0;
        setProgress(prev => {
          const updated = { ...prev, scrollPosition: scrollY, scrollPercentage: pct };
          writeProgress(updated);
          return updated;
        });
      }, 500);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollHandlerRef.current) clearTimeout(scrollHandlerRef.current);
    };
  }, [loaded]);

  const showContinue = loaded && progress.scrollPercentage > 5 && progress.lastVisitTime > 0 && Date.now() - progress.lastVisitTime > 5 * 60 * 1000;

  const markSectionVisited = useCallback((sectionId: string) => {
    setProgress(prev => {
      if (prev.visitedSections.includes(sectionId)) return prev;
      const updated = {
        ...prev,
        visitedSections: [...prev.visitedSections, sectionId],
        lastSection: sectionId,
        lastVisitTime: Date.now(),
      };
      writeProgress(updated);
      return updated;
    });
  }, []);

  const restoreScrollPosition = useCallback(() => {
    const p = readProgress();
    if (p.scrollPosition > 0) {
      window.scrollTo({ top: p.scrollPosition, behavior: 'smooth' });
    }
    setProgress(prev => {
      const updated = { ...prev, lastVisitTime: Date.now() };
      writeProgress(updated);
      return updated;
    });
  }, []);

  const dismissContinue = useCallback(() => {
    setProgress(prev => {
      const updated = { ...prev, lastVisitTime: Date.now() };
      writeProgress(updated);
      return updated;
    });
  }, []);

  const clearProgress = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch { /* ignore */ }
    setProgress(defaultProgress);
  }, []);

  const sectionProgress = sectionIds.length > 0
    ? Math.round((progress.visitedSections.length / sectionIds.length) * 100)
    : 0;

  return {
    progress,
    showContinue,
    sectionProgress,
    markSectionVisited,
    restoreScrollPosition,
    dismissContinue,
    clearProgress,
  };
}
