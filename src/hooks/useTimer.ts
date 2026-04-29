'use client';

import { useState, useCallback, useRef, useEffect } from 'react';

interface TimerState {
  timeLeft: number;
  isRunning: boolean;
  isPaused: boolean;
}

export function useTimer(initialSeconds: number) {
  const [state, setState] = useState<TimerState>({
    timeLeft: initialSeconds,
    isRunning: false,
    isPaused: false,
  });
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const endTimeRef = useRef<number>(0);

  const clearTimer = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  useEffect(() => {
    return () => clearTimer();
  }, [clearTimer]);

  const start = useCallback(() => {
    if (state.isRunning && !state.isPaused) return;

    if (state.isPaused) {
      // Resume
      endTimeRef.current = Date.now() + state.timeLeft * 1000;
    } else {
      // Fresh start
      endTimeRef.current = Date.now() + state.timeLeft * 1000;
    }

    setState(prev => ({ ...prev, isRunning: true, isPaused: false }));

    intervalRef.current = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((endTimeRef.current - Date.now()) / 1000));
      setState(prev => ({ ...prev, timeLeft: remaining }));

      if (remaining <= 0) {
        clearTimer();
        setState({ timeLeft: 0, isRunning: false, isPaused: false });
      }
    }, 100);
  }, [state.isRunning, state.isPaused, state.timeLeft, clearTimer]);

  const pause = useCallback(() => {
    if (!state.isRunning || state.isPaused) return;
    clearTimer();
    setState(prev => ({ ...prev, isPaused: true }));
  }, [state.isRunning, state.isPaused, clearTimer]);

  const reset = useCallback((newSeconds?: number) => {
    clearTimer();
    const seconds = newSeconds ?? initialSeconds;
    setState({ timeLeft: seconds, isRunning: false, isPaused: false });
  }, [clearTimer, initialSeconds]);

  const minutes = Math.floor(state.timeLeft / 60);
  const seconds = state.timeLeft % 60;
  const display = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
  const progress = 1 - state.timeLeft / initialSeconds;

  return {
    display,
    timeLeft: state.timeLeft,
    isRunning: state.isRunning,
    isPaused: state.isPaused,
    progress,
    start,
    pause,
    reset,
  };
}
