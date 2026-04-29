'use client';

import { useState, useEffect, useCallback, useSyncExternalStore, useRef } from 'react';
import {
  BookOpen, Moon, AlertTriangle, List, Home as HomeIcon, ChevronLeft, ChevronRight,
  Sparkles, Heart, Waves, Star, Clock, Sun, Bookmark, BookmarkCheck, Timer, Hash,
  Search, BarChart3, Minus, ALargeSmall, Download, StickyNote, HelpCircle, Pencil,
  Database, Check, Eye, EyeOff, X, Flag, FlagOff,
} from 'lucide-react';
import {
  Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle,
} from '@/components/ui/sheet';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import {
  CoverPage, WarningPage, TableOfContents, Introduction,
  PartEA_PointNoir, PartEB_NomsDivins, PartEC_DhikrCoeur,
  PartED_EtatsSpirituels, PartCA_QiyamAlLayl, PartCB_SeanceNocturne,
  PartCC_Programme40Jours, Annexes, BackCover,
} from '@/components/book/BookSections';
import { useReadingProgress } from '@/hooks/useReadingProgress';
import { useBookmarks } from '@/hooks/useBookmarks';
import { useTheme } from '@/hooks/useTheme';
import { usePracticeStats } from '@/hooks/usePracticeStats';
import { useFontSize } from '@/hooks/useFontSize';
import { useNotes } from '@/hooks/useNotes';
import { useSectionCompletion } from '@/hooks/useSectionCompletion';
import SearchDialog from '@/components/book/SearchDialog';
import StatsDashboard from '@/components/book/StatsDashboard';
import DailyInspiration from '@/components/book/DailyInspiration';
import JournalExport from '@/components/book/JournalExport';
import KeyboardShortcutsDialog from '@/components/book/KeyboardShortcutsDialog';
import SessionTimer, { useSessionTimer } from '@/components/book/SessionTimer';
import DataBackup from '@/components/book/DataBackup';
import ProgressMessage from '@/components/book/ProgressMessage';
import QuickPracticeLaunch from '@/components/book/QuickPracticeLaunch';
import AmbientSoundToggle from '@/components/book/AmbientSoundToggle';
import ThemePresets, { useThemePresets } from '@/components/book/ThemePresets';
import { useFocusMode } from '@/hooks/useFocusMode';
import { useReadingTime } from '@/hooks/useReadingTime';
import { usePlaceMarkers } from '@/hooks/usePlaceMarkers';

/* ─── Navigation sections config ─── */
const navSections = [
  { id: 'cover', label: 'Couverture', icon: BookOpen },
  { id: 'avertissement', label: 'Avertissement', icon: AlertTriangle },
  { id: 'sommaire', label: 'Sommaire', icon: List },
  { id: 'introduction', label: 'Introduction', icon: HomeIcon },
  { id: 'point-noir', label: 'A.1 Point Noir', icon: Moon },
  { id: 'noms-divins', label: 'A.2 Noms Divins', icon: Sparkles },
  { id: 'dhikr-coeur', label: 'A.3 Dhikr Cœur', icon: Heart },
  { id: 'etats-spirituels', label: 'A.4 États Spirituels', icon: Waves },
  { id: 'qiyam-al-layl', label: 'B.1 Qiyām al-Layl', icon: Moon },
  { id: 'seance-nocturne', label: 'B.2 Séance Nocturne', icon: Clock },
  { id: 'programme-40-jours', label: 'B.3 Programme 40 Jours', icon: Star },
  { id: 'annexes', label: 'Annexes', icon: BookOpen },
  { id: 'quatrieme-de-couverture', label: 'Fin', icon: Star },
] as const;

/* ─── Progress Ring Component ─── */
function ProgressRing({ percentage, size = 36 }: { percentage: number; size?: number }) {
  const strokeWidth = 3;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - percentage / 100);
  const svgRef = useRef<SVGSVGElement>(null);
  const prevPctRef = useRef(percentage);
  const isMilestone = [25, 50, 75, 100].includes(percentage);

  useEffect(() => {
    if (prevPctRef.current !== percentage) {
      const el = svgRef.current;
      if (el) {
        // Trigger pulse animation via DOM class manipulation (avoids setState in effect)
        el.classList.remove('progress-ring-pulse', 'progress-ring-glow');
        void el.offsetWidth; // force reflow
        el.classList.add('progress-ring-pulse');
        if (isMilestone) {
          el.classList.add('progress-ring-glow');
        }
        setTimeout(() => {
          el.classList.remove('progress-ring-pulse');
          if (isMilestone) el.classList.remove('progress-ring-glow');
        }, isMilestone ? 3000 : 500);
      }
      prevPctRef.current = percentage;
    }
  }, [percentage, isMilestone]);

  return (
    <svg ref={svgRef} width={size} height={size} className="flex-shrink-0">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke="var(--border-subtle)"
        strokeWidth={strokeWidth}
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={radius}
        fill="none"
        stroke={isMilestone ? 'var(--gold-light)' : 'var(--gold-primary)'}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeDasharray={circumference}
        strokeDashoffset={offset}
        style={{ transition: 'stroke-dashoffset 0.5s ease-out' }}
        transform={`rotate(-90 ${size / 2} ${size / 2})`}
      />
      <text
        x={size / 2}
        y={size / 2}
        textAnchor="middle"
        dominantBaseline="central"
        fill={isMilestone ? 'var(--gold-light)' : 'var(--gold-primary)'}
        fontSize={9}
        fontFamily="Inter, sans-serif"
        fontWeight="600"
      >
        {percentage}%
      </text>
    </svg>
  );
}

