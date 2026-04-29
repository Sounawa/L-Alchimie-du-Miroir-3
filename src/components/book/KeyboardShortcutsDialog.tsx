'use client';

import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Ban, Keyboard, Search, BookOpen } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface KeyboardShortcutsDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

interface Shortcut {
  keys: string[];
  description: string;
  icon: React.ReactNode;
}

const shortcuts: Shortcut[] = [
  {
    keys: ['↑', '↓'],
    description: 'Section précédente / suivante',
    icon: <ArrowUp className="size-4" />,
  },
  {
    keys: ['←', '→'],
    description: 'Naviguer entre les sections',
    icon: <ArrowLeft className="size-4" />,
  },
  {
    keys: ['1', 'à', '9'],
    description: 'Aller à la section 1-9',
    icon: <BookOpen className="size-4" />,
  },
  {
    keys: ['Ctrl', '+', 'K'],
    description: 'Ouvrir la recherche',
    icon: <Search className="size-4" />,
  },
  {
    keys: ['?'],
    description: 'Raccourcis clavier',
    icon: <Keyboard className="size-4" />,
  },
  {
    keys: ['Esc'],
    description: 'Fermer le dialogue actif',
    icon: <Ban className="size-4" />,
  },
];

export default function KeyboardShortcutsDialog({ open, onOpenChange }: KeyboardShortcutsDialogProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[460px] p-0"
        style={{
          background: 'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '16px',
        }}
      >
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle className="font-[family-name:var(--font-amiri)] text-xl text-[var(--gold-primary)] flex items-center gap-2">
            <Keyboard className="size-5" />
            Raccourcis Clavier
          </DialogTitle>
          <DialogDescription className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)]">
            Naviguez rapidement dans le guide
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pb-6 space-y-2">
          {shortcuts.map((shortcut, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-2.5 px-3 rounded-lg hover:bg-[rgba(201,162,39,0.04)] transition-colors"
            >
              <div className="flex items-center gap-3">
                <span className="text-[var(--gold-primary)] opacity-70 flex-shrink-0">
                  {shortcut.icon}
                </span>
                <span className="font-[family-name:var(--font-cormorant)] text-sm text-[var(--text-secondary)]">
                  {shortcut.description}
                </span>
              </div>
              <div className="flex items-center gap-1">
                {shortcut.keys.map((key, j) => (
                  <span key={j}>
                    <kbd
                      className="inline-flex items-center justify-center min-w-[28px] h-7 px-2 rounded-md font-[family-name:var(--font-inter)] text-[11px] font-medium text-[var(--text-secondary)] border border-[var(--border-glow)] bg-[rgba(28,33,40,0.6)] shadow-[0_1px_2px_rgba(0,0,0,0.3)]"
                    >
                      {key}
                    </kbd>
                    {j < shortcut.keys.length - 1 && (
                      <span className="text-[var(--text-muted)] text-[10px] mx-0.5">+</span>
                    )}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
