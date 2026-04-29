'use client';

import { useTimer } from '@/hooks/useTimer';
import { Play, Pause, RotateCcw, Clock } from 'lucide-react';
import { useEffect, useRef } from 'react';
import { toast } from '@/hooks/use-toast';

interface MeditationTimerProps {
  id: string;
  title: string;
  subtitle: string;
  initialMinutes: number;
  onComplete?: (minutesElapsed: number) => void;
}

const timerMessages: Record<string, { title: string; description: string }> = {
  'timer-point-noir': {
    title: '✦ Méditation Terminée',
    description: 'Votre méditation du Point Noir est terminée. Prenez un moment pour noter vos observations.',
  },
  'timer-misericorde': {
    title: '✦ Méditation Terminée',
    description: 'Votre méditation des Noms de Miséricorde est terminée. Que la paix remplisse votre cœur.',
  },
  'timer-dhikr-coeur': {
    title: '✦ Dhikr Terminé',
    description: 'Votre dhikr du cœur est terminé. Envoyez des ṣalawāt sur le Prophète ﷺ.',
  },
  'timer-seance-nocturne': {
    title: '✦ Séance Nocturne Terminée',
    description: 'Votre séance nocturne est terminée. Clôturez par le duʿāʾ du Witr. Barak Allāh fikum.',
  },
};

const defaultMessage = {
  title: '✦ Méditation Terminée',
  description: 'Votre méditation est terminée. Prenez quelques instants pour intégrer cette expérience.',
};

export default function MeditationTimer({ id, title, subtitle, initialMinutes, onComplete }: MeditationTimerProps) {
  const { display, timeLeft, isRunning, isPaused, progress, start, pause, reset } = useTimer(initialMinutes * 60);
  const prevRunningRef = useRef(false);
  const hasNotifiedRef = useRef(false);

  // Detect timer completion and show toast
  useEffect(() => {
    if (prevRunningRef.current && !isRunning && timeLeft === 0 && !hasNotifiedRef.current) {
      hasNotifiedRef.current = true;
      const msg = timerMessages[id] || defaultMessage;
      toast({
        title: msg.title,
        description: msg.description,
      });
      onComplete?.(initialMinutes);
    }
    if (isRunning) {
      prevRunningRef.current = true;
      hasNotifiedRef.current = false;
    }
  }, [isRunning, timeLeft, id]);

  return (
    <div
      id={id}
      className={`timer-section bg-gradient-to-b from-[rgba(28,33,40,0.8)] to-[rgba(22,27,34,0.9)] border border-[var(--border-glow)] rounded-[18px] p-8 my-8 relative shadow-[0_8px_30px_rgba(0,0,0,0.3),var(--shadow-gold)] ${
        isRunning && !isPaused ? 'timer-running' : ''
      } ${!isRunning && !isPaused && timeLeft === 0 ? 'timer-complete' : ''}`}
    >
      <div className="absolute -top-3 left-7 bg-gradient-to-br from-[var(--mystic-indigo)] to-[#6B3FA0] text-[var(--text-primary)] px-6 py-1.5 rounded-[20px] font-[family-name:var(--font-inter)] text-[11px] font-bold tracking-[1.5px] uppercase flex items-center gap-2">
        <Clock className="size-3.5" />
        Méditation Guidée
      </div>

      <div className="text-center mt-4">
        <h3 className="font-[family-name:var(--font-amiri)] text-2xl text-[var(--gold-light)] mb-1">{title}</h3>
        <p className="font-[family-name:var(--font-inter)] text-sm text-[var(--text-muted)]">{subtitle}</p>
      </div>

      {/* Breathing Guide Animation */}
      {isRunning && !isPaused && (
        <div className="flex justify-center my-6">
          <div className="relative flex items-center justify-center">
            {/* Outer ring */}
            <div
              className="w-16 h-16 rounded-full border-2 border-[var(--gold-primary)] opacity-30"
              style={{ animation: 'breathe 6s ease-in-out infinite' }}
            />
            {/* Middle ring */}
            <div
              className="absolute w-10 h-10 rounded-full border border-[var(--gold-light)] opacity-50"
              style={{ animation: 'breathe 6s ease-in-out infinite 0.5s' }}
            />
            {/* Inner dot */}
            <div
              className="absolute w-4 h-4 rounded-full bg-[var(--gold-primary)] opacity-70"
              style={{ animation: 'breathe 6s ease-in-out infinite 1s' }}
            />
          </div>
        </div>
      )}

      {/* Timer display with orbit dot */}
      <div className="timer-display my-8 text-center">
        <div className="timer-orbit inline-block">
          {isRunning && !isPaused && (
            <div className="timer-orbit-dot" />
          )}
          <span
            className="font-[family-name:var(--font-amiri)] text-[clamp(48px,10vw,80px)] font-bold text-[var(--gold-primary)]"
            style={{ textShadow: '0 0 40px rgba(201,162,39,0.5), 0 0 80px rgba(201,162,39,0.2)', fontVariantNumeric: 'tabular-nums' }}
          >
            {display}
          </span>
        </div>
        <div className="mt-3">
          <span className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] tracking-wider uppercase">
            {isRunning && !isPaused && 'En cours'}
            {isPaused && 'En pause'}
            {!isRunning && !isPaused && timeLeft === initialMinutes * 60 && 'Prêt'}
            {!isRunning && !isPaused && timeLeft !== initialMinutes * 60 && 'Terminé'}
          </span>
        </div>
      </div>

      <div className="timer-buttons flex justify-center gap-4 mb-6">
        {!isRunning || isPaused ? (
          <button
            onClick={start}
            className="btn btn-gold flex items-center gap-2 px-7 py-3 bg-gradient-to-r from-[var(--gold-primary)] to-[var(--gold-light)] text-[var(--bg-primary)] font-[family-name:var(--font-inter)] text-[13px] font-semibold tracking-[1px] uppercase rounded-full transition-all duration-300 hover:shadow-[0_0_25px_rgba(201,162,39,0.4)] hover:scale-105 active:scale-95"
          >
            <Play className="size-4" />
            {isPaused ? 'Reprendre' : 'Commencer'}
          </button>
        ) : (
          <button
            onClick={pause}
            className="btn btn-outline flex items-center gap-2 px-7 py-3 border-2 border-[var(--gold-primary)] text-[var(--gold-primary)] font-[family-name:var(--font-inter)] text-[13px] font-semibold tracking-[1px] uppercase rounded-full transition-all duration-300 hover:bg-[rgba(201,162,39,0.1)] hover:scale-105 active:scale-95"
          >
            <Pause className="size-4" />
            Pause
          </button>
        )}
        <button
          onClick={() => reset()}
          className="btn btn-outline flex items-center gap-2 px-5 py-3 border border-[var(--border-subtle)] text-[var(--text-muted)] font-[family-name:var(--font-inter)] text-[13px] tracking-[1px] uppercase rounded-full transition-all duration-300 hover:border-[var(--text-muted)] hover:text-[var(--text-secondary)] active:scale-95"
        >
          <RotateCcw className="size-4" />
          Réinitialiser
        </button>
      </div>

      {/* Progress bar with shimmer */}
      <div className="w-full h-1.5 bg-[rgba(13,17,23,0.7)] rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r from-[var(--gold-dark)] via-[var(--gold-primary)] to-[var(--gold-light)] rounded-full transition-all duration-300 ease-linear ${isRunning && !isPaused ? 'timer-progress-shimmer' : ''}`}
          style={{ width: `${Math.min(progress * 100, 100)}%` }}
        />
      </div>
    </div>
  );
}