/* ─── NavLinks component ─── */
/* ─── Ripple handler ─── */
function createRipple(e: React.MouseEvent<HTMLButtonElement>) {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;
  const size = Math.max(rect.width, rect.height);
  const ripple = document.createElement('span');
  ripple.className = 'nav-ripple';
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${x - size / 2}px`;
  ripple.style.top = `${y - size / 2}px`;
  btn.appendChild(ripple);
  setTimeout(() => ripple.remove(), 600);
}

function NavLinks({
  activeSection,
  onNavigate,
  onNav,
  visitedSections,
  bookmarks,
  isBookmarked,
  onToggleBookmark,
  sidebarOpen,
  hasNote,
  isSectionCompleted,
  readingTimes,
  getMarkersForSection,
  getMarkerColor,
  onToggleMarker,
}: {
  activeSection: string;
  onNavigate: (id: string) => void;
  onNav?: () => void;
  visitedSections: string[];
  bookmarks: string[];
  isBookmarked: (id: string) => boolean;
  onToggleBookmark: (id: string) => void;
  sidebarOpen: boolean;
  hasNote: (id: string) => boolean;
  isSectionCompleted: (id: string) => boolean;
  readingTimes: Record<string, number>;
  getMarkersForSection: (sectionId: string) => { color: 'gold' | 'cyan' | 'indigo'; label: string }[];
  getMarkerColor: (color: 'gold' | 'cyan' | 'indigo') => string;
  onToggleMarker: (sectionId: string) => void;
}) {
  const bookmarkedSections = navSections.filter(s => bookmarks.includes(s.id));
  const nonBookmarkedSections = navSections.filter(s => !bookmarks.includes(s.id));

  // Section index lookup for number badges
  const sectionIndex = (id: string) => {
    const idx = navSections.findIndex(s => s.id === id);
    return idx >= 0 ? String(idx + 1).padStart(2, '0') : '';
  };

  return (
    <nav className="flex flex-col gap-1" aria-label="Navigation du livre">
      {/* Bookmarked sections */}
      {bookmarkedSections.length > 0 && (
        <>
          <p className={`px-4 py-1.5 font-[family-name:var(--font-inter)] text-[9px] text-[var(--text-muted)] tracking-[2px] uppercase ${!sidebarOpen ? 'text-center text-[7px]' : ''}`}>
            Favoris
          </p>
          {bookmarkedSections.map((section) => {
            const Icon = section.icon;
            const isActive = activeSection === section.id;
            const visited = visitedSections.includes(section.id);
            return (
              <div key={section.id} className="flex items-center group">
                <button
                  onClick={(e) => {
                    createRipple(e);
                    onNavigate(section.id);
                    onNav?.();
                  }}
                  className={`nav-ripple-container flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition-all duration-200 w-full ${
                    isActive
                      ? 'nav-item-active text-[var(--gold-light)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[rgba(255,255,255,0.03)]'
                  }`}
                >
                  {sidebarOpen && <span className="nav-section-number">{sectionIndex(section.id)}</span>}
                  <Icon className={`size-4 flex-shrink-0 transition-colors ${isActive ? 'text-[var(--gold-primary)]' : 'text-[var(--text-muted)] group-hover:text-[var(--gold-dark)]'}`} />
                  <span className={`font-[family-name:var(--font-inter)] text-[12px] font-medium tracking-wide truncate ${!sidebarOpen ? 'hidden' : ''}`}>
                    {section.label}
                  </span>
                  {sidebarOpen && readingTimes[section.id] && (
                    <span className="font-[family-name:var(--font-inter)] text-[9px] text-[var(--text-muted)] ml-auto mr-1 flex-shrink-0">
                      {readingTimes[section.id]} min
                    </span>
                  )}
                  {visited && !sidebarOpen && (
                    <span className="mx-auto w-1.5 h-1.5 rounded-full bg-[var(--success-sage)] flex-shrink-0" />
                  )}
                </button>
                {sidebarOpen && (
                  <div className="flex items-center gap-1 pr-2">
                    {visited && !isBookmarked(section.id) && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--success-sage)] flex-shrink-0" title="Visité" />
                    )}
                    {isSectionCompleted(section.id) && (
                      <Check className="size-3 text-[var(--success-sage)] flex-shrink-0" title="Complété" />
                    )}
                    {hasNote(section.id) && (
                      <span className="w-1.5 h-1.5 rounded-full bg-[var(--divine-cyan)] flex-shrink-0" title="Note" />
                    )}
                    {getMarkersForSection(section.id).map((m) => (
                      <span
                        key={m.color}
                        className="w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: getMarkerColor(m.color), boxShadow: `0 0 4px ${getMarkerColor(m.color)}` }}
                        title={`Marqueur ${m.color}`}
                      />
                    ))}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleMarker(section.id);
                      }}
                      className="p-1 rounded transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.1)] opacity-0 group-hover:opacity-100"
                      aria-label="Placer un marqueur"
                      title="Marqueur de section"
                    >
                      {getMarkersForSection(section.id).length > 0
                        ? <Flag className="size-3.5" style={{ color: getMarkerColor(getMarkersForSection(section.id)[0].color) }} />
                        : <FlagOff className="size-3.5" />}
                    </button>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleBookmark(section.id);
                      }}
                      className="p-1 rounded transition-colors text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.1)] opacity-0 group-hover:opacity-100"
                      aria-label={isBookmarked(section.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                    >
                      {isBookmarked(section.id)
                        ? <BookmarkCheck className="size-3.5" />
                        : <Bookmark className="size-3.5" />}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
          <div className="my-1 mx-4 border-t border-[var(--border-subtle)]" />
        </>
      )}

      {/* All sections */}
      <p className={`px-4 py-1.5 font-[family-name:var(--font-inter)] text-[9px] text-[var(--text-muted)] tracking-[2px] uppercase ${!sidebarOpen ? 'text-center text-[7px]' : ''}`}>
        Chapitres
      </p>
      {nonBookmarkedSections.map((section) => {
        const Icon = section.icon;
        const isActive = activeSection === section.id;
        const visited = visitedSections.includes(section.id);
        return (
          <div key={section.id} className="flex items-center group">
            <button
              onClick={(e) => {
                createRipple(e);
                onNavigate(section.id);
                onNav?.();
              }}
              className={`nav-ripple-container flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition-all duration-200 w-full ${
                isActive
                  ? 'nav-item-active text-[var(--gold-light)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[rgba(255,255,255,0.03)]'
              }`}
            >
              {sidebarOpen && <span className="nav-section-number">{sectionIndex(section.id)}</span>}
              <Icon className={`size-4 flex-shrink-0 transition-colors ${isActive ? 'text-[var(--gold-primary)]' : 'text-[var(--text-muted)] group-hover:text-[var(--gold-dark)]'}`} />
              <span className={`font-[family-name:var(--font-inter)] text-[12px] font-medium tracking-wide truncate ${!sidebarOpen ? 'hidden' : ''}`}>
                {section.label}
              </span>
              {sidebarOpen && readingTimes[section.id] && (
                <span className="font-[family-name:var(--font-inter)] text-[9px] text-[var(--text-muted)] ml-auto mr-1 flex-shrink-0">
                  {readingTimes[section.id]} min
                </span>
              )}
              {visited && !sidebarOpen && (
                <span className="mx-auto w-1.5 h-1.5 rounded-full bg-[var(--success-sage)] flex-shrink-0" />
              )}
            </button>
            {sidebarOpen && (
              <div className="flex items-center gap-1 pr-2">
                {visited && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--success-sage)] flex-shrink-0" title="Visité" />
                )}
                {isSectionCompleted(section.id) && (
                  <Check className="size-3 text-[var(--success-sage)] flex-shrink-0" title="Complété" />
                )}
                {hasNote(section.id) && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--divine-cyan)] flex-shrink-0" title="Note" />
                )}
                {getMarkersForSection(section.id).map((m) => (
                  <span
                    key={m.color}
                    className="w-2 h-2 rounded-full flex-shrink-0"
                    style={{ backgroundColor: getMarkerColor(m.color), boxShadow: `0 0 4px ${getMarkerColor(m.color)}` }}
                    title={`Marqueur ${m.color}`}
                  />
                ))}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleMarker(section.id);
                  }}
                  className="p-1 rounded transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.1)] opacity-0 group-hover:opacity-100"
                  aria-label="Placer un marqueur"
                  title="Marqueur de section"
                >
                  {getMarkersForSection(section.id).length > 0
                    ? <Flag className="size-3.5" style={{ color: getMarkerColor(getMarkersForSection(section.id)[0].color) }} />
                    : <FlagOff className="size-3.5" />}
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onToggleBookmark(section.id);
                  }}
                  className="p-1 rounded transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.1)] opacity-0 group-hover:opacity-100"
                  aria-label={isBookmarked(section.id) ? 'Retirer des favoris' : 'Ajouter aux favoris'}
                >
                  <Bookmark className="size-3.5" />
                </button>
              </div>
            )}
          </div>
        );
      })}
    </nav>
  );
}

/* ─── Continue Reading Banner ─── */
function ContinueBanner({ onContinue, onDismiss }: { onContinue: () => void; onDismiss: () => void }) {
  return (
    <div
      className="no-print fixed top-0 left-0 right-0 z-50 flex items-center justify-center py-3 px-4"
      style={{
        background: 'linear-gradient(135deg, rgba(201,162,39,0.15) 0%, rgba(77,28,107,0.12) 100%)',
        backdropFilter: 'blur(12px)',
        borderBottom: '1px solid var(--border-glow)',
        animation: 'slideDown 0.4s ease-out',
      }}
    >
      <p className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-secondary)] mr-4">
        Reprendre votre lecture
      </p>
      <button
        onClick={onContinue}
        className="px-4 py-1.5 rounded-full bg-gradient-to-r from-[var(--gold-primary)] to-[var(--gold-light)] text-[var(--bg-primary)] font-[family-name:var(--font-inter)] text-[11px] font-semibold tracking-wider uppercase transition-all hover:scale-105 active:scale-95 mr-2"
      >
        Continuer
      </button>
      <button
        onClick={onDismiss}
        className="p-1.5 rounded-full text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors"
        aria-label="Fermer"
      >
        <ChevronLeft className="size-4 rotate-90" />
      </button>
    </div>
  );
}

/* ─── Theme Toggle ─── */
function ThemeToggle({ isDark, toggle }: { isDark: boolean; toggle: () => void }) {
  return (
    <button
      onClick={toggle}
      className="p-2 rounded-lg transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
      aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
      title={isDark ? 'Mode clair' : 'Mode sombre'}
    >
      {isDark ? <Sun className="size-4" /> : <Moon className="size-4" />}
    </button>
  );
}

/* ─── Main Page ─── */
export default function Home() {
  const [activeSection, setActiveSection] = useState('cover');
  const [searchOpen, setSearchOpen] = useState(false);
  const [statsOpen, setStatsOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);
  const [noteDialogOpen, setNoteDialogOpen] = useState(false);
  const [noteSectionId, setNoteSectionId] = useState('');
  const [noteText, setNoteText] = useState('');
  const [backupOpen, setBackupOpen] = useState(false);
  const { focusMode, toggleFocusMode, exitFocusMode } = useFocusMode();
  const { readingTimes, totalReadingTime, refreshReadingTimes } = useReadingTime();
  const isDesktop = useSyncExternalStore(
    (cb) => { window.addEventListener('resize', cb); return () => window.removeEventListener('resize', cb); },
    () => window.innerWidth >= 1024,
    () => false
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  // Custom hooks
  const { progress, showContinue, sectionProgress, markSectionVisited, restoreScrollPosition, dismissContinue } = useReadingProgress(navSections);
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();
  const { theme, toggleTheme, isDark } = useTheme();
  const {
    streaks, totalDaysPracticed, addSectionVisit,
    addMeditationMinutes, addDhikrCount, resetStats,
    stats: practiceStatsData,
  } = usePracticeStats();
  const { fontSize, increaseFontSize, decreaseFontSize } = useFontSize();
  const { notes, setNote, getNote, hasNote } = useNotes();
  const { completedSections, completionCount, markSectionCompleted, isSectionCompleted } = useSectionCompletion();
  const sessionTimer = useSessionTimer();
  const { markers: placeMarkers, getMarkersForSection, hasMarkerForSection, canPlaceMarker, placeMarker, removeMarker, getMarkerColor, getAvailableColors } = usePlaceMarkers();
  const { presetKey, currentPreset, allPresets, setThemePreset } = useThemePresets();
  const [themePresetsOpen, setThemePresetsOpen] = useState(false);
  const [markerDialogOpen, setMarkerDialogOpen] = useState(false);
  const [markerSectionId, setMarkerSectionId] = useState('');

  // Defensive: ensure arrays are never undefined during SSR/prerender
  const visitedSections = progress?.visitedSections ?? [];
  const safeBookmarks = bookmarks ?? [];

  // Combined progress: average of visited and completion percentages
  const completionPct = navSections.length > 0
    ? Math.round((completionCount / navSections.length) * 100)
    : 0;
  const combinedProgress = Math.round((sectionProgress + completionPct) / 2);

  // Session end callback — save elapsed time to practice stats
  const handleSessionEnd = useCallback((seconds: number) => {
    const minutes = Math.round(seconds / 60);
    if (minutes > 0) {
      addMeditationMinutes(minutes);
    }
  }, [addMeditationMinutes]);
  sessionTimer.setOnSessionEnd(handleSessionEnd);

  /* ─── IntersectionObserver for section reveal animation ─── */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    );

    const revealElements = document.querySelectorAll('.section-reveal');
    revealElements.forEach((el) => observer.observe(el));
    // Compute reading times once after sections are rendered
    refreshReadingTimes();
    return () => observer.disconnect();
  }, []);

  /* ─── Track scroll position & active section ─── */
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      setShowBackToTop(window.scrollY > 600);

      // Determine active section
      const sectionElements = navSections
        .map(s => ({ id: s.id, el: document.getElementById(s.id) }))
        .filter(s => s.el);

      let current = 'cover';
      for (const section of sectionElements) {
        const rect = section.el!.getBoundingClientRect();
        if (rect.top <= 150) {
          current = section.id;
        }
      }
      setActiveSection(current);
      markSectionVisited(current);
      addSectionVisit(current);

      // Detect section completion (scrolled past bottom boundary)
      for (const section of sectionElements) {
        const rect = section.el!.getBoundingClientRect();
        // Section bottom is above viewport middle
        if (rect.bottom < window.innerHeight / 2) {
          markSectionCompleted(section.id);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [markSectionVisited, markSectionCompleted, addSectionVisit]);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 20;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setMobileNavOpen(false);
    }
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  /* ─── Note dialog helpers ─── */
  const openNoteDialog = useCallback((sectionId: string) => {
    setNoteSectionId(sectionId);
    setNoteText(getNote(sectionId));
    setNoteDialogOpen(true);
  }, [getNote]);

  const saveNote = useCallback(() => {
    setNote(noteSectionId, noteText);
    setNoteDialogOpen(false);
  }, [noteSectionId, noteText, setNote]);

  /* ─── Marker dialog helper ─── */
  const openMarkerDialog = useCallback((sectionId: string) => {
    setMarkerSectionId(sectionId);
    setMarkerDialogOpen(true);
  }, []);

  /* ─── Keyboard shortcuts ─── */
  const closeAllDialogs = useCallback(() => {
    setSearchOpen(false);
    setStatsOpen(false);
    setExportOpen(false);
    setShortcutsOpen(false);
    setNoteDialogOpen(false);
    setBackupOpen(false);
    setThemePresetsOpen(false);
    setMarkerDialogOpen(false);
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't handle shortcuts when typing in textareas/inputs
      const tag = (e.target as HTMLElement).tagName;
      const isTyping = tag === 'TEXTAREA' || tag === 'INPUT' || tag === 'SELECT';

      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setSearchOpen(true);
        return;
      }

      // Escape closes any open dialog
      if (e.key === 'Escape') {
        if (searchOpen || statsOpen || exportOpen || shortcutsOpen || noteDialogOpen || backupOpen || themePresetsOpen || markerDialogOpen) {
          closeAllDialogs();
          e.preventDefault();
          return;
        }
      }

      // Don't process other shortcuts when typing or in a dialog
      if (isTyping) return;
      if (searchOpen || statsOpen || exportOpen || shortcutsOpen || noteDialogOpen || backupOpen || themePresetsOpen || markerDialogOpen) return;

      // ? key opens shortcuts dialog
      if (e.key === '?') {
        e.preventDefault();
        setShortcutsOpen(true);
        return;
      }

      // F key toggles focus mode
      if (e.key === 'f' || e.key === 'F') {
        e.preventDefault();
        toggleFocusMode();
        return;
      }

      // Arrow navigation between sections
      const currentIdx = navSections.findIndex(s => s.id === activeSection);
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight') {
        e.preventDefault();
        if (currentIdx < navSections.length - 1) {
          scrollToSection(navSections[currentIdx + 1].id);
        }
        return;
      }
      if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault();
        if (currentIdx > 0) {
          scrollToSection(navSections[currentIdx - 1].id);
        }
        return;
      }

      // Number keys 1-9 jump to sections
      const num = parseInt(e.key, 10);
      if (num >= 1 && num <= 9 && num <= navSections.length) {
        e.preventDefault();
        scrollToSection(navSections[num - 1].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [searchOpen, statsOpen, exportOpen, shortcutsOpen, noteDialogOpen, backupOpen, themePresetsOpen, markerDialogOpen, activeSection, scrollToSection, closeAllDialogs]);

  return (
    <div className={`min-h-screen flex flex-col${focusMode ? ' focus-active' : ''}`}>
      {/* ─── Continue Reading Banner ─── */}
      {showContinue && (
        <ContinueBanner onContinue={restoreScrollPosition} onDismiss={dismissContinue} />
      )}

      {/* ─── Desktop Sidebar ─── */}
      <aside
        className={`no-print${focusMode ? ' hidden' : ' hidden lg:flex'} flex-col fixed left-0 top-0 bottom-0 z-40 transition-all duration-300`}
        style={{
          width: sidebarOpen ? 256 : 60,
          background: 'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
          borderRight: '1px solid var(--border-subtle)',
        }}
      >
        {/* Sidebar Header */}
        <div className="flex items-center gap-3 px-4 py-5 border-b border-[var(--border-subtle)] min-h-[72px]">
          {sidebarOpen && (
            <span className="text-lg mb-1" style={{ filter: 'drop-shadow(0 0 8px rgba(201,162,39,0.4))' }}>🌙</span>
          )}
          {sidebarOpen && (
            <div className="overflow-hidden">
              <p className="font-[family-name:var(--font-amiri)] text-sm text-[var(--gold-primary)] truncate leading-tight">
                Alchimie du Miroir
              </p>
              <p className="font-[family-name:var(--font-inter)] text-[9px] text-[var(--text-muted)] tracking-[2px] uppercase">
                Niveau 3
              </p>
            </div>
          )}
          <div className="ml-auto flex items-center gap-1">
            {sidebarOpen && (
              <button
                onClick={() => setSearchOpen(true)}
                className="p-1.5 rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
                aria-label="Rechercher"
                title="Rechercher (Ctrl+K)"
              >
                <Search className="size-4" />
              </button>
            )}
            {!sidebarOpen && (
              <button
                onClick={() => setSearchOpen(true)}
                className="p-1.5 rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
                aria-label="Rechercher"
              >
                <Search className="size-4" />
              </button>
            )}
            <ThemeToggle isDark={isDark} toggle={toggleTheme} />
            <ThemePresets
              presetKey={presetKey}
              currentPreset={currentPreset}
              allPresets={allPresets}
              setThemePreset={setThemePreset}
              isOpen={themePresetsOpen}
              onOpenChange={setThemePresetsOpen}
            />
            {sidebarOpen && (
              <button
                onClick={() => setShortcutsOpen(true)}
                className="p-1.5 rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
                aria-label="Raccourcis clavier"
                title="Raccourcis clavier (?)"
              >
                <HelpCircle className="size-4" />
              </button>
            )}
            <button
              onClick={toggleFocusMode}
              className={`p-1.5 rounded-md transition-colors ${focusMode ? 'text-[var(--gold-primary)]' : 'text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]'}`}
              aria-label={focusMode ? 'Quitter le mode focus' : 'Mode focus'}
              title={focusMode ? 'Quitter le mode focus (F)' : 'Mode focus (F)'}
            >
              {focusMode ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-1.5 rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
              aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
            >
              {sidebarOpen ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
            </button>
          </div>
        </div>

        {/* Nav Links */}
        <div className="flex-1 overflow-y-auto py-3 px-2 sidebar-scroll-wrapper">
          <NavLinks
            activeSection={activeSection}
            onNavigate={scrollToSection}
            visitedSections={visitedSections}
            bookmarks={safeBookmarks}
            isBookmarked={isBookmarked}
            onToggleBookmark={toggleBookmark}
            sidebarOpen={sidebarOpen}
            hasNote={hasNote}
            isSectionCompleted={isSectionCompleted}
            readingTimes={readingTimes}
            getMarkersForSection={getMarkersForSection}
            getMarkerColor={getMarkerColor}
            onToggleMarker={openMarkerDialog}
          />
        </div>

        {/* Sidebar Footer */}
        {sidebarOpen && (
          <div className="px-4 py-3 border-t border-[var(--border-subtle)]">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => setStatsOpen(true)}
                  className="p-1.5 rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
                  aria-label="Statistiques de pratique"
                  title="Statistiques"
                >
                  <BarChart3 className="size-3.5" />
                </button>
                <button
                  onClick={() => setExportOpen(true)}
                  className="p-1.5 rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
                  aria-label="Exporter le journal"
                  title="Exporter le journal"
                >
                  <Download className="size-3.5" />
                </button>
                <button
                  onClick={() => setBackupOpen(true)}
                  className="p-1.5 rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
                  aria-label="Sauvegarde et restauration"
                  title="Sauvegarde"
                >
                  <Database className="size-3.5" />
                </button>
              </div>
              <div className="flex flex-col items-end gap-0.5">
                <ProgressRing percentage={combinedProgress} size={32} />
                <span className="font-[family-name:var(--font-inter)] text-[8px] text-[var(--text-muted)] tracking-wider">
                  {completionCount}/{navSections.length} complétés
                </span>
              </div>
            </div>
            {/* Font size controls */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1">
                <button
                  onClick={decreaseFontSize}
                  className="p-1 rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
                  aria-label="Réduire la taille du texte"
                >
                  <Minus className="size-3" />
                </button>
                <span className="font-[family-name:var(--font-inter)] text-[9px] text-[var(--text-muted)] min-w-[60px] text-center uppercase tracking-wider">
                  {fontSize.label}
                </span>
                <button
                  onClick={increaseFontSize}
                  className="p-1 rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
                  aria-label="Augmenter la taille du texte"
                >
                  <ALargeSmall className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        )}
        {!sidebarOpen && (
          <div className="px-2 py-3 border-t border-[var(--border-subtle)] flex justify-center">
            <ProgressRing percentage={combinedProgress} size={28} />
          </div>
        )}
      </aside>

      {/* ─── Main Content Area ─── */}
      <main
        className="flex-1 transition-all duration-300"
        style={{
          marginLeft: (isDesktop && !focusMode) ? (sidebarOpen ? 256 : 60) : 0,
        }}
      >
        {/* ─── Mobile Header ─── */}
        <header className={`no-print lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)] transition-all duration-300${focusMode ? ' hidden' : ''}`}
          style={{
            background: isScrolled ? 'rgba(13,17,23,0.92)' : 'transparent',
            backdropFilter: isScrolled ? 'blur(12px)' : 'none',
          }}
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">🌙</span>
            <div>
              <p className="font-[family-name:var(--font-amiri)] text-sm text-[var(--gold-primary)] leading-tight">
                Alchimie du Miroir
              </p>
              <p className="font-[family-name:var(--font-inter)] text-[9px] text-[var(--text-muted)] tracking-[1.5px] uppercase">
                Niveau 3
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setSearchOpen(true)}
              className="p-2 rounded-lg transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
              aria-label="Rechercher"
              title="Rechercher (Ctrl+K)"
            >
              <Search className="size-5" />
            </button>
            <ThemeToggle isDark={isDark} toggle={toggleTheme} />
            {/* Mobile Nav Sheet */}
            <Sheet open={mobileNavOpen} onOpenChange={setMobileNavOpen}>
              <SheetTrigger asChild>
                <button
                  className="p-2 rounded-lg transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
                  aria-label="Open navigation"
                >
                  <BookOpen className="size-5" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-[280px] p-0"
                style={{
                  background: 'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
                  borderRight: '1px solid var(--border-subtle)',
                }}
              >
                <SheetHeader className="px-5 py-5 border-b border-[var(--border-subtle)]">
                  <SheetTitle className="font-[family-name:var(--font-amiri)] text-lg text-[var(--gold-primary)] flex items-center gap-2">
                    <span>🌙</span> Alchimie du Miroir
                  </SheetTitle>
                  <p className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)] tracking-[2px] uppercase">
                    Table des Matières — Niveau 3
                  </p>
                </SheetHeader>
                <div className="py-3 px-3 overflow-y-auto max-h-[calc(100vh-120px)]">
                  <NavLinks
                    activeSection={activeSection}
                    onNavigate={scrollToSection}
                    onNav={() => setMobileNavOpen(false)}
                    visitedSections={visitedSections}
                    bookmarks={safeBookmarks}
                    isBookmarked={isBookmarked}
                    onToggleBookmark={toggleBookmark}
                    sidebarOpen={true}
                    hasNote={hasNote}
                    isSectionCompleted={isSectionCompleted}
                    readingTimes={readingTimes}
                    getMarkersForSection={getMarkersForSection}
                    getMarkerColor={getMarkerColor}
                    onToggleMarker={openMarkerDialog}
                  />
                </div>
                {/* Mobile footer progress */}
                <div className="absolute bottom-0 left-0 right-0 px-5 py-4 border-t border-[var(--border-subtle)] flex items-center justify-between"
                  style={{ background: 'var(--bg-secondary)' }}
                >
                  <p className="font-[family-name:var(--font-inter)] text-[9px] text-[var(--text-muted)] tracking-widest uppercase">
                    Progression
                  </p>
                  <ProgressRing percentage={combinedProgress} size={32} />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </header>

        {/* ─── Daily Inspiration Widget ─── */}
        {!focusMode && <DailyInspiration />}

        {/* ─── Progress Message Widget ─── */}
        {!focusMode && <ProgressMessage
          sectionProgress={sectionProgress}
          completionCount={completionCount}
          totalSections={navSections.length}
          currentStreak={streaks.current}
        />}

        {/* ─── Focus Mode Ambient Glow ─── */}
        {focusMode && (
          <div
            className="pointer-events-none fixed inset-0 z-0"
            style={{
              background: 'radial-gradient(ellipse at 50% 50%, rgba(201,162,39,0.03) 0%, rgba(77,28,107,0.02) 40%, transparent 70%)',
            }}
          />
        )}

        {/* ─── Book Container ─── */}
        <div className={`mx-auto book-container-gradient${focusMode ? ' max-w-[720px]' : ' max-w-[960px]'}`}>
        <div
          className={`bg-gradient-to-b from-[var(--bg-secondary)] to-[var(--bg-primary)] rounded-md overflow-hidden relative z-10 shadow-[var(--shadow-deep)]${focusMode ? ' focus-glow' : ''}`}
          style={{ fontSize: `${fontSize.size}px` }}
        >
          <div className="section-reveal relative" data-reveal-index="0"><CoverPage /></div>
          <div className="section-reveal relative" data-reveal-index="1"><WarningPage /><SectionNoteButton sectionId="avertissement" sectionLabel="Avertissement" hasNote={hasNote('avertissement')} onClick={() => openNoteDialog('avertissement')} /></div>
          <div className="section-reveal relative" data-reveal-index="2"><TableOfContents /><SectionNoteButton sectionId="sommaire" sectionLabel="Sommaire" hasNote={hasNote('sommaire')} onClick={() => openNoteDialog('sommaire')} /></div>
          {totalReadingTime > 0 && (
            <div className="px-6 md:px-[65px] py-2 text-center">
              <p className="font-[family-name:var(--font-inter)] text-[11px] text-[var(--text-muted)] tracking-wider">
                ⏱ Temps de lecture estimé : <span className="text-[var(--gold-primary)] font-semibold">{totalReadingTime} min</span>
              </p>
            </div>
          )}
          <div className="section-reveal relative" data-reveal-index="3"><Introduction /><SectionNoteButton sectionId="introduction" sectionLabel="Introduction" hasNote={hasNote('introduction')} onClick={() => openNoteDialog('introduction')} /></div>
          {/* ─── Part A Transition ─── */}
          <div className="part-transition no-print">
            <div className="part-transition-line" />
            <span className="part-transition-dot" />
            <div className="part-transition-diamond" />
            <span className="part-transition-label">Partie A</span>
            <div className="part-transition-diamond" />
            <span className="part-transition-dot" />
            <div className="part-transition-line" />
          </div>
          <div className="section-reveal relative" data-reveal-index="4"><PartEA_PointNoir /><SectionNoteButton sectionId="point-noir" sectionLabel="A.1 Point Noir" hasNote={hasNote('point-noir')} onClick={() => openNoteDialog('point-noir')} /></div>
          <div className="section-reveal relative" data-reveal-index="5"><PartEB_NomsDivins /><SectionNoteButton sectionId="noms-divins" sectionLabel="A.2 Noms Divins" hasNote={hasNote('noms-divins')} onClick={() => openNoteDialog('noms-divins')} /></div>
          <div className="section-reveal relative" data-reveal-index="6"><PartEC_DhikrCoeur /><SectionNoteButton sectionId="dhikr-coeur" sectionLabel="A.3 Dhikr Cœur" hasNote={hasNote('dhikr-coeur')} onClick={() => openNoteDialog('dhikr-coeur')} /></div>
          <div className="section-reveal relative" data-reveal-index="7"><PartED_EtatsSpirituels /><SectionNoteButton sectionId="etats-spirituels" sectionLabel="A.4 États Spirituels" hasNote={hasNote('etats-spirituels')} onClick={() => openNoteDialog('etats-spirituels')} /></div>
          {/* ─── Part B Transition ─── */}
          <div className="part-transition no-print">
            <div className="part-transition-line" />
            <span className="part-transition-dot" />
            <div className="part-transition-diamond" />
            <span className="part-transition-label">Partie B</span>
            <div className="part-transition-diamond" />
            <span className="part-transition-dot" />
            <div className="part-transition-line" />
          </div>
          <div className="section-reveal relative" data-reveal-index="8"><PartCA_QiyamAlLayl /><SectionNoteButton sectionId="qiyam-al-layl" sectionLabel="B.1 Qiyām al-Layl" hasNote={hasNote('qiyam-al-layl')} onClick={() => openNoteDialog('qiyam-al-layl')} /></div>
          <div className="section-reveal relative" data-reveal-index="9"><PartCB_SeanceNocturne /><SectionNoteButton sectionId="seance-nocturne" sectionLabel="B.2 Séance Nocturne" hasNote={hasNote('seance-nocturne')} onClick={() => openNoteDialog('seance-nocturne')} /></div>
          <div className="section-reveal relative" data-reveal-index="10"><PartCC_Programme40Jours /><SectionNoteButton sectionId="programme-40-jours" sectionLabel="B.3 Programme 40 Jours" hasNote={hasNote('programme-40-jours')} onClick={() => openNoteDialog('programme-40-jours')} /></div>
          {/* ─── Annexes Transition ─── */}
          <div className="part-transition no-print">
            <div className="part-transition-line" />
            <span className="part-transition-dot" />
            <div className="part-transition-diamond" />
            <span className="part-transition-label">Annexes</span>
            <div className="part-transition-diamond" />
            <span className="part-transition-dot" />
            <div className="part-transition-line" />
          </div>
          <div className="section-reveal relative" data-reveal-index="11"><Annexes /><SectionNoteButton sectionId="annexes" sectionLabel="Annexes" hasNote={hasNote('annexes')} onClick={() => openNoteDialog('annexes')} /></div>
          <div className="section-reveal relative" data-reveal-index="12"><BackCover /></div>
        </div>
        </div>

        {/* ─── Footer ─── */}
        <footer className="text-center py-8 px-4 mt-auto">
          <div className="footer-ornament-elaborate">
            {/* Diamond chain pattern */}
            <div className="footer-ornament-chain">
              <span>✦</span>
              <span>·</span>
              <span>✦</span>
              <span>·</span>
              <span>✦</span>
            </div>
            {/* Main ornament lines with center symbol */}
            <div className="footer-ornament-lines">
              <span className="footer-ornament-center">✦</span>
            </div>
          </div>
          <div className="footer-text-wrapper">
            <p className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)] tracking-[3px] uppercase">
              L&apos;Alchimie du Miroir — Niveau 3 : Maîtrise
            </p>
          </div>
          <p className="font-[family-name:var(--font-cormorant)] text-xs text-[var(--text-muted)] mt-1 italic">
            Guide interactif de spiritualité islamique
          </p>
        </footer>
      </main>

      {/* ─── Mobile Bottom Navigation Bar ─── */}
      <nav className={`mobile-bottom-nav no-print lg:hidden fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t border-[var(--border-subtle)]${focusMode ? ' hidden' : ''}`}
        style={{ background: 'rgba(13,17,23,0.95)', backdropFilter: 'blur(12px) saturate(180%)', minHeight: '60px', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        <button
          onClick={() => scrollToSection('cover')}
          className={`mobile-bottom-nav-item relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] min-w-[44px] px-3 ${activeSection === 'cover' || activeSection === 'introduction' ? 'active text-[var(--gold-primary)]' : 'text-[var(--text-muted)]'}`}
        >
          <BookOpen className="size-5" />
          <span className="font-[family-name:var(--font-inter)] text-[9px] tracking-wider">Accueil</span>
        </button>
        <button
          onClick={() => scrollToSection('point-noir')}
          className={`mobile-bottom-nav-item relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] min-w-[44px] px-3 ${activeSection === 'point-noir' || activeSection === 'noms-divins' || activeSection === 'dhikr-coeur' ? 'active text-[var(--gold-primary)]' : 'text-[var(--text-muted)]'}`}
        >
          <Timer className="size-5" />
          <span className="font-[family-name:var(--font-inter)] text-[9px] tracking-wider">Timers</span>
        </button>
        <button
          onClick={() => scrollToSection('dhikr-coeur')}
          className={`mobile-bottom-nav-item relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] min-w-[44px] px-3 ${activeSection === 'dhikr-coeur' ? 'active text-[var(--gold-primary)]' : 'text-[var(--text-muted)]'}`}
        >
          <Hash className="size-5" />
          <span className="font-[family-name:var(--font-inter)] text-[9px] tracking-wider">Dhikr</span>
        </button>
        <button
          onClick={() => setMobileNavOpen(true)}
          className={`mobile-bottom-nav-item relative flex flex-col items-center justify-center gap-0.5 min-h-[44px] min-w-[44px] px-3 ${safeBookmarks.length > 0 ? 'text-[var(--gold-dark)]' : 'text-[var(--text-muted)]'}`}
        >
          <BookmarkCheck className="size-5" />
          <span className="font-[family-name:var(--font-inter)] text-[9px] tracking-wider">Favoris</span>
        </button>
      </nav>

      {/* ─── Focus Mode Exit Button ─── */}
      {focusMode && (
        <button
          onClick={exitFocusMode}
          className="no-print fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-5 py-2.5 rounded-full border border-[var(--border-subtle)] font-[family-name:var(--font-inter)] text-[11px] text-[var(--text-secondary)] tracking-wider uppercase transition-all hover:text-[var(--gold-primary)] hover:border-[var(--gold-primary)]"
          style={{
            background: 'rgba(13,17,23,0.9)',
            backdropFilter: 'blur(12px)',
          }}
          aria-label="Quitter le mode focus"
        >
          <X className="size-3.5" />
          Quitter le mode focus
        </button>
      )}

      {/* ─── Quick Practice Launch ─── */}
      {!focusMode && <QuickPracticeLaunch onNavigate={scrollToSection} />}

      {/* ─── Floating Mobile TOC Button ─── */}
      <button
        onClick={(e) => {
          const btn = e.currentTarget;
          const ripple = document.createElement('span');
          ripple.className = 'back-to-top-ripple';
          btn.appendChild(ripple);
          setTimeout(() => ripple.remove(), 500);
          scrollToTop();
        }}
        className={`no-print lg:hidden fixed bottom-[76px] right-6 z-30 w-12 h-12 rounded-full bg-gradient-to-br from-[var(--gold-primary)] to-[var(--gold-light)] text-[var(--bg-primary)] flex items-center justify-center back-to-top-btn ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Retour en haut"
      >
        <svg className="back-to-top-progress-ring" width="54" height="54" viewBox="0 0 54 54">
          <circle className="btt-track" cx="27" cy="27" r="25" />
          <circle className="btt-progress-arc" cx="27" cy="27" r="25"
            strokeDasharray="157.08"
            strokeDashoffset="157.08"
            transform="rotate(-90 27 27)"
          />
        </svg>
        <ChevronLeft className="size-5 rotate-90 relative z-10" />
      </button>

      {/* ─── Scroll Progress Indicator ─── */}
      <div className="no-print fixed top-0 left-0 right-0 z-50 h-[2px]">
        <div
          className="h-full bg-gradient-to-r from-[var(--gold-dark)] via-[var(--gold-primary)] to-[var(--gold-light)] transition-all duration-150"
          id="scroll-progress"
          style={{ width: '0%' }}
        />
      </div>

      {/* ─── Scroll Progress Script ─── */}
      <ScrollProgressScript />

      {/* ─── Search Dialog ─── */}
      <SearchDialog
        open={searchOpen}
        onOpenChange={setSearchOpen}
        onNavigate={scrollToSection}
      />

      {/* ─── Stats Dashboard ─── */}
      <StatsDashboard
        open={statsOpen}
        onOpenChange={setStatsOpen}
        sectionsVisited={visitedSections.length}
        totalSections={navSections.length}
        bookmarkCount={safeBookmarks.length}
        currentStreak={streaks.current}
        longestStreak={streaks.longest}
        lastPracticeDate={streaks.lastDate}
        totalMeditationMinutes={practiceStatsData.totalMeditationMinutes}
        totalDhikrCount={practiceStatsData.totalDhikrCount}
        totalDaysPracticed={totalDaysPracticed}
        onReset={() => {
          resetStats();
          setStatsOpen(false);
        }}
      />

      {/* ─── Journal Export Dialog ─── */}
      <JournalExport
        open={exportOpen}
        onOpenChange={setExportOpen}
        notes={notes}
      />

      {/* ─── Keyboard Shortcuts Dialog ─── */}
      <KeyboardShortcutsDialog
        open={shortcutsOpen}
        onOpenChange={setShortcutsOpen}
      />

      {/* ─── Note Edit Dialog ─── */}
      <NoteEditDialog
        open={noteDialogOpen}
        onOpenChange={setNoteDialogOpen}
        sectionId={noteSectionId}
        sectionLabel={navSections.find(s => s.id === noteSectionId)?.label ?? ''}
        noteText={noteText}
        onNoteTextChange={setNoteText}
        onSave={saveNote}
      />

      {/* ─── Data Backup Dialog ─── */}
      <DataBackup
        open={backupOpen}
        onOpenChange={setBackupOpen}
      />

      {/* ─── Marker Edit Dialog ─── */}
      <MarkerEditDialog
        open={markerDialogOpen}
        onOpenChange={setMarkerDialogOpen}
        sectionId={markerSectionId}
        sectionLabel={navSections.find(s => s.id === markerSectionId)?.label ?? ''}
        canPlaceMarker={canPlaceMarker()}
        availableColors={getAvailableColors(markerSectionId)}
        currentMarkers={getMarkersForSection(markerSectionId)}
        getMarkerColor={getMarkerColor}
        onPlaceMarker={(color) => placeMarker(markerSectionId, color, '')}
        onRemoveMarker={(color) => removeMarker(markerSectionId, color)}
      />

      {/* ─── Session Timer Widget ─── */}
      <SessionTimer onSessionEnd={handleSessionEnd} />

      {/* ─── Ambient Sound Toggle ─── */}
      <AmbientSoundToggle />
    </div>
  );
}

