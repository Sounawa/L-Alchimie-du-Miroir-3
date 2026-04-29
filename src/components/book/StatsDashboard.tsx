'use client';

import {
  BookOpen, Clock, Flame, Trophy, Calendar, Heart, BookmarkCheck, RotateCcw,
  TrendingUp, Sparkles,
} from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface StatsDashboardProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sectionsVisited: number;
  totalSections: number;
  bookmarkCount: number;
  currentStreak: number;
  longestStreak: number;
  lastPracticeDate: string | null;
  totalMeditationMinutes: number;
  totalDhikrCount: number;
  totalDaysPracticed: number;
  onReset: () => void;
}

function StatCard({
  icon,
  label,
  value,
  description,
  accent = 'gold',
}: {
  icon: React.ReactNode;
  label: string;
  value: string | number;
  description: string;
  accent?: 'gold' | 'indigo' | 'cyan' | 'sage';
}) {
  const accentColors = {
    gold: 'border-[var(--gold-primary)] bg-[rgba(201,162,39,0.06)]',
    indigo: 'border-[var(--mystic-indigo)] bg-[rgba(77,28,107,0.08)]',
    cyan: 'border-[var(--divine-cyan)] bg-[rgba(0,212,255,0.06)]',
    sage: 'border-[var(--success-sage)] bg-[rgba(86,211,100,0.06)]',
  };

  const iconColors = {
    gold: 'text-[var(--gold-primary)]',
    indigo: 'text-[var(--mystic-indigo)]',
    cyan: 'text-[var(--divine-cyan)]',
    sage: 'text-[var(--success-sage)]',
  };

  const valueColors = {
    gold: 'text-[var(--gold-light)]',
    indigo: 'text-[var(--gold-light)]',
    cyan: 'text-[var(--gold-light)]',
    sage: 'text-[var(--gold-light)]',
  };

  return (
    <div className={`rounded-xl border p-4 transition-all duration-300 hover:shadow-[0_4px_20px_rgba(0,0,0,0.2)] ${accentColors[accent]}`}>
      <div className="flex items-center gap-3 mb-2">
        <span className={`${iconColors[accent]}`}>{icon}</span>
        <span className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)] uppercase tracking-wider">
          {label}
        </span>
      </div>
      <p className={`font-[family-name:var(--font-amiri)] text-2xl font-bold ${valueColors[accent]}`}>
        {value}
      </p>
      <p className="font-[family-name:var(--font-cormorant)] text-xs text-[var(--text-muted)] mt-1">
        {description}
      </p>
    </div>
  );
}

export default function StatsDashboard({
  open,
  onOpenChange,
  sectionsVisited,
  totalSections,
  bookmarkCount,
  currentStreak,
  longestStreak,
  lastPracticeDate,
  totalMeditationMinutes,
  totalDhikrCount,
  totalDaysPracticed,
  onReset,
}: StatsDashboardProps) {
  const meditationHours = Math.floor(totalMeditationMinutes / 60);
  const meditationRemainder = totalMeditationMinutes % 60;
  const meditationDisplay = meditationHours > 0
    ? `${meditationHours}h ${meditationRemainder}min`
    : `${totalMeditationMinutes} min`;

  const formattedDate = lastPracticeDate
    ? new Date(lastPracticeDate + 'T12:00:00').toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      })
    : 'Jamais';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[520px] max-h-[85vh] overflow-y-auto p-0"
        style={{
          background: 'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '16px',
        }}
      >
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle className="font-[family-name:var(--font-amiri)] text-xl text-[var(--gold-primary)] flex items-center gap-2">
            <Sparkles className="size-5" />
            Statistiques de Pratique
          </DialogTitle>
          <DialogDescription className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)]">
            Votre parcours spirituel en chiffres
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pb-6 space-y-4">
          {/* Progress overview */}
          <div className="rounded-xl border border-[var(--border-subtle)] p-4 bg-[rgba(201,162,39,0.04)]">
            <div className="flex items-center justify-between mb-2">
              <span className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider">
                Progression globale
              </span>
              <span className="font-[family-name:var(--font-inter)] text-xs text-[var(--gold-primary)] font-semibold">
                {sectionsVisited} / {totalSections} sections
              </span>
            </div>
            <div className="w-full h-2 bg-[rgba(13,17,23,0.7)] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[var(--gold-dark)] via-[var(--gold-primary)] to-[var(--gold-light)] rounded-full transition-all duration-500"
                style={{ width: `${totalSections > 0 ? (sectionsVisited / totalSections) * 100 : 0}%` }}
              />
            </div>
          </div>

          {/* Stat cards grid */}
          <div className="grid grid-cols-2 gap-3">
            <StatCard
              icon={<BookOpen className="size-4" />}
              label="Sections visitées"
              value={sectionsVisited}
              description={`${totalSections} sections au total`}
              accent="gold"
            />
            <StatCard
              icon={<Calendar className="size-4" />}
              label="Jours de pratique"
              value={totalDaysPracticed}
              description="Jours avec au moins une activité"
              accent="cyan"
            />
            <StatCard
              icon={<Flame className="size-4" />}
              label="Série actuelle"
              value={`${currentStreak} jour${currentStreak !== 1 ? 's' : ''}`}
              description="Jours consécutifs"
              accent="indigo"
            />
            <StatCard
              icon={<Trophy className="size-4" />}
              label="Meilleure série"
              value={`${longestStreak} jour${longestStreak !== 1 ? 's' : ''}`}
              description="Record personnel"
              accent="sage"
            />
            <StatCard
              icon={<Clock className="size-4" />}
              label="Temps de méditation"
              value={meditationDisplay}
              description="Temps total accumulé"
              accent="gold"
            />
            <StatCard
              icon={<Heart className="size-4" />}
              label="Dhikr total"
              value={totalDhikrCount.toLocaleString('fr-FR')}
              description="Invocations cumulées"
              accent="indigo"
            />
            <StatCard
              icon={<BookmarkCheck className="size-4" />}
              label="Favoris"
              value={bookmarkCount}
              description="Sections bookmarkées"
              accent="cyan"
            />
            <StatCard
              icon={<TrendingUp className="size-4" />}
              label="Dernière pratique"
              value="—"
              description={formattedDate}
              accent="sage"
            />
          </div>

          {/* Reset button */}
          <div className="pt-2 border-t border-[var(--border-subtle)]">
            <button
              onClick={() => {
                if (window.confirm('Êtes-vous sûr de vouloir réinitialiser toutes les statistiques ? Cette action est irréversible.')) {
                  onReset();
                }
              }}
              className="flex items-center gap-2 px-4 py-2 mx-auto text-xs font-[family-name:var(--font-inter)] text-[var(--text-muted)] hover:text-[var(--danger-rose)] transition-colors rounded-lg hover:bg-[rgba(181,131,141,0.06)]"
            >
              <RotateCcw className="size-3.5" />
              Réinitialiser les statistiques
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
