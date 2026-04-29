'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { RotateCcw } from 'lucide-react';

const TARGETS = [33, 99, 100];

interface DhikrCounterProps {
  defaultTarget?: number;
  label?: string;
  dhikrPhrase?: string;
  onCount?: (count: number) => void;
}

export default function DhikrCounter({
  defaultTarget = 33,
  label = 'Compteur de Dhikr',
  dhikrPhrase = 'سُبْحَانَ اللَّهِ',
  onCount,
}: DhikrCounterProps) {
  const [count, setCount] = useState(0);
  const [target, setTarget] = useState(defaultTarget);
  const [customTarget, setCustomTarget] = useState('');
  const [isPulsing, setIsPulsing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [showRipple, setShowRipple] = useState(false);
  const counterRef = useRef<HTMLDivElement>(null);
  const completeTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const progress = target > 0 ? Math.min(count / target, 1) : 0;
  const circumference = 2 * Math.PI * 70;
  const strokeDashoffset = circumference * (1 - progress);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (completeTimeoutRef.current) clearTimeout(completeTimeoutRef.current);
    };
  }, []);

  const increment = useCallback(() => {
    if (isCompleted) return;
    setCount(prev => {
      const newCount = prev + 1;
      if (newCount >= target) {
        setIsCompleted(true);
        if (completeTimeoutRef.current) clearTimeout(completeTimeoutRef.current);
        completeTimeoutRef.current = setTimeout(() => setIsCompleted(false), 3000);
      }
      onCount?.(newCount);
      return newCount;
    });
    setIsPulsing(true);
    setShowRipple(true);
    setTimeout(() => setIsPulsing(false), 200);
    setTimeout(() => setShowRipple(false), 600);
  }, [isCompleted, target, onCount]);

  const reset = useCallback(() => {
    setCount(0);
    setIsCompleted(false);
    if (completeTimeoutRef.current) clearTimeout(completeTimeoutRef.current);
  }, []);

  const selectTarget = useCallback((t: number) => {
    setTarget(t);
    setCustomTarget('');
    reset();
  }, [reset]);

  const applyCustomTarget = useCallback(() => {
    const val = parseInt(customTarget, 10);
    if (val > 0 && val <= 10000) {
      setTarget(val);
      reset();
    }
  }, [customTarget, reset]);

  return (
    <div
      className="bg-gradient-to-b from-[rgba(28,33,40,0.8)] to-[rgba(22,27,34,0.9)] border border-[var(--border-glow)] rounded-[18px] p-8 my-8 relative shadow-[0_8px_30px_rgba(0,0,0,0.3),var(--shadow-gold)]"
      ref={counterRef}
    >
      {/* Label */}
      <div className="absolute -top-3 left-7 bg-gradient-to-br from-[var(--mystic-indigo)] to-[#6B3FA0] text-[var(--text-primary)] px-6 py-1.5 rounded-[20px] font-[family-name:var(--font-inter)] text-[11px] font-bold tracking-[1.5px] uppercase">
        📿 {label}
      </div>

      <div className="text-center mt-4">
        <p className="font-[family-name:var(--font-amiri)] text-2xl text-[var(--gold-light)] mb-1">Tasbīh Numérique</p>
        <p className="font-[family-name:var(--font-inter)] text-sm text-[var(--text-muted)]">Compteur de rappel</p>
      </div>

      {/* Circular progress + count */}
      <div className="flex justify-center my-8">
        <button
          onClick={increment}
          disabled={isCompleted}
          className="relative w-[180px] h-[180px] rounded-full flex items-center justify-center cursor-pointer transition-transform active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gold-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] disabled:cursor-default"
          style={{
            background: isCompleted
              ? 'radial-gradient(circle, rgba(86,211,100,0.15) 0%, rgba(28,33,40,0.9) 100%)'
              : 'radial-gradient(circle, rgba(201,162,39,0.08) 0%, rgba(28,33,40,0.9) 100%)',
            animation: isPulsing ? 'dhikrPulse 0.2s ease-out' : 'none',
          }}
          aria-label="Incrémenter le compteur de dhikr"
        >
          {/* SVG Ring */}
          <svg
            className="absolute inset-0 w-full h-full -rotate-90"
            viewBox="0 0 160 160"
          >
            {/* Background circle */}
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke="var(--border-subtle)"
              strokeWidth="4"
            />
            {/* Progress circle */}
            <circle
              cx="80"
              cy="80"
              r="70"
              fill="none"
              stroke={isCompleted ? 'var(--success-sage)' : 'var(--gold-primary)'}
              strokeWidth="4"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              style={{ transition: 'stroke-dashoffset 0.3s ease-out' }}
            />
          </svg>

          {/* Ripple effect */}
          {showRipple && (
            <div
              className="absolute inset-0 rounded-full border-2 border-[var(--gold-primary)] pointer-events-none"
              style={{ animation: 'dhikrRipple 0.6s ease-out forwards' }}
            />
          )}

          {/* Count display */}
          <div className="text-center z-10">
            <span
              className="font-[family-name:var(--font-amiri)] text-[56px] font-bold leading-none block"
              style={{
                color: isCompleted ? 'var(--success-sage)' : 'var(--gold-primary)',
                textShadow: isCompleted
                  ? '0 0 30px rgba(86,211,100,0.4)'
                  : '0 0 30px rgba(201,162,39,0.4)',
              }}
            >
              {count}
            </span>
            <span className="font-[family-name:var(--font-inter)] text-[11px] text-[var(--text-muted)] tracking-widest uppercase">
              {isCompleted ? 'Complété ✦' : `/ ${target}`}
            </span>
          </div>
        </button>
      </div>

      {/* Dhikr phrase */}
      <p className="arabic font-[family-name:var(--font-naskh)] rtl text-[26px] text-[var(--gold-light)] text-center my-4 leading-[1.9] tracking-[2px]">
        {dhikrPhrase}
      </p>

      {/* Target selector */}
      <div className="flex items-center justify-center gap-2 my-4 flex-wrap">
        {TARGETS.map(t => (
          <button
            key={t}
            onClick={() => selectTarget(t)}
            className="px-4 py-2 rounded-full text-xs font-[family-name:var(--font-inter)] font-semibold tracking-wider uppercase transition-all"
            style={{
              borderColor: target === t ? 'var(--gold-primary)' : 'var(--border-subtle)',
              backgroundColor: target === t ? 'rgba(201,162,39,0.15)' : 'transparent',
              color: target === t ? 'var(--gold-light)' : 'var(--text-muted)',
              border: `1px solid ${target === t ? 'var(--gold-primary)' : 'var(--border-subtle)'}`,
            }}
          >
            {t}
          </button>
        ))}
        <div className="flex items-center gap-1">
          <input
            type="number"
            min="1"
            max="10000"
            value={customTarget}
            onChange={e => setCustomTarget(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && applyCustomTarget()}
            placeholder="Personnalisé"
            className="w-24 px-3 py-2 text-xs font-[family-name:var(--font-inter)] bg-[rgba(13,17,23,0.7)] border border-dashed border-[var(--border-subtle)] rounded-full text-center text-[var(--text-secondary)] outline-none focus:border-solid focus:border-[var(--gold-primary)] transition-all"
          />
          <button
            onClick={applyCustomTarget}
            className="px-2 py-2 text-xs font-[family-name:var(--font-inter)] text-[var(--text-muted)] hover:text-[var(--gold-primary)] transition-colors"
          >
            OK
          </button>
        </div>
      </div>

      {/* Reset button */}
      <div className="flex justify-center mt-4">
        <button
          onClick={reset}
          className="flex items-center gap-2 px-5 py-2.5 border border-[var(--border-subtle)] text-[var(--text-muted)] font-[family-name:var(--font-inter)] text-xs tracking-wider uppercase rounded-full transition-all hover:border-[var(--text-muted)] hover:text-[var(--text-secondary)] active:scale-95"
        >
          <RotateCcw className="size-3.5" />
          Réinitialiser
        </button>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-[rgba(13,17,23,0.7)] rounded-full overflow-hidden mt-6">
        <div
          className="h-full rounded-full transition-all duration-300 ease-linear"
          style={{
            width: `${Math.min(progress * 100, 100)}%`,
            background: isCompleted
              ? 'linear-gradient(to right, var(--success-sage), #3DD364)'
              : 'linear-gradient(to right, var(--gold-dark), var(--gold-primary), var(--gold-light))',
          }}
        />
      </div>
    </div>
  );
}