/* ─── Section Note Button (floating on each section) ─── */
function SectionNoteButton({ sectionId, sectionLabel, hasNote, onClick }: {
  sectionId: string;
  sectionLabel: string;
  hasNote: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className="group/note absolute top-3 right-3 z-20"
      data-section-note={sectionId}
    >
      <button
        onClick={onClick}
        className="p-2.5 rounded-lg transition-all duration-200 shadow-md opacity-0 group-hover/note:opacity-100 hover:scale-110 active:scale-95 focus:opacity-100"
        style={{
          background: hasNote
            ? 'rgba(0,212,255,0.15)'
            : 'rgba(28,33,40,0.85)',
          border: hasNote
            ? '1px solid var(--divine-cyan)'
            : '1px solid var(--border-subtle)',
          backdropFilter: 'blur(8px)',
          color: hasNote ? 'var(--divine-cyan)' : 'var(--text-muted)',
        }}
        aria-label={`Note pour ${sectionLabel}`}
        title={hasNote ? `Modifier la note — ${sectionLabel}` : `Ajouter une note — ${sectionLabel}`}
      >
        <Pencil className="size-3.5" />
        {hasNote && (
          <span className="absolute -top-0.5 -right-0.5 w-2 h-2 rounded-full bg-[var(--divine-cyan)]" />
        )}
      </button>
    </div>
  );
}

