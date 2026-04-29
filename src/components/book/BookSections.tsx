'use client';

import MeditationTimer from './MeditationTimer';
import DhikrCounter from './DhikrCounter';
import CollapsibleSection from './CollapsibleSection';
import BreathingExercise from './BreathingExercise';
import { useState, useEffect, useRef } from 'react';
import { AlertTriangle, BookOpen, Star, Heart, Moon, Sun, Shield, Eye, Sparkles, ChevronRight } from 'lucide-react';

/* ──────────────────────────── Shared Components ──────────────────────────── */

function OrnamentDivider({ symbol = '✦ ✦ ✦' }: { symbol?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.5 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className="ornament-divider text-center my-12 text-2xl text-[var(--gold-primary)] opacity-40 tracking-[18px] select-none"
      style={visible ? { animation: 'bounceGentle 0.6s ease-out' } : undefined}
    >
      {symbol}
    </div>
  );
}

function SectionHeading({ id, title }: { id: string; title: string }) {
  return (
    <h2
      id={id}
      className="font-[family-name:var(--font-amiri)] text-3xl md:text-4xl text-[var(--gold-primary)] mb-6 border-l-4 border-[var(--mystic-indigo)] pl-5 py-1"
      style={{ textShadow: '0 0 30px rgba(201,162,39,0.15)', letterSpacing: '0.02em' }}
    >
      {title}
    </h2>
  );
}

function SubHeading({ title }: { title: string }) {
  return (
    <h3
      className="font-[family-name:var(--font-amiri)] text-xl md:text-2xl text-[var(--gold-light)] mt-8 mb-4"
      style={{ textShadow: '0 0 20px rgba(212,175,55,0.1)', letterSpacing: '0.015em' }}
    >
      {title}
    </h3>
  );
}

function ArabicVerse({ arabic, translation }: { arabic: string; translation?: string }) {
  return (
    <div className="arabic-verse-block my-6">
      <span className="arabic-verse-corner-bl" aria-hidden="true">✦</span>
      <span className="arabic-verse-corner-br" aria-hidden="true">✦</span>
      <p className="arabic-text font-[family-name:var(--font-naskh)] rtl text-[28px] md:text-[30px] text-[var(--gold-light)] text-center my-4 leading-[1.9]">
        {arabic}
      </p>
      {translation && (
        <p className="arabic-translation italic text-[var(--text-muted)] text-center text-sm mt-2 px-5">
          {translation}
        </p>
      )}
    </div>
  );
}

function QuoteBlock({ children }: { children: React.ReactNode }) {
  return (
    <blockquote className="quote-block bg-gradient-to-br from-[rgba(77,28,107,0.08)] to-[rgba(201,162,39,0.04)] border-l-4 border-[var(--mystic-indigo)] py-6 px-7 my-7 italic text-[17px] text-[var(--text-secondary)] rounded-r-[14px]">
      {children}
    </blockquote>
  );
}

function Callout({ type = 'info', children }: { type?: 'info' | 'warning' | 'danger' | 'success'; children: React.ReactNode }) {
  const styles = {
    info: 'bg-[rgba(0,212,255,0.06)] border-[var(--divine-cyan)] text-[var(--divine-cyan)]',
    warning: 'bg-[rgba(201,162,39,0.08)] border-[var(--gold-primary)] text-[var(--gold-primary)]',
    danger: 'bg-[rgba(181,131,141,0.08)] border-[var(--danger-rose)] text-[var(--danger-rose)]',
    success: 'bg-[rgba(86,211,100,0.08)] border-[var(--success-sage)] text-[var(--success-sage)]',
  };
  return (
    <div className={`callout p-[22px] my-7 rounded-[14px] border ${styles[type]}`}>
      {children}
    </div>
  );
}

