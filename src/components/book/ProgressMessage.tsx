'use client';

import { useRef, useMemo, useEffect } from 'react';
import { Sparkles } from 'lucide-react';

interface ProgressMessageProps {
  /** Percentage of sections visited (0-100) */
  sectionProgress: number;
  /** Number of sections completed (scrolled past bottom) */
  completionCount: number;
  /** Total number of sections */
  totalSections: number;
  /** Current streak in days */
  currentStreak: number;
}

function getProgressMessage(
  sectionProgress: number,
  completionCount: number,
  totalSections: number,
  currentStreak: number,
): string | null {
  const messages: string[] = [];

  // Progress-based messages
  if (sectionProgress >= 100) {
    messages.push('Félicitations — vous avez parcouru tout le guide');
  } else if (sectionProgress >= 75) {
    messages.push('Presque au bout — persévérez');
  } else if (sectionProgress >= 50) {
    messages.push('La moitié du chemin — la lumière se fait plus claire');
  } else if (sectionProgress >= 25) {
    messages.push('Vous progressez bien — continuez avec sincérité');
  } else if (sectionProgress > 0) {
    messages.push('Commencez votre voyage spirituel...');
  } else {
    return null;
  }

  // Streak-based messages (these take priority if met)
  if (currentStreak >= 30) {
    messages.unshift('✨ Un mois de dévotion — qu\'Allah vous récompense');
  } else if (currentStreak >= 7) {
    messages.unshift('🌟 Une semaine de pratique — barakAllahu fik');
  } else if (currentStreak >= 3) {
    messages.unshift('💪 3 jours consécutifs — Alhamdulillah');
  }

  // Completion-based message
  if (completionCount === totalSections && totalSections > 0) {
    messages.unshift('📖 Toutes les sections complétées — que Dieu bénisse votre assiduité');
  }

  return messages[0] ?? null;
}

export default function ProgressMessage({
  sectionProgress,
  completionCount,
  totalSections,
  currentStreak,
}: ProgressMessageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prevMessageRef = useRef<string | null>(null);

  const message = useMemo(
    () => getProgressMessage(sectionProgress, completionCount, totalSections, currentStreak),
    [sectionProgress, completionCount, totalSections, currentStreak],
  );

  // Trigger fade animation via DOM manipulation when message changes
  useEffect(() => {
    if (message !== prevMessageRef.current) {
      const el = containerRef.current;
      if (el) {
        // Fade out
        el.style.opacity = '0';
        // Fade in after a short delay
        const timer = setTimeout(() => {
          el.style.opacity = '1';
        }, 50);
        prevMessageRef.current = message;
        return () => clearTimeout(timer);
      }
      prevMessageRef.current = message;
    }
  }, [message]);

  if (!message) return null;

  return (
    <div
      ref={containerRef}
      className="max-w-[960px] mx-auto px-4 mb-4 no-print"
      style={{
        opacity: 1,
        transition: 'opacity 0.3s ease-in-out',
      }}
    >
      <div
        className="relative rounded-xl border border-[var(--border-subtle)] overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(201,162,39,0.08) 0%, rgba(77,28,107,0.06) 100%)',
        }}
      >
        <div className="px-5 py-3.5 flex items-center gap-3">
          <Sparkles className="size-4 text-[var(--gold-primary)] opacity-60 flex-shrink-0" />
          <p className="font-[family-name:var(--font-cormorant)] text-[14px] text-[var(--text-secondary)] italic leading-relaxed">
            {message}
          </p>
        </div>
      </div>
    </div>
  );
}
