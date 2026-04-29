'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Clock, Pause, Play, Square } from 'lucide-react';

interface SessionTimerProps {
  /** Called with elapsed seconds on session end (page close or manual stop) */
  onSessionEnd?: (seconds: number) => void;
}

function formatTime(totalSeconds: number): string {
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  const pad = (n: number) => String(n).padStart(2, '0');
  if (h > 0) return `${pad(h)}:${pad(m)}:${pad(s)}`;
  return `${pad(m)}:${pad(s)}`;
}

export function useSessionTimer() {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const onSessionEndRef = useRef<((seconds: number) => void) | undefined>(undefined);

  // Start the timer
  const start = useCallback(() => {
    setIsRunning(true);
    setHasStarted(true);
  }, []);

  // Pause/resume
  const togglePause = useCallback(() => {
    setIsRunning(prev => !prev);
  }, []);

  // Stop (manual)
  const stop = useCallback(() => {
    setIsRunning(false);
  }, []);

  // Record that the user interacted with a practice element
  const startOnInteraction = useCallback(() => {
    if (!hasStarted) {
      start();
    }
  }, [hasStarted, start]);

  // Set the onSessionEnd callback ref
  const setOnSessionEnd = useCallback((cb: ((seconds: number) => void) | undefined) => {
    onSessionEndRef.current = cb;
  }, []);

  // Tick interval
  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setElapsedSeconds(prev => prev + 1);
      }, 1000);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, [isRunning]);

  // Save on page close / visibility change
  useEffect(() => {
    const handleBeforeUnload = () => {
      if (hasStarted && elapsedSeconds > 0) {
        onSessionEndRef.current?.(elapsedSeconds);
      }
    };
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'hidden' && hasStarted && elapsedSeconds > 0) {
        onSessionEndRef.current?.(elapsedSeconds);
      }
    };
    window.addEventListener('beforeunload', handleBeforeUnload);
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [hasStarted, elapsedSeconds]);

  return {
    isRunning,
    elapsedSeconds,
    hasStarted,
    formattedTime: formatTime(elapsedSeconds),
    start,
    togglePause,
    stop,
    startOnInteraction,
    setOnSessionEnd,
  };
}

export default function SessionTimer({ onSessionEnd }: SessionTimerProps) {
  const {
    isRunning,
    elapsedSeconds,
    hasStarted,
    formattedTime,
    togglePause,
    stop,
    startOnInteraction,
    setOnSessionEnd,
  } = useSessionTimer();

  useEffect(() => {
    setOnSessionEnd(onSessionEnd);
  }, [onSessionEnd, setOnSessionEnd]);

  // Expose startOnInteraction globally so page.tsx can call it
  useEffect(() => {
    (window as unknown as Record<string, unknown>).__sessionTimerStart = startOnInteraction;
    return () => {
      delete (window as unknown as Record<string, unknown>).__sessionTimerStart;
    };
  }, [startOnInteraction]);

  if (!hasStarted) return null;

  return (
    <div
      className="no-print fixed bottom-6 right-6 z-30 flex items-center gap-2 px-3 py-2 rounded-full shadow-lg transition-all duration-300"
      style={{
        background: 'rgba(13,17,23,0.92)',
        backdropFilter: 'blur(12px)',
        border: '1px solid var(--border-subtle)',
      }}
    >
      <Clock className="size-3.5 text-[var(--gold-primary)] flex-shrink-0" />
      <span
        className="font-[family-name:var(--font-inter)] text-xs text-[var(--gold-light)] tracking-wider tabular-nums"
      >
        {formattedTime}
      </span>
      <button
        onClick={togglePause}
        className="p-1 rounded-full transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
        aria-label={isRunning ? 'Pause' : 'Reprendre'}
        title={isRunning ? 'Mettre en pause' : 'Reprendre'}
      >
        {isRunning ? <Pause className="size-3" /> : <Play className="size-3" />}
      </button>
      <button
        onClick={stop}
        className="p-1 rounded-full transition-colors text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[rgba(255,255,255,0.05)]"
        aria-label="Arrêter la session"
        title="Arrêter"
      >
        <Square className="size-3" />
      </button>
    </div>
  );
}