function NumberedSteps({ steps }: { steps: string[] }) {
  return (
    <ol className="my-7 space-y-4 pl-2" style={{ counterReset: 'step-counter' }}>
      {steps.map((step, i) => (
        <li key={i} className="flex gap-4 items-start">
          <span
            className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-gradient-to-br from-[var(--mystic-indigo)] to-[#6B3FA0] text-[var(--gold-light)] text-sm font-[family-name:var(--font-inter)] font-bold shadow-[0_4px_12px_rgba(77,28,107,0.3)]"
          >
            {i + 1}
          </span>
          <span className="text-[var(--text-secondary)] leading-relaxed pt-1">{step}</span>
        </li>
      ))}
    </ol>
  );
}

function ExerciseBox({ title = 'Exercice Pratique', children }: { title?: string; children: React.ReactNode }) {
  return (
    <div className="exercise-box bg-gradient-to-b from-[rgba(28,33,40,0.8)] to-[rgba(22,27,34,0.9)] border-2 border-[var(--gold-primary)] rounded-[20px] pt-10 pb-10 px-10 my-8 relative shadow-[0_8px_30px_rgba(0,0,0,0.3),var(--shadow-gold)]">
      <div className="exercise-label absolute -top-3 left-6 bg-gradient-to-br from-[var(--gold-primary)] to-[var(--gold-light)] text-[var(--bg-primary)] px-5 py-1.5 rounded-[20px] font-[family-name:var(--font-inter)] text-[10px] font-bold tracking-[1.5px] uppercase shadow-[0_2px_8px_rgba(201,162,39,0.3)]">
        ✍ {title}
      </div>
      {children}
    </div>
  );
}

function WritingArea({ placeholder = 'Écrivez vos réflexions ici...', rows = 8 }: { placeholder?: string; rows?: number }) {
  return (
    <div className="writing-area-wrapper relative">
      <textarea
        className="writing-area w-full min-h-[260px] bg-[rgba(13,17,23,0.7)] border border-dashed border-[var(--gold-primary)] rounded-[14px] p-6 text-[var(--text-primary)] font-[family-name:var(--font-cormorant)] text-base leading-relaxed resize-y outline-none transition-all duration-300 focus:border-solid focus:shadow-[0_0_0_3px_rgba(201,162,39,0.15)]"
        placeholder={placeholder}
        rows={rows}
      />
      <span className="writing-cursor" aria-hidden="true" />
    </div>
  );
}

function StyledTable({ headers, rows }: { headers: string[]; rows: (string | React.ReactNode)[][] }) {
  return (
    <div className="my-7 overflow-x-auto rounded-[12px] border border-[var(--border-subtle)]">
      <table className="w-full text-sm">
        <thead>
          <tr className="bg-gradient-to-r from-[rgba(77,28,107,0.4)] to-[rgba(201,162,39,0.15)]">
            {headers.map((h, i) => (
              <th key={i} className="th-hover-line font-[family-name:var(--font-inter)] text-[13px] font-semibold text-[var(--gold-light)] uppercase tracking-wider px-5 py-3.5 text-left border-b border-[var(--border-glow)]">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="styled-table-row border-b border-[var(--border-subtle)] hover:bg-[rgba(77,28,107,0.08)]">
              {row.map((cell, j) => (
                <td key={j} className="px-5 py-3.5 text-[var(--text-secondary)] font-[family-name:var(--font-cormorant)] text-[15px]">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function MunajatBox({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="bg-gradient-to-br from-[rgba(77,28,107,0.12)] to-[rgba(0,212,255,0.04)] border border-[var(--divine-cyan)] rounded-[14px] p-6 my-6">
      <h4 className="font-[family-name:var(--font-amiri)] text-lg text-[var(--divine-cyan)] mb-3 flex items-center gap-2">
        <Heart className="size-4" /> {title}
      </h4>
      {children}
    </div>
  );
}

function PhaseCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="phase-card bg-gradient-to-b from-[rgba(28,33,40,0.8)] to-[rgba(22,27,34,0.9)] border border-[var(--border-subtle)] rounded-2xl p-[26px] text-center transition-all duration-400 hover:-translate-y-1.5 hover:border-[var(--mystic-indigo)] hover:shadow-[0_12px_35px_rgba(77,28,107,0.25),inset_0_1px_0_rgba(201,162,39,0.08)]">
      <div className="phase-card-icon text-4xl mb-4 transition-transform duration-400 hover:scale-110">{icon}</div>
      <h4 className="font-[family-name:var(--font-amiri)] text-lg text-[var(--gold-light)] mb-2" style={{ textShadow: '0 0 15px rgba(212,175,55,0.1)' }}>{title}</h4>
      <p className="font-[family-name:var(--font-cormorant)] text-sm text-[var(--text-muted)] leading-relaxed">{description}</p>
    </div>
  );
}

function PageSection({ id, children, className = '', style, noPadding = false }: { id: string; children: React.ReactNode; className?: string; style?: React.CSSProperties; noPadding?: boolean }) {
  return (
    <section
      id={id}
      className={`page-section ${noPadding ? 'py-0' : 'px-6 md:px-[65px] py-[50px] md:py-[70px]'} border-b border-[var(--border-subtle)] relative ${className}`}
      style={style}
    >
      {children}
    </section>
  );
}

/* ──────────────────────────── SECTION 1: Cover Page ──────────────────────────── */

export function CoverPage() {
  return (
    <PageSection
      id="cover"
      noPadding
      className="islamic-pattern-bg min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        background:
          'radial-gradient(ellipse at 50% 15%, rgba(77,28,107,0.35) 0%, transparent 55%), ' +
          'radial-gradient(ellipse at 50% 18%, rgba(201,162,39,0.12) 0%, transparent 40%), ' +
          'radial-gradient(ellipse at 80% 80%, rgba(201,162,39,0.06) 0%, transparent 45%), ' +
          'radial-gradient(ellipse at 20% 85%, rgba(0,212,255,0.04) 0%, transparent 40%), ' +
          'radial-gradient(ellipse at 50% 50%, rgba(13,17,23,0) 30%, rgba(13,17,23,0.6) 100%)',
      }}
    >
      {/* ── SVG Islamic Geometric Ornament Frame ── */}
      <svg
        className="inset-0 w-full h-full pointer-events-none select-none"
        style={{ position: 'absolute' }}
        viewBox="0 0 1000 1000"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer border frame */}
        <rect x="40" y="40" width="920" height="920" rx="12" fill="none" stroke="rgba(201,162,39,0.1)" strokeWidth="1" />
        <rect x="50" y="50" width="900" height="900" rx="10" fill="none" stroke="rgba(201,162,39,0.06)" strokeWidth="0.5" />

        {/* Top center ornament — 8-pointed star */}
        <g transform="translate(500, 55)" opacity="0.18">
          <polygon points="0,-18 5,-6 18,-6 8,3 12,16 0,8 -12,16 -8,3 -18,-6 -5,-6" fill="none" stroke="rgba(201,162,39,0.8)" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="4" fill="none" stroke="rgba(201,162,39,0.5)" strokeWidth="0.5" />
        </g>

        {/* Bottom center ornament — 8-pointed star */}
        <g transform="translate(500, 945)" opacity="0.18">
          <polygon points="0,-18 5,-6 18,-6 8,3 12,16 0,8 -12,16 -8,3 -18,-6 -5,-6" fill="none" stroke="rgba(201,162,39,0.8)" strokeWidth="0.8" />
          <circle cx="0" cy="0" r="4" fill="none" stroke="rgba(201,162,39,0.5)" strokeWidth="0.5" />
        </g>

        {/* Left center ornament */}
        <g transform="translate(55, 500)" opacity="0.15">
          <polygon points="0,-14 4,-5 14,-5 6,2 9,12 0,6 -9,12 -6,2 -14,-5 -4,-5" fill="none" stroke="rgba(201,162,39,0.7)" strokeWidth="0.7" />
        </g>

        {/* Right center ornament */}
        <g transform="translate(945, 500)" opacity="0.15">
          <polygon points="0,-14 4,-5 14,-5 6,2 9,12 0,6 -9,12 -6,2 -14,-5 -4,-5" fill="none" stroke="rgba(201,162,39,0.7)" strokeWidth="0.7" />
        </g>

        {/* Corner ornaments — top-left */}
        <g transform="translate(70, 70)" opacity="0.12">
          <path d="M0,30 L0,0 L30,0" fill="none" stroke="rgba(201,162,39,0.8)" strokeWidth="1.2" />
          <path d="M0,20 Q10,10 20,0" fill="none" stroke="rgba(201,162,39,0.5)" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="2" fill="rgba(201,162,39,0.4)" />
        </g>

        {/* Corner ornaments — top-right */}
        <g transform="translate(930, 70)" opacity="0.12">
          <path d="M0,0 L0,30" fill="none" stroke="rgba(201,162,39,0.8)" strokeWidth="1.2" />
          <path d="M0,0 L-30,0" fill="none" stroke="rgba(201,162,39,0.8)" strokeWidth="1.2" />
          <path d="M0,20 Q-10,10 -20,0" fill="none" stroke="rgba(201,162,39,0.5)" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="2" fill="rgba(201,162,39,0.4)" />
        </g>

        {/* Corner ornaments — bottom-left */}
        <g transform="translate(70, 930)" opacity="0.12">
          <path d="M0,-30 L0,0" fill="none" stroke="rgba(201,162,39,0.8)" strokeWidth="1.2" />
          <path d="M0,0 L30,0" fill="none" stroke="rgba(201,162,39,0.8)" strokeWidth="1.2" />
          <path d="M0,-20 Q10,-10 20,0" fill="none" stroke="rgba(201,162,39,0.5)" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="2" fill="rgba(201,162,39,0.4)" />
        </g>

        {/* Corner ornaments — bottom-right */}
        <g transform="translate(930, 930)" opacity="0.12">
          <path d="M0,0 L0,-30" fill="none" stroke="rgba(201,162,39,0.8)" strokeWidth="1.2" />
          <path d="M0,0 L-30,0" fill="none" stroke="rgba(201,162,39,0.8)" strokeWidth="1.2" />
          <path d="M0,-20 Q-10,-10 -20,0" fill="none" stroke="rgba(201,162,39,0.5)" strokeWidth="0.6" />
          <circle cx="0" cy="0" r="2" fill="rgba(201,162,39,0.4)" />
        </g>

        {/* Geometric diamond chain — top edge */}
        <g opacity="0.08">
          {[150, 250, 350, 500, 650, 750, 850].map((x, i) => (
            <rect key={`top-diamond-${i}`} x={x - 3} y="47" width="6" height="6" rx="1" transform={`rotate(45 ${x} 50)`} fill="rgba(201,162,39,0.6)" />
          ))}
        </g>

        {/* Geometric diamond chain — bottom edge */}
        <g opacity="0.08">
          {[150, 250, 350, 500, 650, 750, 850].map((x, i) => (
            <rect key={`bot-diamond-${i}`} x={x - 3} y="947" width="6" height="6" rx="1" transform={`rotate(45 ${x} 950)`} fill="rgba(201,162,39,0.6)" />
          ))}
        </g>
      </svg>

      <div className="text-center max-w-2xl mx-auto px-6">
        {/* Radial gradient glow behind the moon */}
        <div className="relative inline-block mb-8">
          <div
            className="absolute inset-0 rounded-full"
            style={{
              background: 'radial-gradient(circle, rgba(201,162,39,0.2) 0%, rgba(77,28,107,0.08) 40%, transparent 70%)',
              transform: 'scale(2.5)',
              filter: 'blur(20px)',
              animation: 'pulse-gold 6s ease-in-out infinite',
            }}
          />
          {/* Moon ornament */}
          <div className="cover-ornament text-[75px] select-none relative z-10" style={{ filter: 'drop-shadow(0 0 40px rgba(201,162,39,0.5))' }}>
            🌙
          </div>
        </div>

        {/* Title with animated shimmer */}
        <h1
          className="cover-title font-[family-name:var(--font-amiri)] text-[clamp(36px,6vw,58px)] font-bold leading-tight mb-5"
          style={{
            backgroundImage: 'linear-gradient(90deg, var(--gold-dark) 0%, var(--gold-light) 20%, var(--gold-primary) 35%, var(--gold-light) 50%, var(--gold-primary) 65%, var(--gold-light) 80%, var(--gold-dark) 100%)',
            backgroundSize: '200% auto',
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            animation: 'titleShimmer 8s linear infinite',
            textShadow: 'none',
          }}
        >
          L&apos;Alchimie du Miroir
        </h1>

        {/* Subtitle */}
        <p className="cover-subtitle font-[family-name:var(--font-inter)] text-[15px] font-light tracking-[4px] uppercase text-[var(--text-muted)] mb-8">
          Niveau Trois : Maîtrise
        </p>

        {/* Level Badge */}
        <div className="cover-level-badge inline-flex items-center gap-3 px-10 py-3.5 border-2 border-[var(--gold-primary)] rounded-full text-[var(--gold-light)] font-[family-name:var(--font-inter)] text-[13px] font-semibold tracking-[2.5px] uppercase mb-10">
          <Star className="size-4" />
          Guide Avancé — Techniques &amp; Pratiques Nocturnes
          <Star className="size-4" />
        </div>

        {/* Description */}
        <p className="font-[family-name:var(--font-cormorant)] text-[18px] text-[var(--text-secondary)] leading-relaxed max-w-xl mx-auto mb-10">
          Un guide interactif pour approfondir votre parcours spirituel à travers le Fana intensif,
          les Noms Divins, le Dhikr du cœur, les états spirituels et la pratique nocturne.
        </p>

        {/* Warning */}
        <div className="callout bg-[rgba(181,131,141,0.1)] border border-[var(--danger-rose)] p-5 rounded-[14px] text-center max-w-lg mx-auto mb-12">
          <p className="text-[var(--danger-rose)] text-sm font-[family-name:var(--font-inter)] font-medium flex items-center justify-center gap-2">
            <AlertTriangle className="size-4 flex-shrink-0" />
            Ce guide est réservé aux pratiquants ayant complété les Niveaux 1 et 2.
          </p>
        </div>

        {/* Author Credits */}
        <div className="space-y-1">
          <p className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] tracking-[3px] uppercase">
            Conçu avec sagesse et dévotion
          </p>
          <p className="font-[family-name:var(--font-amiri)] text-lg text-[var(--gold-primary)]">
            L&apos;Alchimie du Miroir
          </p>
        </div>

        {/* Footer */}
        <div className="mt-16 pt-8 border-t border-[var(--border-subtle)]">
          <p className="font-[family-name:var(--font-inter)] text-[11px] text-[var(--text-muted)] tracking-widest uppercase">
            Troisième Niveau — Le Chemin de la Maîtrise
          </p>
        </div>
      </div>
    </PageSection>
  );
}

/* ──────────────────────────── SECTION 2: Warning Page ──────────────────────────── */

export function WarningPage() {
  const [checks, setChecks] = useState<boolean[]>([false, false, false, false, false, false]);

  const conditions = [
    "Avoir complété avec succès le Niveau 1 (Fondations) et le Niveau 2 (Pratiques)",
    'Pratiquer régulièrement la Salat et avoir une discipline spirituelle établie',
    'Avoir un guide spirituel (murshid) ou un enseignant qualifié',
    'Être en bonne santé physique et mentale',
    'S\'engager à pratiquer avec sincérité et patience',
    'Comprendre que les états spirituels viennent de Dieu seul',
  ];

  return (
    <PageSection id="avertissement">
      <SectionHeading id="avertissement" title="⚠ Avertissement Préalable" />

      <Callout type="danger">
        <div className="flex items-start gap-3">
          <AlertTriangle className="size-5 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-[family-name:var(--font-inter)] font-semibold text-base mb-2">Conditions Préalables Requises</p>
            <p className="font-[family-name:var(--font-cormorant)] text-[15px] text-[var(--danger-rose)] opacity-90 leading-relaxed">
              Ce niveau avancé s&apos;adresse exclusivement aux pratiquants ayant assimilé les fondations des Niveaux précédents.
              L&apos;accès aux techniques décrites sans préparation adéquate peut entraîner des déséquilibres spirituels et psychologiques.
            </p>
          </div>
        </div>
      </Callout>

      <SubHeading title="Conditions à remplir" />

      <div className="my-6 space-y-3">
        {conditions.map((cond, i) => (
          <label key={i} className="flex items-start gap-3 cursor-pointer group p-3 rounded-lg transition-colors hover:bg-[rgba(201,162,39,0.04)]">
            <div
              className="flex-shrink-0 mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center transition-all"
              style={{
                borderColor: checks[i] ? 'var(--gold-primary)' : 'var(--border-glow)',
                backgroundColor: checks[i] ? 'var(--gold-primary)' : 'transparent',
              }}
              onClick={() => setChecks(prev => prev.map((c, j) => j === i ? !c : c))}
            >
              {checks[i] && <span className="text-[var(--bg-primary)] text-xs">✓</span>}
            </div>
            <span className={`font-[family-name:var(--font-cormorant)] text-[15px] leading-relaxed transition-colors ${checks[i] ? 'text-[var(--gold-light)]' : 'text-[var(--text-secondary)]'}`}>
              {cond}
            </span>
          </label>
        ))}
      </div>

      <SubHeading title="Table d&apos;Auto-Évaluation" />

      <StyledTable
        headers={['Critère', 'Niveau Requis', 'Votre Statut']}
        rows={[
          ['Pratique quotidienne du dhikr', 'Minimum 6 mois', '☐ À évaluer'],
          ['Lectures du Niveau 2 complétées', '100%', '☐ À évaluer'],
          ['Pratique de la Salat régulière', '5 prières/jour', '☐ À évaluer'],
          ['Expérience du Fana (niveau basique)', 'Confirmée', '☐ À évaluer'],
          ['Relation avec un guide spirituel', 'Établie', '☐ À évaluer'],
          ['Santé mentale stable', 'Confirmée', '☐ À évaluer'],
        ]}
      />

      <OrnamentDivider />
    </PageSection>
  );
}

/* ──────────────────────────── SECTION 3: Table of Contents ──────────────────────────── */

export function TableOfContents() {
  return (
    <PageSection id="sommaire">
      <SectionHeading id="sommaire" title="Sommaire" />

      <div className="my-8 overflow-x-auto rounded-[12px] border border-[var(--border-subtle)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gradient-to-r from-[rgba(77,28,107,0.4)] to-[rgba(201,162,39,0.15)]">
              <th className="font-[family-name:var(--font-inter)] text-[13px] font-semibold text-[var(--gold-light)] uppercase tracking-wider px-5 py-3.5 text-left border-b border-[var(--border-glow)]">Section</th>
              <th className="font-[family-name:var(--font-inter)] text-[13px] font-semibold text-[var(--gold-light)] uppercase tracking-wider px-5 py-3.5 text-left border-b border-[var(--border-glow)]">Titre</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Avertissement', 'Conditions préalables et auto-évaluation'],
              ['Introduction', 'Vue d\'ensemble du Niveau 3'],
              ['Partie A — Section 1', 'Le Point Noir : Fana Intensif'],
              ['Partie A — Section 2', 'Les Noms Divins : Asmāʾ ul-Ḥusnā'],
              ['Partie A — Section 3', 'Le Dhikr du Cœur'],
              ['Partie A — Section 4', 'Les États Spirituels'],
              ['Partie B — Section 1', 'Qiyām al-Layl : Les Fondations'],
              ['Partie B — Section 2', 'La Séance Nocturne Complète'],
              ['Partie B — Section 3', 'Le Programme de 40 Jours'],
              ['Annexes', 'Glossaire des termes techniques'],
            ].map(([section, title], i) => (
              <tr key={i} className="border-b border-[var(--border-subtle)] transition-colors hover:bg-[rgba(77,28,107,0.08)]">
                <td className="px-5 py-3.5 font-[family-name:var(--font-inter)] text-[13px] text-[var(--text-muted)] uppercase tracking-wider">{section}</td>
                <td className="px-5 py-3.5 text-[var(--text-secondary)] font-[family-name:var(--font-cormorant)] text-[15px]">{title}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <OrnamentDivider />
    </PageSection>
  );
}

/* ──────────────────────────── SECTION 4: Introduction ──────────────────────────── */

export function Introduction() {
  return (
    <PageSection id="introduction">
      <SectionHeading id="introduction" title="Introduction — Le Chemin de la Maîtrise" />

      <p className="font-[family-name:var(--font-cormorant)] text-[17px] text-[var(--text-secondary)] leading-relaxed mb-6">
        Le troisième niveau de l&apos;Alchimie du Miroir représente le passage de la pratique régulière à la maîtrise profonde.
        Ici, chaque technique apprise dans les niveaux précédents est approfondie, intensifiée et intégrée dans une pratique
        nocturne complète qui transforme l&apos;être tout entier.
      </p>

      <QuoteBlock>
        <p>&laquo; Celui qui connaît son âme connaît son Seigneur. Et celui qui connaît son Seigneur, son âme se dissout en Lui. &raquo;</p>
        <footer className="mt-3 not-italic text-sm text-[var(--text-muted)]">— Sagesse soufie</footer>
      </QuoteBlock>

      <SubHeading title="Les Cinq Piliers du Niveau 3" />

      <div className="phase-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[22px] my-8">
        <PhaseCard icon="🌑" title="Le Point Noir" description="Fana intensif — la dissolution de l'ego dans la contemplation profonde du Divin." />
        <PhaseCard icon="✨" title="Les Noms Divins" description="Asmāʾ ul-Ḥusnā — invoquer les attributs de Dieu pour transformer le cœur." />
        <PhaseCard icon="💓" title="Dhikr du Cœur" description="La récitation silencieuse qui résonne dans chaque fibre de l'être." />
        <PhaseCard icon="🌊" title="États Spirituels" description="Jadhb, Wajd, Sukr — naviguer les états supérieurs de la conscience." />
        <PhaseCard icon="🌙" title="Qiyām al-Layl" description="La prière nocturne — l'heure où les cieux s'ouvrent aux cœurs sincères." />
      </div>

      <SubHeading title="Principes Fondamentaux" />

      <NumberedSteps
        steps={[
          'La sincérité (ikhlāṣ) est la fondation de toute pratique. Chaque acte doit être dirigé vers Dieu seul.',
          'La patience (ṣabr) est l\'épée du croyant. Les états spirituels ne se forcent pas — ils se reçoivent.',
          'La gratitude (shukr) ouvre la porte à des états plus élevés. Remerciez pour chaque progrès.',
          'L\'humilité (tawāḍuʿ) protège des pièges de l\'ego. Plus vous avancez, plus vous devez vous humilier.',
          'La constance (murāwala) est plus noble que l\'intensité occasionnelle. Préférez la goutte régulière au torrent sporadique.',
          'Le suivi de la Sunnah assure l\'équilibre. Ne négligez jamais les pratiques prophétiques pour les techniques spirituelles.',
        ]}
      />

      <OrnamentDivider />
    </PageSection>
  );
}

/* ──────────────────────────── SECTION 5: Part A.1 — Point Noir ──────────────────────────── */

export function PartEA_PointNoir() {
  return (
    <PageSection id="point-noir">
      <SectionHeading id="point-noir" title="Partie A.1 — Le Point Noir : Fana Intensif" />

      <ArabicVerse
        arabic="كُلُّ مَنْ عَلَيْهَا فَانٍ ۝ وَيَبْقَىٰ وَجْهُ رَبِّكَ ذُو الْجَلَالِ وَالْإِكْرَامِ"
        translation="« Tout ce qui se trouve sur elle [la terre] est périssable. Seul subsiste le Visage de ton Seigneur, plein de majesté et de noblesse. » — Coran 55:26-27"
      />

      <QuoteBlock>
        <p>Le Point Noir est l&apos;espace entre deux pensées — le vide sacré où l&apos;ego se dissout et où la lumière divine pénètre.
        Au Niveau 3, nous ne contemplons plus seulement le point, nous y plongeons entièrement.</p>
      </QuoteBlock>

      <SubHeading title="Niveau 1 vs Niveau 3 : Comparaison" />

      <StyledTable
        headers={['Aspect', 'Niveau 1 — Fondation', 'Niveau 3 — Maîtrise']}
        rows={[
          ['Durée', '5 minutes', '15-30 minutes'],
          ['Concentration', 'Maintenir le point', 'Devenir le point'],
          ['État visé', 'Calme mental', 'Fana — dissolution'],
          ['Respiration', 'Comptée (4-4-4-4)', 'Naturelle, oubliée'],
          ['Fréquence', 'Quotidienne', 'Intégrée à la pratique nocturne'],
          ['Signes', 'Paix intérieure', 'Extinction du « je »'],
        ]}
      />

      <SubHeading title="Technique du Fana Intensif" />

      <NumberedSteps
        steps={[
          'Asseyez-vous dans l\'obscurité totale. La lumière atténue la profondeur de la contemplation.',
          'Fermez les yeux et visualisez un point noir infiniment profond au centre de votre conscience.',
          'Commencez par répéter silencieusement « Allāh » avec chaque expiration naturelle.',
          'Laissez chaque répétition creuser le point plus profondément — comme un puits sans fond.',
          'Quand les pensées surgissent, ne les combattez pas. Observez-les se dissoudre dans le point.',
          'Progressivement, le « celui qui contemple » et « le contemplé » fusionnent.',
          'Restez dans cet état aussi longtemps que possible. Le silence qui suit est le vrai dhikr.',
          'Pour revenir, prononcez doucement : « Subḥān Allāh wa bi-ḥamdihi » trois fois.',
        ]}
      />

      <ArabicVerse
        arabic="فَأَيْنَمَا تُوَلُّوا فَثَمَّ وَجْهُ اللَّهِ"
        translation="« Où que vous vous tourniez, là est la Face de Dieu. » — Coran 2:115"
      />

      <SubHeading title="Signes du Fana" />

      <StyledTable
        headers={['Signes Positifs ✦', 'Signes Négatifs ⚠']}
        rows={[
          ['Sensation de légèreté et d\'expansion', 'Vertiges ou nausées (arrêter immédiatement)'],
          ['Perte de la notion du temps', 'Attachement à l\'état (orgueil spirituel)'],
          ['Pleine conscience sans effort', 'Confusion mentale prolongée'],
          ['Amour et compassion spontanés', 'Isolement social excessif'],
          ['Renouvellement de la foi (īmān)', 'Prétention à des visions ou miracles'],
        ]}
      />

      <MeditationTimer
        id="timer-point-noir"
        title="Méditation du Point Noir"
        subtitle="Fana Intensif — 15 minutes"
        initialMinutes={15}
      />

      <ExerciseBox title="Exercice : Journal du Fana">
        <div className="space-y-7 mt-4">
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
              Date de la pratique
            </label>
            <input
              type="date"
              className="w-full max-w-xs bg-[rgba(13,17,23,0.7)] border border-dashed border-[var(--gold-primary)] rounded-[10px] px-4 py-2.5 text-[var(--text-primary)] font-[family-name:var(--font-cormorant)] text-base outline-none transition-all focus:border-solid focus:shadow-[0_0_0_3px_rgba(201,162,39,0.15)]"
            />
          </div>
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
              Observations pendant la méditation
            </label>
            <WritingArea placeholder="Décrivez ce que vous avez ressenti, vu ou vécu pendant la méditation du Point Noir..." />
          </div>
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
              État avant et après
            </label>
            <WritingArea placeholder="Comment étiez-vous avant ? Et comment vous sentez-vous maintenant ?" rows={4} />
          </div>
        </div>
      </ExerciseBox>

      <OrnamentDivider />
    </PageSection>
  );
}

/* ──────────────────────────── SECTION 6: Part A.2 — Noms Divins ──────────────────────────── */

export function PartEB_NomsDivins() {
  return (
    <PageSection id="noms-divins">
      <SectionHeading id="noms-divins" title="Partie A.2 — Les Noms Divins : Asmāʾ ul-Ḥusnā" />

      <p className="font-[family-name:var(--font-cormorant)] text-[17px] text-[var(--text-secondary)] leading-relaxed mb-6">
        Les Noms Divins sont les portes par lesquelles le serviteur accède aux attributs divins.
        Au Niveau 3, nous pratiquons l&apos;inversion — transformer nos défauts par l&apos;invocation systématique des Noms correspondants.
      </p>

      <ArabicVerse
        arabic="وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا"
        translation="« C'est à Allah qu'appartiennent les plus beaux noms. Invoquez-Le par eux. » — Coran 7:180"
      />

      {/* ── Groupe 1 : Miséricorde ── */}
      <SubHeading title="Groupe 1 : Les Noms de la Miséricorde" />

      <StyledTable
        headers={['Nom Arabe', 'Translittération', 'Sens']}
        rows={[
          ['الرَّحْمَـٰنُ', 'Ar-Raḥmān', 'Le Tout-Miséricordieux'],
          ['الرَّحِيمُ', 'Ar-Raḥīm', 'Le Très-Miséricordieux'],
          ['الغَفُورُ', 'Al-Ghafūr', 'Le Pardonneur'],
          ['التَّوَّابُ', 'At-Tawwāb', 'Celui qui accueille le repentir'],
          ['الْعَفُوُّ', 'Al-ʿAfūww', 'Le Clément'],
        ]}
      />

      <ArabicVerse
        arabic="بِسْمِ اللَّهِ الرَّحْمَـٰنِ الرَّحِيمِ"
        translation="Au nom d'Allah, le Tout-Miséricordieux, le Très-Miséricordieux."
      />

      <Callout type="info">
        <div className="flex items-start gap-3">
          <Sparkles className="size-4 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-[family-name:var(--font-inter)] font-semibold text-sm mb-1">Inversion : Ar-Raḥmān</p>
            <p className="font-[family-name:var(--font-cormorant)] text-[14px] opacity-90 leading-relaxed">
              Si votre défaut est la dureté du cœur, invoquez <strong>Ar-Raḥmān</strong> 100 fois après chaque prière.
              Visualisez la miséricorde divine pénétrant chaque cellule de votre cœur.
            </p>
          </div>
        </div>
      </Callout>

      <MunajatBox title="Munājāt de Miséricorde">
        <p className="arabic font-[family-name:var(--font-naskh)] rtl text-[24px] text-[var(--gold-light)] text-center my-4 leading-[1.9]">
          اللَّهُمَّ يَا رَحْمَنُ ارْحَمْنِي بِرَحْمَتِكَ
        </p>
        <p className="arabic-translation italic text-[var(--text-muted)] text-center text-sm mb-4">
          « Ô Allah, Ô Très-Miséricordieux, fais-moi miséricorde par Ta miséricorde. »
        </p>
      </MunajatBox>

      <MeditationTimer
        id="timer-misericorde"
        title="Méditation des Noms de Miséricorde"
        subtitle="Inversion du cœur — 20 minutes"
        initialMinutes={20}
      />

      <CollapsibleSection id="noms-divins-groups" title="Autres groupes de Noms Divins" previewLines={2}>
      {/* ── Groupe 2 : Puissance ── */}
      <SubHeading title="Groupe 2 : Les Noms de la Puissance" />

      <StyledTable
        headers={['Nom Arabe', 'Translittération', 'Sens']}
        rows={[
          ['الْقَوِيُّ', 'Al-Qawī', 'Le Fort'],
          ['الْعَزِيزُ', 'Al-ʿAzīz', 'Le Tout-Puissant'],
          ['الْمُتَكَبِّرُ', 'Al-Mutakabbir', 'Le Suprême'],
          ['الْجَبَّارُ', 'Al-Jabbār', 'Le Dominateur'],
          ['الْحَكِيمُ', 'Al-Ḥakīm', 'Le Sage'],
        ]}
      />

      <Callout type="info">
        <div className="flex items-start gap-3">
          <Sparkles className="size-4 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-[family-name:var(--font-inter)] font-semibold text-sm mb-1">Inversion : Al-ʿAzīz</p>
            <p className="font-[family-name:var(--font-cormorant)] text-[14px] opacity-90 leading-relaxed">
              Si vous vous sentez faible ou impuissant, invoquez <strong>Al-ʿAzīz</strong>. La vraie puissance appartient à Dieu seul — en L&apos;invoquant, vous puisez à la Source.
            </p>
          </div>
        </div>
      </Callout>

      {/* ── Groupe 3 : Connaissance ── */}
      <SubHeading title="Groupe 3 : Les Noms de la Connaissance" />

      <StyledTable
        headers={['Nom Arabe', 'Translittération', 'Sens']}
        rows={[
          ['الْعَلِيمُ', 'Al-ʿAlīm', 'L\'Omniscient'],
          ['الْخَبِيرُ', 'Al-Khabīr', 'Le Bien-Informé'],
          ['الشَّهِيدُ', 'Ash-Shahīd', 'Le Témoin'],
          ['الْحَقُّ', 'Al-Ḥaqq', 'La Vérité'],
          ['النُّورُ', 'An-Nūr', 'La Lumière'],
        ]}
      />

      {/* ── Groupe 4 : Suffisance ── */}
      <SubHeading title="Groupe 4 : Les Noms de la Suffisance" />

      <StyledTable
        headers={['Nom Arabe', 'Translittération', 'Sens']}
        rows={[
          ['الْكَافِي', 'Al-Kāfī', 'Celui qui suffit'],
          ['الْمُغْنِي', 'Al-Mughnī', 'Celui qui enrichit'],
          ['الْوَكِيلُ', 'Al-Wakīl', 'Le Défenseur'],
          ['الرَّزَّاقُ', 'Ar-Razzāq', 'Le Pourvoyeur'],
          ['الْوَاسِعُ', 'Al-Wāsiʿ', 'L\'Immense'],
        ]}
      />

      <ArabicVerse
        arabic="وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ"
        translation="« Et quiconque place sa confiance en Allah, Il lui suffit. » — Coran 65:3"
      />

      {/* ── Groupe 5 : Beauté ── */}
      <SubHeading title="Groupe 5 : Les Noms de la Beauté" />

      <StyledTable
        headers={['Nom Arabe', 'Translittération', 'Sens']}
        rows={[
          ['الْجَمِيلُ', 'Al-Jamīl', 'Le Beau'],
          ['الْحَمِيدُ', 'Al-Ḥamīd', 'Le Digne de louange'],
          ['الْوَلِيُّ', 'Al-Walī', 'Le Protecteur'],
          ['الْوَدُودُ', 'Al-Wadūd', 'Le Plein d\'amour'],
          ['الْبَرُّ', 'Al-Barr', 'Le Bienfaisant'],
        ]}
      />
      </CollapsibleSection>

      <ExerciseBox title="Exercice : Inversion par les Noms Divins">
        <div className="space-y-7 mt-4">
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
              Défaut à transformer
            </label>
            <input
              type="text"
              placeholder="Ex: colère, impatience, orgueil..."
              className="w-full bg-[rgba(13,17,23,0.7)] border border-dashed border-[var(--gold-primary)] rounded-[10px] px-4 py-2.5 text-[var(--text-primary)] font-[family-name:var(--font-cormorant)] text-base outline-none transition-all focus:border-solid focus:shadow-[0_0_0_3px_rgba(201,162,39,0.15)]"
            />
          </div>
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
              Nom Divin correspondant
            </label>
            <input
              type="text"
              placeholder="Ex: Ar-Raḥmān, As-Ṣabūr, Al-Wadūd..."
              className="w-full bg-[rgba(13,17,23,0.7)] border border-dashed border-[var(--gold-primary)] rounded-[10px] px-4 py-2.5 text-[var(--text-primary)] font-[family-name:var(--font-cormorant)] text-base outline-none transition-all focus:border-solid focus:shadow-[0_0_0_3px_rgba(201,162,39,0.15)]"
            />
          </div>
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
              Journal de l'inversion (observations sur 7 jours)
            </label>
            <WritingArea placeholder="Notez chaque jour vos observations : états, résistances, progrès..." rows={6} />
          </div>
        </div>
      </ExerciseBox>

      <OrnamentDivider />
    </PageSection>
  );
}

/* ──────────────────────────── SECTION 7: Part A.3 — Dhikr du Cœur ──────────────────────────── */

export function PartEC_DhikrCoeur() {
  const [signsChecked, setSignsChecked] = useState<boolean[]>([false, false, false, false, false, false]);

  const signs = [
    'Le cœur vibre spontanément avec le dhikr, même en dehors des moments formels',
    'Le sommeil est léger — le cœur continue son rappel dans le sommeil',
    'La langue se tait naturellement — la parole devient précieuse',
    'Les distractions diminuent considérablement pendant les prières',
    'Un amour profond pour le Prophète ﷺ émerge spontanément',
    'La paix intérieure persiste même dans les épreuves',
  ];

  return (
    <PageSection id="dhikr-coeur">
      <SectionHeading id="dhikr-coeur" title="Partie A.3 — Le Dhikr du Cœur" />

      <p className="font-[family-name:var(--font-cormorant)] text-[17px] text-[var(--text-secondary)] leading-relaxed mb-6">
        Le dhikr du cœur est le sommet de la pratique du rappel. Au Niveau 3, la langue se tait et le cœur prend le relais —
        chaque battement devient une invocation, chaque souffle une prière.
      </p>

      <ArabicVerse
        arabic="أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ"
        translation="« N'est-ce point par le rappel d'Allah que les cœurs se tranquillisent ? » — Coran 13:28"
      />

      <SubHeading title="Les Trois Niveaux du Dhikr" />

      <StyledTable
        headers={['Niveau', 'Type', 'Description', 'Signe']}
        rows={[
          ['1', 'Dhikr de la langue', 'Répétition verbale avec concentration', 'Les larmes coulent facilement'],
          ['2', 'Dhikr du cœur', 'Répétition silencieuse, le cœur résonne', 'Le cœur bat avec le dhikr'],
          ['3', 'Dhikr de l\'être', 'L\'être tout entier devient dhikr', 'L\'oubli de soi dans le Rappel'],
        ]}
      />

      <Callout type="success">
        <div className="flex items-start gap-3">
          <Sparkles className="size-4 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-[family-name:var(--font-inter)] font-semibold text-sm mb-1">La Progression Naturelle</p>
            <p className="font-[family-name:var(--font-cormorant)] text-[14px] opacity-90 leading-relaxed">
              Ne cherchez jamais à forcer le passage d&apos;un niveau à l&apos;autre. Le dhikr du cœur s&apos;ouvre naturellement
              quand la langue a suffisamment « engraissé » le cœur par la répétition constante.
            </p>
          </div>
        </div>
      </Callout>

      <CollapsibleSection id="dhikr-coeur-technique" title="Technique et signes du Dhikr" previewLines={2}>
      <SubHeading title="Technique du Dhikr du Cœur" />

      <NumberedSteps
        steps={[
          'Commencez par 10 minutes de dhikr vocal (lā ilāha illā Allāh) pour préparer le cœur.',
          'Puis passez au dhikr subvocal — bougez les lèvres sans émettre de son.',
          'Progressivement, arrêtez le mouvement des lèvres. Portez toute votre attention sur le cœur.',
          'Visualisez le Nom « Allāh » s\'inscrire dans votre cœur à chaque battement.',
          'Quand le cœur prend le relais, vous le sentirez vibrer — comme un tambour intérieur doux.',
          'Restez dans cet état. Ne cherchez rien d\'autre. Le cœur sait ce qu\'il fait.',
          'Pour clôturer, envoyez des ṣalawāt sur le Prophète ﷺ — la clé qui ouvre toutes les portes.',
        ]}
      />

      <ArabicVerse
        arabic="لَا إِلَٰهَ إِلَّا اللَّهُ"
        translation="« Il n'y a de divinité qu'Allah. » — La Shahada du cœur"
      />

      <SubHeading title="Signes du Dhikr du Cœur" />

      <div className="my-6 space-y-3">
        {signs.map((sign, i) => (
          <label key={i} className="flex items-start gap-3 cursor-pointer group p-3 rounded-lg transition-colors hover:bg-[rgba(201,162,39,0.04)]">
            <div
              className="flex-shrink-0 mt-0.5 w-5 h-5 rounded border-2 flex items-center justify-center transition-all"
              style={{
                borderColor: signsChecked[i] ? 'var(--gold-primary)' : 'var(--border-glow)',
                backgroundColor: signsChecked[i] ? 'var(--gold-primary)' : 'transparent',
              }}
              onClick={() => setSignsChecked(prev => prev.map((c, j) => j === i ? !c : c))}
            >
              {signsChecked[i] && <span className="text-[var(--bg-primary)] text-xs">✓</span>}
            </div>
            <span className={`font-[family-name:var(--font-cormorant)] text-[15px] leading-relaxed transition-colors ${signsChecked[i] ? 'text-[var(--gold-light)]' : 'text-[var(--text-secondary)]'}`}>
              {sign}
            </span>
          </label>
        ))}
      </div>
      </CollapsibleSection>

      <MeditationTimer
        id="timer-dhikr-coeur"
        title="Dhikr du Cœur"
        subtitle="De la langue au cœur — 20 minutes"
        initialMinutes={20}
      />

      {/* ── Dhikr Counter (Tasbīh) ── */}
      <DhikrCounter
        label="Dhikr du Cœur"
        dhikrPhrase="سُبْحَانَ اللَّهِ وَبِحَمْدِهِ"
        defaultTarget={33}
      />

      <ExerciseBox title="Exercice : Carnet du Dhikr">
        <div className="space-y-7 mt-4">
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
              Date de la pratique
            </label>
            <input
              type="date"
              className="w-full max-w-xs bg-[rgba(13,17,23,0.7)] border border-dashed border-[var(--gold-primary)] rounded-[10px] px-4 py-2.5 text-[var(--text-primary)] font-[family-name:var(--font-cormorant)] text-base outline-none transition-all focus:border-solid focus:shadow-[0_0_0_3px_rgba(201,162,39,0.15)]"
            />
          </div>
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
              Quel niveau de dhikr avez-vous atteint aujourd'hui ?
            </label>
            <WritingArea placeholder="Langue ? Subvocal ? Cœur ? Décrivez votre expérience..." rows={4} />
          </div>
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
              Résistances et difficultés
            </label>
            <WritingArea placeholder="Qu'est-ce qui a freiné votre progression ?" rows={4} />
          </div>
        </div>
      </ExerciseBox>

      <OrnamentDivider />
    </PageSection>
  );
}

/* ──────────────────────────── SECTION 8: Part A.4 — États Spirituels ──────────────────────────── */

export function PartED_EtatsSpirituels() {
  const [selectedState, setSelectedState] = useState('');

  const states = [
    {
      name: 'Jadhb',
      title: 'L\'Attraction Divine',
      icon: '🧲',
      description: 'Le serviteur est attiré irrésistiblement vers Dieu. C\'est un état de traction spirituelle où la volonté propre s\'efface devant l\'appel divin.',
      signs: ['Perte d\'intérêt pour les occupations mondaines', 'Désir intense de solitude et de prière', 'Larmes faciles à la mention de Dieu', 'Sensation d\'être « tiré » vers le haut'],
      conseil: 'Ne résistez pas au Jadhb, mais ne le recherchez pas non plus. Contentez-vous d\'être un instrument entre les mains du Divin.',
    },
    {
      name: 'Wajd',
      title: 'L\'Extase Trouvée',
      icon: '💫',
      description: 'Le Wajd est l\'état où le serviteur « trouve » Dieu dans la profondeur de son être. C\'est une joie qui dépasse toute compréhension humaine.',
      signs: ['Joie inexplicable qui envahit le cœur', 'Sensation de fusion avec l\'objet de contemplation', 'Incapacité de décrire l\'expérience', 'Le corps peut trembler ou être immobile'],
      conseil: 'Le Wajd ne doit jamais être raconté. Ce qui est donné en secret doit rester secret. Le partager diminue sa lumière.',
    },
    {
      name: 'Sukr',
      title: 'L\'Ivresse Spirituelle',
      icon: '🍷',
      description: 'Le Sukr est l\'ivresse de l\'amour divin. Le serviteur est « enivré » par la proximité de Dieu, au point d\'en perdre la clarté rationnelle.',
      signs: ['Confusion entre le créateur et la création', 'Paroles incohérentes ou poétiques', 'Déconnexion temporaire du monde matériel', 'Alternance entre extase et angoisse'],
      conseil: 'Le Sukr est dangereux sans un guide. Mieux vaut la sobriété (ṣaḥw) que l\'ivresse sans maître. L\'équilibre est la clé.',
    },
    {
      name: 'Qabḍ',
      title: 'La Contraction',
      icon: '⬇️',
      description: 'Le Qabḍ est un état de contraction spirituelle où le serviteur se sent distant de Dieu. C\'est une épreuve de purification.',
      signs: ['Sécheresse spirituelle et désolation', 'Difficulté à se concentrer en prière', 'Sensation d\'abandon divin', 'Les péchés passés resurgissent avec force'],
      conseil: 'Le Qabḍ est un cadeau déguisé en épreuve. C\'est Dieu qui vous purifie. Ne désespérez pas — après la contraction vient l\'expansion (Baṣṭ).',
    },
    {
      name: 'Baṣṭ',
      title: 'L\'Expansion',
      icon: '🌟',
      description: 'Le Baṣṭ est l\'état inverse du Qabḍ — une expansion de la conscience spirituelle où tout devient clair et lumineux.',
      signs: ['Facilité dans l\'adoration et le dhikr', 'Clarté intérieure et certitude (yaqīn)', 'Amour universel pour toute la création', 'Compréhension profonde des textes sacrés'],
      conseil: 'Le Baṣṭ est un état de grâce. Utilisez-le pour renforcer votre pratique, car il n\'est pas permanent. Stockez la lumière pour les nuits sombres.',
    },
  ];

  return (
    <PageSection id="etats-spirituels">
      <SectionHeading id="etats-spirituels" title="Partie A.4 — Les États Spirituels" />

      <p className="font-[family-name:var(--font-cormorant)] text-[17px] text-[var(--text-secondary)] leading-relaxed mb-6">
        Les états spirituels (aḥwāl) sont des dons divins qui surviennent sans effort. Ils ne sont ni recherchés ni refusés —
        ils sont accueillis avec gratitude et remis à Dieu avec humilité.
      </p>

      <QuoteBlock>
        <p>&laquo; Les états sont comme les vents — on ne choisit pas quand ils soufflent, mais on peut choisir comment dresser ses voiles. &raquo;</p>
        <footer className="mt-3 not-italic text-sm text-[var(--text-muted)]">— Abū Saʿīd Abū al-Khayr</footer>
      </QuoteBlock>

      {states.map((state) => (
        <div key={state.name} className="my-8 bg-gradient-to-b from-[rgba(28,33,40,0.8)] to-[rgba(22,27,34,0.9)] border border-[var(--border-subtle)] rounded-2xl overflow-hidden transition-all duration-300 hover:border-[var(--mystic-indigo)] hover:shadow-[0_8px_25px_rgba(77,28,107,0.2),inset_0_1px_0_rgba(201,162,39,0.06)] hover:-translate-y-0.5">
          <div className="bg-gradient-to-r from-[rgba(77,28,107,0.3)] to-[rgba(201,162,39,0.1)] px-6 py-4 flex items-center gap-3">
            <span className="text-2xl">{state.icon}</span>
            <div>
              <h4 className="font-[family-name:var(--font-amiri)] text-xl text-[var(--gold-light)]">{state.name}</h4>
              <p className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider">{state.title}</p>
            </div>
          </div>
          <div className="p-6 space-y-4">
            <p className="font-[family-name:var(--font-cormorant)] text-[16px] text-[var(--text-secondary)] leading-relaxed">{state.description}</p>

            <div>
              <h5 className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">Signes</h5>
              <ul className="space-y-2">
                {state.signs.map((sign, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                    <ChevronRight className="size-3.5 text-[var(--gold-primary)] flex-shrink-0 mt-1" />
                    <span className="font-[family-name:var(--font-cormorant)]">{sign}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Callout type="info">
              <p className="font-[family-name:var(--font-inter)] text-xs font-semibold uppercase tracking-wider mb-1">Conseil du Guide</p>
              <p className="font-[family-name:var(--font-cormorant)] text-[14px] opacity-90 leading-relaxed">{state.conseil}</p>
            </Callout>
          </div>
        </div>
      ))}

      <SubHeading title="Tableau Récapitulatif" />

      <StyledTable
        headers={['État', 'Nature', 'Durée typique', 'Action recommandée']}
        rows={[
          ['Jadhb', 'Attraction', 'Variable', 'S\'abandonner à la Volonté divine'],
          ['Wajd', 'Extase', 'Courte', 'Garder le silence, ne pas raconter'],
          ['Sukr', 'Ivresse', 'Variable', 'Consulter son guide spirituel'],
          ['Qabḍ', 'Contraction', 'Jours à semaines', 'Patience et dhikr accru'],
          ['Baṣṭ', 'Expansion', 'Variable', 'Approfondir la pratique'],
        ]}
      />

      <ExerciseBox title="Exercice : Reconnaissance des États">
        <div className="space-y-7 mt-4">
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-3">
              Quel(s) état(s) avez-vous déjà expérimenté ?
            </label>
            <div className="flex flex-wrap gap-3">
              {states.map((state) => (
                <button
                  key={state.name}
                  onClick={() => setSelectedState(state.name)}
                  className="px-5 py-2.5 rounded-full border-2 text-sm font-[family-name:var(--font-inter)] font-medium tracking-wide transition-all"
                  style={{
                    borderColor: selectedState === state.name ? 'var(--gold-primary)' : 'var(--border-subtle)',
                    backgroundColor: selectedState === state.name ? 'rgba(201,162,39,0.15)' : 'transparent',
                    color: selectedState === state.name ? 'var(--gold-light)' : 'var(--text-muted)',
                  }}
                >
                  {state.icon} {state.name}
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
              Description de votre expérience
            </label>
            <WritingArea placeholder="Décrivez l'état que vous avez vécu : quand, comment, quelles sensations, quelles conséquences..." rows={6} />
          </div>
        </div>
      </ExerciseBox>

      <OrnamentDivider />
    </PageSection>
  );
}

/* ──────────────────────────── SECTION 9: Part B.1 — Qiyam al-Layl ──────────────────────────── */

export function PartCA_QiyamAlLayl() {
  return (
    <PageSection id="qiyam-al-layl">
      <SectionHeading id="qiyam-al-layl" title="Partie B.1 — Qiyām al-Layl : Les Fondations" />

      <p className="font-[family-name:var(--font-cormorant)] text-[17px] text-[var(--text-secondary)] leading-relaxed mb-6">
        La prière nocturne est la pratique centrale du Niveau 3. C&apos;est dans les dernières heures de la nuit que
        les cieux s&apos;ouvrent, que les cœurs se purifient et que les âmes s&apos;élèvent vers leur Créateur.
      </p>

      <ArabicVerse
        arabic="وَمِنَ اللَّيْلِ فَتَهَجَّدْ بِهِ نَافِلَةً لَّكَ عَسَىٰ أَن يَبْعَثَكَ رَبُّكَ مَقَامًا مَّحْمُودًا"
        translation="« Et veille une partie de la nuit en prière surérogatoire pour toi. Il se peut que ton Seigneur te ressuscite en une position louable. » — Coran 17:79"
      />

      <SubHeading title="Pourquoi la Nuit ?" />

      <NumberedSteps
        steps={[
          'Le Prophète ﷺ a dit : « La meilleure prière après la prière obligatoire est la prière nocturne. » (Muslim)',
          'Dieu descend au ciel le plus bas dans le dernier tiers de la nuit : « Qui M\'invoque pour que Je lui réponde ? » (Bukhārī)',
          'Le silence de la nuit facilite la concentration et l\'intimité avec Dieu.',
          'Le corps est reposé et l\'esprit est libre des préoccupations quotidiennes.',
          'Les barrières entre le monde visible et invisible s\'amenuisent.',
          'C\'est la Sunnah de tous les prophètes — d\'Adam ﷺ à Muḥammad ﷺ.',
          'La nuit est le miroir où l\'âme contemple sa véritable nature.',
        ]}
      />

      <SubHeading title="Les Meilleures Heures" />

      <StyledTable
        headers={['Période', 'Heure (approx.)', 'Mérite', 'Recommandation']}
        rows={[
          ['Premier tiers', '21h - 0h', 'Bon', 'Pour les débutants'],
          ['Milieu de la nuit', '0h - 3h', 'Excellent', 'Niveau intermédiaire'],
          ['Dernier tiers', '3h - Fajr', 'Meilleur moment', 'Niveau avancé (Niveau 3)'],
          ['Avant Fajr', '1h avant l\'aube', 'Exceptionnel', 'Pratique des prophètes'],
        ]}
      />

      <SubHeading title="Préparations" />

      <div className="my-7 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-[rgba(28,33,40,0.6)] border border-[var(--border-subtle)] rounded-xl p-5">
          <h4 className="font-[family-name:var(--font-amiri)] text-lg text-[var(--gold-light)] mb-3 flex items-center gap-2">
            <Moon className="size-4" /> Avant le coucher
          </h4>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)] font-[family-name:var(--font-cormorant)]">
            <li className="flex items-start gap-2"><ChevronRight className="size-3.5 text-[var(--gold-primary)] flex-shrink-0 mt-1" />Ablutions (wuḍūʾ)</li>
            <li className="flex items-start gap-2"><ChevronRight className="size-3.5 text-[var(--gold-primary)] flex-shrink-0 mt-1" />Witr (prière du soir)</li>
            <li className="flex items-start gap-2"><ChevronRight className="size-3.5 text-[var(--gold-primary)] flex-shrink-0 mt-1" />Lecture des derniers versets de la sourate Al-Kahf</li>
            <li className="flex items-start gap-2"><ChevronRight className="size-3.5 text-[var(--gold-primary)] flex-shrink-0 mt-1" />Intention (niyya) de se lever pour prier</li>
            <li className="flex items-start gap-2"><ChevronRight className="size-3.5 text-[var(--gold-primary)] flex-shrink-0 mt-1" />Coucher sur le côté droit</li>
          </ul>
        </div>
        <div className="bg-[rgba(28,33,40,0.6)] border border-[var(--border-subtle)] rounded-xl p-5">
          <h4 className="font-[family-name:var(--font-amiri)] text-lg text-[var(--gold-light)] mb-3 flex items-center gap-2">
            <Sun className="size-4" /> Au réveil nocturne
          </h4>
          <ul className="space-y-2 text-sm text-[var(--text-secondary)] font-[family-name:var(--font-cormorant)]">
            <li className="flex items-start gap-2"><ChevronRight className="size-3.5 text-[var(--gold-primary)] flex-shrink-0 mt-1" />Remercier Dieu pour le réveil</li>
            <li className="flex items-start gap-2"><ChevronRight className="size-3.5 text-[var(--gold-primary)] flex-shrink-0 mt-1" />Miswak (brossage des dents)</li>
            <li className="flex items-start gap-2"><ChevronRight className="size-3.5 text-[var(--gold-primary)] flex-shrink-0 mt-1" />Ablutions fraîches</li>
            <li className="flex items-start gap-2"><ChevronRight className="size-3.5 text-[var(--gold-primary)] flex-shrink-0 mt-1" />Débuter par 2 rakʿāt légères</li>
            <li className="flex items-start gap-2"><ChevronRight className="size-3.5 text-[var(--gold-primary)] flex-shrink-0 mt-1" />Puis entrer dans la pratique complète</li>
          </ul>
        </div>
      </div>

      <ArabicVerse
        arabic="إِنَّ رَبَّكَ يَعْلَمُ أَنَّكَ تَقُومُ أَدْنَىٰ مِن ثُلُثَيِ اللَّيْلِ وَنِصْفَهُ وَثُلُثَهُ وَطَائِئَةٌ مِّنَ الَّذِينَ مَعَكَ"
        translation="« Ton Seigneur sait certes que tu veilles moins de deux tiers de la nuit, ou sa moitié, ou son tiers. » — Coran 73:20"
      />

      <Callout type="warning">
        <div className="flex items-start gap-3">
          <Shield className="size-4 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-[family-name:var(--font-inter)] font-semibold text-sm mb-1">Surah Al-Muzzammil</p>
            <p className="font-[family-name:var(--font-cormorant)] text-[14px] opacity-90 leading-relaxed">
              La sourate Al-Muzzammil (73) est le guide coranique du Qiyām al-Layl. Lisez-la en entier dans votre session nocturne
              — elle contient le mode d&apos;emploi révélé par Dieu Lui-même.
            </p>
          </div>
        </div>
      </Callout>

      {/* Breathing Exercise */}
      <SubHeading title="Exercice de Respiration 4-7-8" />

      <p className="font-[family-name:var(--font-cormorant)] text-[17px] text-[var(--text-secondary)] leading-relaxed mb-4">
        La respiration rythmique prépare le corps et l&apos;esprit pour la prière nocturne.
        Cette technique ancestrale — inspirer 4 secondes, retenir 7 secondes, expirer 8 secondes —
        calme le système nerveux et ouvre le cœur à la présence divine.
      </p>

      <BreathingExercise />

      <OrnamentDivider />
    </PageSection>
  );
}

/* ──────────────────────────── SECTION 10: Part B.2 — Séance Nocturne ──────────────────────────── */

export function PartCB_SeanceNocturne() {
  return (
    <PageSection id="seance-nocturne">
      <SectionHeading id="seance-nocturne" title="Partie B.2 — La Séance Nocturne Complète" />

      <p className="font-[family-name:var(--font-cormorant)] text-[17px] text-[var(--text-secondary)] leading-relaxed mb-6">
        La séance nocturne du Niveau 3 est une pratique structurée qui combine toutes les techniques apprises
        dans un programme de 60 minutes, guidé minute par minute.
      </p>

      <SubHeading title="Session Standard vs Avancée" />

      <StyledTable
        headers={['Élément', 'Session Standard', 'Session Avancée (Niveau 3)']}
        rows={[
          ['Durée totale', '30 minutes', '60 minutes'],
          ['Ouverture', 'Istighfār + Fatiha', 'Istighfār + Muzzammil + Fatiha'],
          ['Tilāwa', '1 juz\'', '1-2 juz\' avec tadabbur'],
          ['Dhikr', '100 fois', '500-1000 fois (cœur)'],
          ['Point Noir', 'Non inclus', '15 minutes'],
          ['Duʿāʾ', 'Général', 'Munājāt personnelle'],
          ['Fermerture', 'Witr', 'Witr + shukr profond'],
        ]}
      />

      <CollapsibleSection id="seance-nocturne-structure" title="Structure détaillée de la séance" previewLines={2}>
      <SubHeading title="Structure de la Séance (60 min)" />

      <div className="my-8 bg-gradient-to-b from-[rgba(28,33,40,0.8)] to-[rgba(22,27,34,0.9)] border border-[var(--border-glow)] rounded-[18px] p-6 md:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.3),var(--shadow-gold)]">
        <div className="space-y-5">
          {[
            { phase: 'Phase 1', name: 'L\'Ouverture', time: '0-5 min', desc: 'Istighfār (100x) — Sourate Al-Fatiha — 2 rak\'āt de salutation' },
            { phase: 'Phase 2', name: 'La Lecture', time: '5-20 min', desc: 'Tilāwa du Coran avec tadabbur — lentement, en méditant chaque verset' },
            { phase: 'Phase 3', name: 'Le Point Noir', time: '20-35 min', desc: 'Fana intensif — dissolution dans la contemplation silencieuse' },
            { phase: 'Phase 4', name: 'Le Dhikr du Cœur', time: '35-50 min', desc: 'Dhikr silencieux — les Noms Divins — munājāt personnelle' },
            { phase: 'Phase 5', name: 'La Clôture', time: '50-60 min', desc: 'Ṣalawāt sur le Prophète ﷺ — duʿāʾ du Witr — shukr' },
          ].map((item, i) => (
            <div key={i} className="flex gap-4 items-start">
              <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[var(--mystic-indigo)] to-[#6B3FA0] flex items-center justify-center text-[var(--gold-light)] font-[family-name:var(--font-inter)] text-xs font-bold">
                {i + 1}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-3 flex-wrap">
                  <h4 className="font-[family-name:var(--font-inter)] text-sm font-semibold text-[var(--gold-light)] uppercase tracking-wider">{item.phase}</h4>
                  <span className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)]">{item.time}</span>
                </div>
                <p className="font-[family-name:var(--font-amiri)] text-lg text-[var(--text-secondary)] mb-1">{item.name}</p>
                <p className="font-[family-name:var(--font-cormorant)] text-[15px] text-[var(--text-muted)]">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <SubHeading title="Variantes de Séance" />

      <StyledTable
        headers={['Type', 'Durée', 'Focus', 'Pour qui']}
        rows={[
          ['Séance Express', '20 min', 'Dhikr + Duʿāʾ', 'Jours chargés'],
          ['Séance Équilibrée', '40 min', 'Tilāwa + Dhikr', 'Pratique quotidienne'],
          ['Séance Complète', '60 min', 'Toutes les techniques', 'Niveau 3 (recommandée)'],
          ['Séance Intensive', '90 min', 'Point Noir prolongé + Noms Divins', 'Jours de congé / retraite'],
        ]}
      />
      </CollapsibleSection>

      <MeditationTimer
        id="timer-seance-nocturne"
        title="Séance Nocturne Complète"
        subtitle="60 minutes — Programme Niveau 3"
        initialMinutes={60}
      />

      <OrnamentDivider />
    </PageSection>
  );
}

/* ──────────────────────────── SECTION 11: Part B.3 — Programme 40 Jours ──────────────────────────── */

export function PartCC_Programme40Jours() {
  const [trackingData, setTrackingData] = useState<string[]>(Array(40).fill(''));

  const phases = [
    { icon: '🌅', name: 'Phase 1 : Implantation', desc: 'Jours 1-10. Établir le rythme nocturne. L\'objectif est de se lever chaque nuit, même pour 20 minutes. Pas d\'exigence de qualité — la constance est la clé.', color: 'from-[rgba(201,162,39,0.15)]' },
    { icon: '🌱', name: 'Phase 2 : Enracinement', desc: 'Jours 11-20. Augmenter progressivement à 40 minutes. Introduire le Point Noir. Le corps s\'habitue au rythme et le cœur commence à s\'ouvrir.', color: 'from-[rgba(77,28,107,0.2)]' },
    { icon: '🌳', name: 'Phase 3 : Croissance', desc: 'Jours 21-30. Session complète de 60 minutes. Tous les éléments sont en place. Les états spirituels peuvent commencer à se manifester.', color: 'from-[rgba(0,212,255,0.12)]' },
    { icon: '⭐', name: 'Phase 4 : Récolte', desc: 'Jours 31-40. La transformation devient visible. Le dhikr du cœur peut s\'activer. Évaluez votre progression et planifiez la suite.', color: 'from-[rgba(86,211,100,0.12)]' },
  ];

  return (
    <PageSection id="programme-40-jours">
      <SectionHeading id="programme-40-jours" title="Partie B.3 — Le Programme de 40 Jours" />

      <p className="font-[family-name:var(--font-cormorant)] text-[17px] text-[var(--text-secondary)] leading-relaxed mb-6">
        Le chiffre 40 est sacré dans la tradition spirituelle : 40 jours pour Moussa sur le mont Sinaï, 40 jours pour le Prophète ﷺ à la Grotte de Hirāʾ.
        Ce programme de 40 nuits est conçu pour transformer votre pratique spirituelle de manière profonde et durable.
      </p>

      <QuoteBlock>
        <p>&laquo; Prenez sur vous une pratique pendant 40 jours, et elle deviendra une habitude. Prenez-la pendant 40 jours de plus, et elle deviendra votre nature. &raquo;</p>
        <footer className="mt-3 not-italic text-sm text-[var(--text-muted)]">— Sagesse spirituelle</footer>
      </QuoteBlock>

      <SubHeading title="Les Quatre Phases" />

      <div className="phase-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[22px] my-8">
        {phases.map((phase, i) => (
          <div key={i} className="bg-[rgba(28,33,40,0.6)] border border-[var(--border-subtle)] rounded-2xl p-6 text-center transition-all duration-400 hover:-translate-y-1.5 hover:border-[var(--mystic-indigo)] hover:shadow-[0_12px_35px_rgba(77,28,107,0.25)]">
            <div className="text-3xl mb-3">{phase.icon}</div>
            <h4 className="font-[family-name:var(--font-amiri)] text-base text-[var(--gold-light)] mb-2">{phase.name}</h4>
            <p className="font-[family-name:var(--font-cormorant)] text-xs text-[var(--text-muted)] leading-relaxed">{phase.desc}</p>
          </div>
        ))}
      </div>

      <CollapsibleSection id="programme-40-jours-details" title="Détails du programme et suivi" previewLines={2}>
      <SubHeading title="Exemple : Semaine 3 (Phase 2)" />

      <StyledTable
        headers={['Jour', 'Programme', 'Focus', 'Durée']}
        rows={[
          ['15', 'Tilāwa + Dhikr du cœur', 'Incorporation du Point Noir (5 min)', '40 min'],
          ['16', 'Session équilibrée', 'Approfondir le tadabbur', '40 min'],
          ['17', 'Séance nocturne', 'Noms Divins : Miséricorde', '40 min'],
          ['18', 'Séance nocturne', 'Noms Divins : Puissance', '40 min'],
          ['19', 'Session intensive', 'Point Noir prolongé (15 min)', '50 min'],
          ['20', 'Évaluation + Jumuʿa', 'Journal + auto-évaluation', '30 min'],
          ['21 (début P3)', 'Session complète', 'Toutes les techniques — 60 min', '60 min'],
        ]}
      />

      <SubHeading title="Tableau de Suivi — 40 Jours" />

      <div className="my-7 overflow-x-auto rounded-[12px] border border-[var(--border-subtle)]">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-gradient-to-r from-[rgba(77,28,107,0.4)] to-[rgba(201,162,39,0.15)]">
              <th className="font-[family-name:var(--font-inter)] text-[11px] font-semibold text-[var(--gold-light)] uppercase tracking-wider px-3 py-2.5 text-left border-b border-[var(--border-glow)]">Jour</th>
              <th className="font-[family-name:var(--font-inter)] text-[11px] font-semibold text-[var(--gold-light)] uppercase tracking-wider px-3 py-2.5 text-left border-b border-[var(--border-glow)]">Observations</th>
              <th className="font-[family-name:var(--font-inter)] text-[11px] font-semibold text-[var(--gold-light)] uppercase tracking-wider px-3 py-2.5 text-left border-b border-[var(--border-glow)]">États</th>
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: 40 }, (_, i) => (
              <tr key={i} className="border-b border-[var(--border-subtle)] transition-colors hover:bg-[rgba(77,28,107,0.06)]">
                <td className="px-3 py-2 font-[family-name:var(--font-inter)] text-xs text-[var(--gold-primary)] font-semibold w-16">{i + 1}</td>
                <td className="px-3 py-2 w-1/2">
                  <input
                    type="text"
                    placeholder="Notes du jour..."
                    value={trackingData[i]}
                    onChange={(e) => setTrackingData(prev => prev.map((v, j) => j === i ? e.target.value : v))}
                    className="w-full bg-transparent border-b border-dashed border-[var(--border-subtle)] px-1 py-1 text-[var(--text-secondary)] font-[family-name:var(--font-cormorant)] text-xs outline-none focus:border-[var(--gold-primary)] transition-colors"
                  />
                </td>
                <td className="px-3 py-2 w-1/3">
                  <input
                    type="text"
                    placeholder="État(s)..."
                    value={trackingData[i + 40] || ''}
                    onChange={(e) => setTrackingData(prev => prev.length > i + 40 ? prev.map((v, j) => j === i + 40 ? e.target.value : v) : [...prev, ...Array(Math.max(0, i + 41 - prev.length)).fill('')].map((v, j) => j === i + 40 ? e.target.value : v))}
                    className="w-full bg-transparent border-b border-dashed border-[var(--border-subtle)] px-1 py-1 text-[var(--text-secondary)] font-[family-name:var(--font-cormorant)] text-xs outline-none focus:border-[var(--gold-primary)] transition-colors"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <ExerciseBox title="Exercice : Bilan du Programme">
        <div className="space-y-7 mt-4">
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
              Date de début du programme
            </label>
            <input
              type="date"
              className="w-full max-w-xs bg-[rgba(13,17,23,0.7)] border border-dashed border-[var(--gold-primary)] rounded-[10px] px-4 py-2.5 text-[var(--text-primary)] font-[family-name:var(--font-cormorant)] text-base outline-none transition-all focus:border-solid focus:shadow-[0_0_0_3px_rgba(201,162,39,0.15)]"
            />
          </div>
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
              Objectifs personnels pour ces 40 jours
            </label>
            <WritingArea placeholder="Que souhaitez-vous accomplir pendant ce programme ? Quelles habitudes voulez-vous installer ?" rows={4} />
          </div>
          <div>
            <label className="block font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
              Bilan final (à remplir au jour 40)
            </label>
            <WritingArea placeholder="Qu'avez-vous accompli ? Quels changements avez-vous observés en vous ?" rows={5} />
          </div>
        </div>
      </ExerciseBox>
      </CollapsibleSection>

      <OrnamentDivider />
    </PageSection>
  );
}

/* ──────────────────────────── SECTION 12: Annexes — Glossaire ──────────────────────────── */

export function Annexes() {
  const glossary = [
    { term: 'Fana', arabic: 'فناء', definition: 'Extinction, dissolution de l\'ego dans la contemplation de Dieu.' },
    { term: 'Baqa', arabic: 'بقاء', definition: 'Subsistance en Dieu après le Fana — la permanence dans l\'état spirituel.' },
    { term: 'Dhikr', arabic: 'ذكر', definition: 'Rappel de Dieu — invocation, mention répétée des Noms Divins.' },
    { term: 'Tadabbur', arabic: 'تدبّر', definition: 'Méditation, réflexion profonde sur les versets du Coran.' },
    { term: 'Murshid', arabic: 'مرشد', definition: 'Guide spirituel — enseignant qualifié qui accompagne le disciple.' },
    { term: 'Tazkiya', arabic: 'تزكية', definition: 'Purification de l\'âme — processus de nettoyage du cœur.' },
    { term: 'Muraqaba', arabic: 'مراقبة', definition: 'Méditation silencieuse — veiller sur son cœur en présence de Dieu.' },
    { term: 'Munājāt', arabic: 'مناجاة', definition: 'Conversation intime avec Dieu — prière personnelle du cœur.' },
    { term: 'Tawakkul', arabic: 'توكل', definition: 'Confiance en Dieu — remise totale entre les mains du Divin.' },
    { term: 'Ikhlāṣ', arabic: 'إخلاص', definition: 'Sincérité — agir uniquement pour la Face de Dieu.' },
    { term: 'Ṣabr', arabic: 'صبر', definition: 'Patience — endurance face aux épreuves spirituelles et matérielles.' },
    { term: 'Shukr', arabic: 'شكر', definition: 'Gratitude — remercier Dieu pour Ses bienfaits visibles et invisibles.' },
    { term: 'Jadhb', arabic: 'جذب', definition: 'Attraction divine — état où le serviteur est tiré vers Dieu.' },
    { term: 'Wajd', arabic: 'وجد', definition: 'Extase — état de joie spirituelle intense dans la proximité divine.' },
    { term: 'Qiyām al-Layl', arabic: 'قيام الليل', definition: 'Prière nocturne — se lever la nuit pour prier et méditer.' },
    { term: 'Tahajjud', arabic: 'تهجّد', definition: 'Prière surérogatoire nocturne — synonyme de Qiyām al-Layl.' },
    { term: 'Ṣalawāt', arabic: 'صلوات', definition: 'Bénédictions et prières sur le Prophète ﷺ.' },
    { term: 'Istighfār', arabic: 'استغفار', definition: 'Demande de pardon à Dieu — « Astaghfirullāh ».' },
  ];

  return (
    <PageSection id="annexes">
      <SectionHeading id="annexes" title="Annexes — Glossaire des Termes Techniques" />

      <p className="font-[family-name:var(--font-cormorant)] text-[17px] text-[var(--text-secondary)] leading-relaxed mb-8">
        Ce glossaire rassemble les termes arabes techniques utilisés tout au long de ce guide, avec leur traduction et leur définition contextuelle.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-6">
        {glossary.map((item, i) => (
          <div key={i} className="bg-gradient-to-b from-[rgba(28,33,40,0.7)] to-[rgba(22,27,34,0.8)] border border-[var(--border-subtle)] rounded-xl p-5 transition-all duration-300 hover:border-[var(--gold-primary)] hover:shadow-[0_4px_15px_rgba(201,162,39,0.1),inset_0_1px_0_rgba(201,162,39,0.06)] hover:-translate-y-0.5">
            <div className="flex items-center gap-3 mb-2">
              <span className="font-[family-name:var(--font-naskh)] text-[20px] text-[var(--gold-light)]">{item.arabic}</span>
              <span className="font-[family-name:var(--font-inter)] text-sm font-semibold text-[var(--text-primary)]">{item.term}</span>
            </div>
            <p className="font-[family-name:var(--font-cormorant)] text-sm text-[var(--text-muted)] leading-relaxed">{item.definition}</p>
          </div>
        ))}
      </div>

      <OrnamentDivider />
    </PageSection>
  );
}

/* ──────────────────────────── SECTION 13: Back Cover ──────────────────────────── */

export function BackCover() {
  return (
    <PageSection
      id="quatrieme-de-couverture"
      noPadding
      className="islamic-pattern-bg min-h-[70vh] flex items-center justify-center text-center"
      style={{
        background: 'radial-gradient(ellipse at 50% 50%, rgba(77,28,107,0.2) 0%, transparent 60%), radial-gradient(ellipse at 30% 70%, rgba(201,162,39,0.06) 0%, transparent 50%)',
      }}
    >
      <div className="max-w-xl mx-auto px-6">
        <div className="text-5xl mb-8 opacity-40">✦</div>

        <ArabicVerse
          arabic="رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي"
          translation="« Seigneur, ouvre-moi ma poitrine, et facilite ma mission. » — Coran 20:25-26"
        />

        <ArabicVerse
          arabic="اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ"
          translation="« Ô Allah, Tu es la Paix et de Toi vient la Paix. Béni sois-Tu, Ô Détenteur de la Majesté et de la Noblesse. »"
        />

        <div className="mt-12 pt-8 border-t border-[var(--border-subtle)]">
          <p className="font-[family-name:var(--font-amiri)] text-2xl text-[var(--gold-primary)] mb-2">
            L&apos;Alchimie du Miroir
          </p>
          <p className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] tracking-[3px] uppercase mb-6">
            Niveau Trois : Maîtrise
          </p>
          <p className="font-[family-name:var(--font-cormorant)] text-[15px] text-[var(--text-muted)] italic">
            Que Dieu illumine vos cœurs et facilite votre chemin.
          </p>
          <p className="font-[family-name:var(--font-inter)] text-[11px] text-[var(--text-muted)] tracking-widest uppercase mt-8">
            Fin du Guide — Niveau 3
          </p>
        </div>
      </div>
    </PageSection>
  );
}
