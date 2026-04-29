'use client';

import { useState, useEffect, useCallback } from 'react';

const STATS_KEY = 'alchimie-practice-stats';
const MAX_DAYS = 365;

export interface DayRecord {
  date: string;           // 'YYYY-MM-DD'
  sectionsVisited: string[];
  meditationMinutes: number;
  dhikrCount: number;
}

export interface PracticeStats {
  days: DayRecord[];
  totalDhikrCount: number;
  totalMeditationMinutes: number;
}

function getToday(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function readStats(): PracticeStats {
  if (typeof window === 'undefined') {
    return { days: [], totalDhikrCount: 0, totalMeditationMinutes: 0 };
  }
  try {
    const stored = localStorage.getItem(STATS_KEY);
    if (stored) return JSON.parse(stored) as PracticeStats;
  } catch { /* ignore */ }
  return { days: [], totalDhikrCount: 0, totalMeditationMinutes: 0 };
}

function writeStats(data: PracticeStats) {
  try {
    localStorage.setItem(STATS_KEY, JSON.stringify(data));
  } catch { /* ignore */ }
}

function calculateStreaks(days: DayRecord[]): { current: number; longest: number; lastDate: string | null } {
  if (days.length === 0) return { current: 0, longest: 0, lastDate: null };

  // Sort dates descending
  const sortedDates = [...new Set(days.map(d => d.date))].sort().reverse();

  const today = getToday();
  const yesterday = new Date();
  yesterday.setDate(yesterday.getDate() - 1);
  const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, '0')}-${String(yesterday.getDate()).padStart(2, '0')}`;

  // Check if the streak is current (includes today or yesterday)
  const isCurrent = sortedDates[0] === today || sortedDates[0] === yesterdayStr;

  // Calculate current streak
  let current = 0;
  if (isCurrent) {
    current = 1;
    let checkDate = new Date(sortedDates[0]);
    for (let i = 1; i < sortedDates.length; i++) {
      checkDate.setDate(checkDate.getDate() - 1);
      const expected = `${checkDate.getFullYear()}-${String(checkDate.getMonth() + 1).padStart(2, '0')}-${String(checkDate.getDate()).padStart(2, '0')}`;
      if (sortedDates[i] === expected) {
        current++;
      } else {
        break;
      }
    }
  }

  // Calculate longest streak
  let longest = 0;
  let streak = 1;
  for (let i = 1; i < sortedDates.length; i++) {
    const prev = new Date(sortedDates[i - 1]);
    prev.setDate(prev.getDate() - 1);
    const expected = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}-${String(prev.getDate()).padStart(2, '0')}`;
    if (sortedDates[i] === expected) {
      streak++;
    } else {
      longest = Math.max(longest, streak);
      streak = 1;
    }
  }
  longest = Math.max(longest, streak);

  // If no current streak, longest should still be correct
  if (!isCurrent) {
    // Re-calculate longest from all dates
    longest = 0;
    streak = 1;
    for (let i = 1; i < sortedDates.length; i++) {
      const prev = new Date(sortedDates[i - 1]);
      prev.setDate(prev.getDate() - 1);
      const expected = `${prev.getFullYear()}-${String(prev.getMonth() + 1).padStart(2, '0')}-${String(prev.getDate()).padStart(2, '0')}`;
      if (sortedDates[i] === expected) {
        streak++;
      } else {
        longest = Math.max(longest, streak);
        streak = 1;
      }
    }
    longest = Math.max(longest, streak);
  }

  return { current, longest, lastDate: sortedDates[0] };
}

export function usePracticeStats() {
  const [stats, setStats] = useState<PracticeStats>(() => readStats());

  const updateDayRecord = useCallback((update: Partial<Omit<DayRecord, 'date'>>) => {
    setStats(prev => {
      const today = getToday();
      let days = [...prev.days];
      const existingIdx = days.findIndex(d => d.date === today);

      if (existingIdx >= 0) {
        const existing = days[existingIdx];
        days[existingIdx] = {
          ...existing,
          ...update,
          sectionsVisited: update.sectionsVisited
            ? [...new Set([...existing.sectionsVisited, ...update.sectionsVisited])]
            : existing.sectionsVisited,
          meditationMinutes: (existing.meditationMinutes || 0) + (update.meditationMinutes || 0),
          dhikrCount: (existing.dhikrCount || 0) + (update.dhikrCount || 0),
        };
      } else {
        days.push({
          date: today,
          sectionsVisited: update.sectionsVisited || [],
          meditationMinutes: update.meditationMinutes || 0,
          dhikrCount: update.dhikrCount || 0,
        });
      }

      // Trim to MAX_DAYS
      if (days.length > MAX_DAYS) {
        days = days.slice(-MAX_DAYS);
      }

      const updated: PracticeStats = {
        days,
        totalDhikrCount: (prev.totalDhikrCount || 0) + (update.dhikrCount || 0),
        totalMeditationMinutes: (prev.totalMeditationMinutes || 0) + (update.meditationMinutes || 0),
      };

      writeStats(updated);
      return updated;
    });
  }, []);

  const addSectionVisit = useCallback((sectionId: string) => {
    updateDayRecord({ sectionsVisited: [sectionId] });
  }, [updateDayRecord]);

  const addMeditationMinutes = useCallback((minutes: number) => {
    if (minutes <= 0) return;
    updateDayRecord({ meditationMinutes: minutes });
  }, [updateDayRecord]);

  const addDhikrCount = useCallback((count: number) => {
    if (count <= 0) return;
    updateDayRecord({ dhikrCount: count });
  }, [updateDayRecord]);

  const resetStats = useCallback(() => {
    const empty: PracticeStats = { days: [], totalDhikrCount: 0, totalMeditationMinutes: 0 };
    writeStats(empty);
    setStats(empty);
  }, []);

  const streaks = calculateStreaks(stats.days);

  // Total unique sections visited across all days
  const allVisitedSections = [...new Set(stats.days.flatMap(d => d.sectionsVisited))];

  // Days practiced
  const totalDaysPracticed = stats.days.length;

  return {
    stats,
    streaks,
    allVisitedSections,
    totalDaysPracticed,
    addSectionVisit,
    addMeditationMinutes,
    addDhikrCount,
    resetStats,
  };
}
