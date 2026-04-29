'use client';

import { useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import {
  BookOpen, Moon, AlertTriangle, List, Home as HomeIcon, ChevronLeft, ChevronRight,
  Sparkles, Heart, Waves, Star, Clock,
} from 'lucide-react';
import {
  Sheet, SheetTrigger, SheetContent, SheetHeader, SheetTitle,
} from '@/components/ui/sheet';
import {
  CoverPage, WarningPage, TableOfContents, Introduction,
  PartEA_PointNoir, PartEB_NomsDivins, PartEC_DhikrCoeur,
  PartED_EtatsSpirituels, PartCA_QiyamAlLayl, PartCB_SeanceNocturne,
  PartCC_Programme40Jours, Annexes, BackCover,
} from '@/components/book/BookSections';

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

/* ─── NavLinks component (extracted to satisfy react-hooks/static-components) ─── */
function NavLinks({
  activeSection,
  onNavigate,
  onNav,
}: {
  activeSection: string;
  onNavigate: (id: string) => void;
  onNav?: () => void;
}) {
  return (
    <nav className="flex flex-col gap-1" aria-label="Navigation du livre">
      {navSections.map((section) => {
        const Icon = section.icon;
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            onClick={() => {
              onNavigate(section.id);
              onNav?.();
            }}
            className={`flex items-center gap-3 px-4 py-2.5 rounded-lg text-left transition-all duration-200 group w-full ${
              isActive
                ? 'bg-[rgba(201,162,39,0.12)] text-[var(--gold-light)] border-l-2 border-[var(--gold-primary)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)] hover:bg-[rgba(255,255,255,0.03)] border-l-2 border-transparent'
            }`}
          >
            <Icon className={`size-4 flex-shrink-0 transition-colors ${isActive ? 'text-[var(--gold-primary)]' : 'text-[var(--text-muted)] group-hover:text-[var(--gold-dark)]'}`} />
            <span className="font-[family-name:var(--font-inter)] text-[12px] font-medium tracking-wide truncate">
              {section.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export default function Home() {
  const [activeSection, setActiveSection] = useState('cover');
  const isDesktop = useSyncExternalStore(
    (cb) => { window.addEventListener('resize', cb); return () => window.removeEventListener('resize', cb); },
    () => window.innerWidth >= 1024,
    () => false
  );
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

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
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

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



  return (
    <div className="min-h-screen flex flex-col">
      {/* ─── Desktop Sidebar ─── */}
      <aside
        className="no-print hidden lg:flex flex-col fixed left-0 top-0 bottom-0 z-40 transition-all duration-300"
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
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="ml-auto p-1.5 rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
            aria-label={sidebarOpen ? 'Collapse sidebar' : 'Expand sidebar'}
          >
            {sidebarOpen ? <ChevronLeft className="size-4" /> : <ChevronRight className="size-4" />}
          </button>
        </div>

        {/* Nav Links */}
        <div className="flex-1 overflow-y-auto py-3 px-2 scrollbar-thin" style={{ scrollbarWidth: 'thin' }}>
          <NavLinks activeSection={activeSection} onNavigate={scrollToSection} />
        </div>

        {/* Sidebar Footer */}
        {sidebarOpen && (
          <div className="px-4 py-4 border-t border-[var(--border-subtle)]">
            <p className="font-[family-name:var(--font-inter)] text-[9px] text-[var(--text-muted)] tracking-widest uppercase">
              Guide Interactif
            </p>
          </div>
        )}
      </aside>

      {/* ─── Main Content Area ─── */}
      <main
        className="flex-1 transition-all duration-300"
        style={{
          marginLeft: isDesktop ? (sidebarOpen ? 256 : 60) : 0,
        }}
      >
        {/* ─── Mobile Header ─── */}
        <header className="no-print lg:hidden sticky top-0 z-30 flex items-center justify-between px-4 py-3 border-b border-[var(--border-subtle)] transition-all duration-300"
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
                <NavLinks activeSection={activeSection} onNavigate={scrollToSection} onNav={() => setMobileNavOpen(false)} />
              </div>
            </SheetContent>
          </Sheet>
        </header>

        {/* ─── Book Container ─── */}
        <div className="max-w-[960px] mx-auto bg-gradient-to-b from-[var(--bg-secondary)] to-[var(--bg-primary)] rounded-md overflow-hidden relative z-10 shadow-[var(--shadow-deep)]">
          <CoverPage />
          <WarningPage />
          <TableOfContents />
          <Introduction />
          <PartEA_PointNoir />
          <PartEB_NomsDivins />
          <PartEC_DhikrCoeur />
          <PartED_EtatsSpirituels />
          <PartCA_QiyamAlLayl />
          <PartCB_SeanceNocturne />
          <PartCC_Programme40Jours />
          <Annexes />
          <BackCover />
        </div>

        {/* ─── Footer ─── */}
        <footer className="text-center py-8 px-4 mt-auto">
          <p className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)] tracking-[3px] uppercase">
            L&apos;Alchimie du Miroir — Niveau 3 : Maîtrise
          </p>
          <p className="font-[family-name:var(--font-cormorant)] text-xs text-[var(--text-muted)] mt-1 italic">
            Guide interactif de spiritualité islamique
          </p>
        </footer>
      </main>

      {/* ─── Floating Mobile TOC Button ─── */}
      <button
        onClick={scrollToTop}
        className={`no-print lg:hidden fixed bottom-6 right-6 z-30 w-12 h-12 rounded-full bg-gradient-to-br from-[var(--gold-primary)] to-[var(--gold-light)] text-[var(--bg-primary)] shadow-[0_4px_20px_rgba(201,162,39,0.3)] flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 ${
          showBackToTop ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
        aria-label="Retour en haut"
      >
        <ChevronLeft className="size-5 rotate-90" />
      </button>

      {/* ─── Scroll Progress Indicator ─── */}
      <div className="no-print fixed top-0 left-0 right-0 z-50 h-[2px]">
        <div
          className="h-full bg-gradient-to-r from-[var(--mystic-indigo)] via-[var(--gold-primary)] to-[var(--divine-cyan)] transition-all duration-150"
          id="scroll-progress"
          style={{ width: '0%' }}
        />
      </div>

      {/* ─── Scroll Progress Script ─── */}
      <ScrollProgressScript />
    </div>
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
      }
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  return null;
}
