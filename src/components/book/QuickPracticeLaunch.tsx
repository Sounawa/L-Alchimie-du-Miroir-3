'use client';

import { useState, useEffect } from 'react';
import { Sparkles, Moon, Heart, Clock, Star } from 'lucide-react';
import * as Popover from '@radix-ui/react-popover';

interface QuickPracticeProps {
  onNavigate: (id: string) => void;
}

const practices = [
  {
    id: 'point-noir',
    label: 'Méditation Point Noir',
    duration: '15 min',
    icon: Moon,
  },
  {
    id: 'noms-divins',
    label: 'Récitation des Noms',
    duration: '20 min',
    icon: Sparkles,
  },
  {
    id: 'dhikr-coeur',
    label: 'Dhikr du Cœur',
    duration: '10 min',
    icon: Heart,
  },
  {
    id: 'seance-nocturne',
    label: 'Séance Nocturne',
    duration: '60 min',
    icon: Clock,
  },
];

export default function QuickPracticeLaunch({ onNavigate }: QuickPracticeProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const introEl = document.getElementById('introduction');
      if (!introEl) return;
      const rect = introEl.getBoundingClientRect();
      // Show button once user has scrolled past the introduction
      setVisible(rect.bottom < 0);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <Popover.Root>
      <Popover.Trigger asChild>
        <button
          className="no-print hidden lg:flex fixed bottom-20 right-6 z-30 items-center gap-2 px-4 py-2.5 rounded-full text-[var(--bg-primary)] font-[family-name:var(--font-inter)] text-[12px] font-semibold tracking-wider uppercase transition-all hover:scale-105 active:scale-95 shadow-[0_4px_20px_rgba(201,162,39,0.3),0_0_40px_rgba(77,28,107,0.15)]"
          style={{
            background: 'linear-gradient(135deg, var(--gold-primary) 0%, var(--mystic-indigo) 100%)',
          }}
          aria-label="Pratique rapide"
          title="Pratique rapide"
        >
          <Star className="size-4" />
          Pratique rapide
        </button>
      </Popover.Trigger>
      <Popover.Portal>
        <Popover.Content
          className="z-50 w-64 rounded-xl border border-[var(--border-subtle)] overflow-hidden shadow-[var(--shadow-deep)]"
          side="top"
          sideOffset={12}
          align="end"
          style={{
            background: 'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
            animation: 'fadeInUp 0.2s ease-out',
          }}
        >
          {/* Header */}
          <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
            <p className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)] tracking-[2px] uppercase">
              Lancer une pratique
            </p>
          </div>
          {/* Practice list */}
          <div className="py-2">
            {practices.map((p) => {
              const Icon = p.icon;
              return (
                <Popover.Close asChild key={p.id}>
                  <button
                    onClick={() => onNavigate(p.id)}
                    className="flex items-center gap-3 w-full px-4 py-2.5 text-left transition-colors hover:bg-[rgba(201,162,39,0.08)]"
                  >
                    <div
                      className="flex items-center justify-center w-8 h-8 rounded-lg"
                      style={{ background: 'rgba(201,162,39,0.1)' }}
                    >
                      <Icon className="size-4 text-[var(--gold-primary)]" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-[family-name:var(--font-inter)] text-[12px] text-[var(--text-secondary)] font-medium truncate">
                        {p.label}
                      </p>
                    </div>
                    <span className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)] tracking-wider flex-shrink-0">
                      {p.duration}
                    </span>
                  </button>
                </Popover.Close>
              );
            })}
          </div>
          <Popover.Arrow className="fill-[var(--bg-secondary)]" />
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
}