/* ─── Note Edit Dialog ─── */
function NoteEditDialog({ open, onOpenChange, sectionId, sectionLabel, noteText, onNoteTextChange, onSave }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sectionId: string;
  sectionLabel: string;
  noteText: string;
  onNoteTextChange: (text: string) => void;
  onSave: () => void;
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[480px] p-0"
        style={{
          background: 'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '16px',
        }}
      >
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle className="font-[family-name:var(--font-amiri)] text-lg text-[var(--gold-primary)] flex items-center gap-2">
            <StickyNote className="size-5" />
            Note — {sectionLabel}
          </DialogTitle>
          <DialogDescription className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)]">
            Écrivez vos réflexions personnelles pour cette section
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pb-6 space-y-4">
          <textarea
            value={noteText}
            onChange={(e) => onNoteTextChange(e.target.value)}
            className="w-full min-h-[160px] bg-[rgba(13,17,23,0.7)] border border-dashed border-[var(--gold-primary)] rounded-[10px] p-4 text-[var(--text-primary)] font-[family-name:var(--font-cormorant)] text-[15px] resize-y outline-none transition-all focus:border-solid focus:shadow-[0_0_0_3px_rgba(201,162,39,0.15)]"
            placeholder="Écrivez votre note ici..."
            autoFocus
          />

          <div className="flex items-center justify-between">
            <p className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)]">
              {noteText.length > 0 ? `${noteText.length} caractère${noteText.length > 1 ? 's' : ''}` : 'Aucune note'}
            </p>
            <div className="flex items-center gap-2">
              {noteText.length > 0 && (
                <button
                  onClick={() => onNoteTextChange('')}
                  className="px-3 py-1.5 text-xs font-[family-name:var(--font-inter)] text-[var(--text-muted)] hover:text-[var(--danger-rose)] transition-colors rounded-lg hover:bg-[rgba(181,131,141,0.06)]"
                >
                  Effacer
                </button>
              )}
              <button
                onClick={onSave}
                className="px-5 py-1.5 rounded-full bg-gradient-to-r from-[var(--gold-primary)] to-[var(--gold-light)] text-[var(--bg-primary)] font-[family-name:var(--font-inter)] text-[12px] font-semibold tracking-wider uppercase transition-all hover:shadow-[0_0_20px_rgba(201,162,39,0.3)] hover:scale-[1.02] active:scale-95"
              >
                Enregistrer
              </button>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ─── Marker Edit Dialog ─── */
