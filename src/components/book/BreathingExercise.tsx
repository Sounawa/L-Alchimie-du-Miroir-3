'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Wind, Pause, RotateCcw } from 'lucide-react';

type BreathingPhase = 'inhale' | 'hold' | 'exhale' | 'idle';

const PHASES: { key: BreathingPhase; label: string; duration: number; color: string }[] = [
  { key: 'inhale', label: 'Inspirez', duration: 4, color: 'var(--divine-cyan)' },
  { key: 'hold', label: 'Retenez', duration: 7, color: 'var(--mystic-indigo)' },
  { key: 'exhale', label: 'Expirez', duration: 8, color: 'var(--gold-primary)' },
];

export default function BreathingExercise() {
  const [isRunning, setIsRunning] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const [cycles, setCycles] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const circleRef = useRef<HTMLDivElement>(null);

  const currentPhase = PHASES[phaseIndex];
  const totalPhaseDuration = currentPhase.duration;
  const progress = totalPhaseDuration > 0 ? (totalPhaseDuration - secondsLeft) / totalPhaseDuration : 0;

  // Scale: inhale/hold expands to 1.0, exhale contracts to 0.6, idle 0.7
  const getScale = useCallback((phase: BreathingPhase, prog: number) => {
    if (phase === 'inhale') return 0.6 + 0.4 * prog;
    if (phase === 'hold') return 1.0;
    if (phase === 'exhale') return 1.0 - 0.4 * prog;
    return 0.7;
  }, []);

  const scale = getScale(currentPhase.key, progress);

  const startCycle = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPhaseIndex(0);
    setSecondsLeft(PHASES[0].duration);
  }, []);

  const start = useCallback(() => {
    setIsRunning(true);
    startCycle();
  }, [startCycle]);

  const stop = useCallback(() => {
    setIsRunning(false);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = null;
    setPhaseIndex(0);
    setSecondsLeft(0);
  }, []);

  const reset = useCallback(() => {
    stop();
    setCycles(0);
  }, [stop]);

  // Timer tick
  useEffect(() => {
    if (!isRunning) return;

    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          // Move to next phase
          setPhaseIndex((pi) => {
            const next = pi + 1;
            if (next >= PHASES.length) {
              // Cycle complete
              setCycles((c) => c + 1);
              return 0;
            }
            const nextPhase = PHASES[next];
            setSecondsLeft(nextPhase.duration);
            return next;
          });
          return PHASES[0].duration; // will be overwritten
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const breathCountdown = isRunning ? secondsLeft : 0;

  return (
    <div
      className="my-8 rounded-2xl border border-[var(--border-subtle)] p-6 md:p-8 text-center"
      style={{
        background: 'linear-gradient(180deg, rgba(13,17,23,0.8) 0%, rgba(22,27,34,0.9) 100%)',
      }}
    >
      <div className="flex items-center justify-center gap-2 mb-6">
        <Wind className="size-5 text-[var(--divine-cyan)]" />
        <h3 className="font-[family-name:var(--font-amiri)] text-xl text-[var(--gold-light)]">
          Exercice de Respiration 4-7-8
        </h3>
      </div>

      {/* Breathing circle */}
      <div className="flex justify-center mb-6">
        <div
          ref={circleRef}
          className="relative flex items-center justify-center rounded-full transition-transform duration-1000 ease-in-out"
          style={{
            width: 160,
            height: 160,
            background: isRunning
              ? `radial-gradient(circle, ${currentPhase.color}22 0%, ${currentPhase.color}08 60%, transparent 100%)`
              : 'radial-gradient(circle, rgba(201,162,39,0.08) 0%, transparent 70%)',
            border: isRunning
              ? `2px solid ${currentPhase.color}`
              : '2px solid var(--border-subtle)',
            transform: `scale(${scale})`,
            boxShadow: isRunning
              ? `0 0 40px ${currentPhase.color}30, 0 0 80px ${currentPhase.color}15`
              : 'none',
          }}
        >
          {/* Inner ring */}
          <div
            className="absolute inset-4 rounded-full transition-all duration-1000 ease-in-out"
            style={{
              background: isRunning
                ? `${currentPhase.color}15`
                : 'rgba(201,162,39,0.04)',
              border: `1px solid ${isRunning ? currentPhase.color + '40' : 'var(--border-subtle)'}`,
            }}
          />
          {/* Center text */}
          <div className="relative z-10 flex flex-col items-center">
            {isRunning ? (
              <>
                <span
                  className="font-[family-name:var(--font-amiri)] text-2xl font-bold transition-colors duration-500"
                  style={{ color: currentPhase.color }}
                >
                  {currentPhase.label}
                </span>
                <span className="font-[family-name:var(--font-inter)] text-3xl font-bold mt-1 tabular-nums" style={{ color: currentPhase.color }}>
                  {breathCountdown}
                </span>
              </>
            ) : (
              <span className="font-[family-name:var(--font-inter)] text-sm text-[var(--text-muted)]">
                Prêt
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Phase indicators */}
      <div className="flex items-center justify-center gap-3 mb-6">
        {PHASES.map((phase, i) => (
          <div
            key={phase.key}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-[family-name:var(--font-inter)] transition-all duration-300"
            style={{
              background: isRunning && phaseIndex === i
                ? `${phase.color}20`
                : 'transparent',
              color: isRunning && phaseIndex === i
                ? phase.color
                : 'var(--text-muted)',
              border: `1px solid ${isRunning && phaseIndex === i ? phase.color + '60' : 'var(--border-subtle)'}`,
            }}
          >
            <span
              className="w-2 h-2 rounded-full transition-all duration-300"
              style={{
                background: isRunning && phaseIndex === i ? phase.color : 'var(--text-muted)',
                opacity: isRunning && phaseIndex === i ? 1 : 0.3,
                boxShadow: isRunning && phaseIndex === i ? `0 0 6px ${phase.color}` : 'none',
              }}
            />
            {phase.label} ({phase.duration}s)
          </div>
        ))}
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-3 mb-5">
        {!isRunning ? (
          <button
            onClick={start}
            className="px-6 py-2.5 rounded-full font-[family-name:var(--font-inter)] text-xs font-semibold tracking-wider uppercase transition-all hover:scale-105 active:scale-95"
            style={{
              background: 'linear-gradient(135deg, var(--gold-primary), var(--gold-light))',
              color: 'var(--bg-primary)',
            }}
          >
            Commencer
          </button>
        ) : (
          <button
            onClick={stop}
            className="px-6 py-2.5 rounded-full font-[family-name:var(--font-inter)] text-xs font-semibold tracking-wider uppercase transition-all hover:scale-105 active:scale-95"
            style={{
              background: 'rgba(181,131,141,0.2)',
              color: 'var(--danger-rose)',
              border: '1px solid var(--danger-rose)',
            }}
          >
            <span className="flex items-center gap-1.5">
              <Pause className="size-3.5" /> Arrêter
            </span>
          </button>
        )}
        <button
          onClick={reset}
          className="p-2.5 rounded-full transition-all hover:scale-105 active:scale-95"
          style={{
            background: 'rgba(201,162,39,0.08)',
            border: '1px solid var(--border-subtle)',
            color: 'var(--text-muted)',
          }}
          aria-label="Réinitialiser"
        >
          <RotateCcw className="size-4" />
        </button>
      </div>

      {/* Cycles completed */}
      <div className="flex items-center justify-center gap-2">
        <span className="font-[family-name:var(--font-inter)] text-sm text-[var(--text-muted)]">
          Cycles complétés
        </span>
        <span
          className="font-[family-name:var(--font-inter)] text-lg font-bold tabular-nums"
          style={{
            color: cycles > 0 ? 'var(--gold-primary)' : 'var(--text-muted)',
            textShadow: cycles > 0 ? '0 0 12px rgba(201,162,39,0.4)' : 'none',
          }}
        >
          {cycles}
        </span>
      </div>
    </div>
  );
}