function MarkerEditDialog({ open, onOpenChange, sectionLabel, canPlaceMarker, availableColors, currentMarkers, getMarkerColor, onPlaceMarker, onRemoveMarker }: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  sectionId: string;
  sectionLabel: string;
  canPlaceMarker: boolean;
  availableColors: ('gold' | 'cyan' | 'indigo')[];
  currentMarkers: { color: 'gold' | 'cyan' | 'indigo'; label: string }[];
  getMarkerColor: (color: 'gold' | 'cyan' | 'indigo') => string;
  onPlaceMarker: (color: 'gold' | 'cyan' | 'indigo') => void;
  onRemoveMarker: (color: 'gold' | 'cyan' | 'indigo') => void;
}) {
  const COLOR_LABELS: Record<string, string> = {
    gold: 'Or',
    cyan: 'Cyan',
    indigo: 'Indigo',
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[380px] p-0"
        style={{
          background: 'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '16px',
        }}
      >
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle className="font-[family-name:var(--font-amiri)] text-lg text-[var(--gold-primary)] flex items-center gap-2">
            <Flag className="size-5" />
            Marqueurs — {sectionLabel}
          </DialogTitle>
          <DialogDescription className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)]">
            Placez jusqu&apos;à 3 marqueurs colorés sur cette section
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pb-6 space-y-4">
          {/* Current markers */}
          {currentMarkers.length > 0 && (
            <div>
              <p className="font-[family-name:var(--font-inter)] text-[11px] text-[var(--text-muted)] uppercase tracking-wider mb-2">
                Marqueurs actifs
              </p>
              <div className="flex gap-2 flex-wrap">
                {currentMarkers.map((m) => (
                  <button
                    key={m.color}
                    onClick={() => onRemoveMarker(m.color)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-[family-name:var(--font-inter)] transition-all hover:scale-105 active:scale-95"
                    style={{
                      background: `${getMarkerColor(m.color)}20`,
                      border: `1px solid ${getMarkerColor(m.color)}60`,
                      color: getMarkerColor(m.color),
                    }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: getMarkerColor(m.color), boxShadow: `0 0 6px ${getMarkerColor(m.color)}` }}
                    />
                    {COLOR_LABELS[m.color] ?? m.color}
                    <X className="size-3 opacity-60" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Available colors to place */}
          {availableColors.length > 0 ? (
            <div>
              <p className="font-[family-name:var(--font-inter)] text-[11px] text-[var(--text-muted)] uppercase tracking-wider mb-2">
                Ajouter un marqueur
              </p>
              <div className="flex gap-2 flex-wrap">
                {availableColors.map((color) => (
                  <button
                    key={color}
                    onClick={() => onPlaceMarker(color)}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-[family-name:var(--font-inter)] transition-all hover:scale-105 active:scale-95"
                    style={{
                      background: 'rgba(201,162,39,0.06)',
                      border: `1px solid var(--border-subtle)`,
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: getMarkerColor(color), boxShadow: `0 0 4px ${getMarkerColor(color)}` }}
                    />
                    {COLOR_LABELS[color] ?? color}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-3">
              <p className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)] italic">
                {currentMarkers.length >= 3
                  ? 'Maximum de 3 marqueurs atteint'
                  : 'Tous les marqueurs sont placés'}
              </p>
            </div>
          )}

          {/* Counter */}
          <p className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)] text-center">
            {currentMarkers.length}/3 marqueurs utilisés
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* Small component to handle scroll progress since we need to update on scroll */
function ScrollProgressScript() {
  useEffect(() => {
    const updateProgress = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      const el = document.getElementById('scroll-progress');
      if (el) {
        el.style.width = `${scrolled}%`;
        if (scrolled >= 90) {
          el.classList.add('scroll-progress-complete');
        } else {
          el.classList.remove('scroll-progress-complete');
        }
      }
      // Update back-to-top progress ring arc
      const arc = document.querySelector('.btt-progress-arc') as SVGCircleElement | null;
      if (arc) {
        const circumference = 2 * Math.PI * 25; // r=25
        const offset = circumference * (1 - scrolled / 100);
        arc.style.strokeDashoffset = `${offset}`;
      }
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return null;
}
