'use client';

import { useCallback } from 'react';
import { Download, FileText, X, CheckCircle } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';

interface JournalExportProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  notes: Record<string, string>;
}

export default function JournalExport({ open, onOpenChange, notes }: JournalExportProps) {
  const exportJournal = useCallback(() => {
    const sections = [
      { id: 'point-noir', title: 'Partie A.1 — Le Point Noir : Fana Intensif' },
      { id: 'noms-divins', title: 'Partie A.2 — Les Noms Divins' },
      { id: 'dhikr-coeur', title: 'Partie A.3 — Le Dhikr du Cœur' },
      { id: 'etats-spirituels', title: 'Partie A.4 — Les États Spirituels' },
      { id: 'qiyam-al-layl', title: 'Partie B.1 — Qiyām al-Layl' },
      { id: 'seance-nocturne', title: 'Partie B.2 — La Séance Nocturne' },
      { id: 'programme-40-jours', title: 'Partie B.3 — Programme de 40 Jours' },
      { id: 'annexes', title: 'Annexes' },
    ];

    const now = new Date();
    const dateStr = now.toLocaleDateString('fr-FR', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    const lines: string[] = [];
    lines.push('═'.repeat(60));
    lines.push('  L\'Alchimie du Miroir — Niveau 3 : Maîtrise');
    lines.push('  Journal de Pratique Spirituelle');
    lines.push(`  Exporté le ${dateStr}`);
    lines.push('═'.repeat(60));
    lines.push('');

    let hasContent = false;

    // Collect textarea content from the DOM
    for (const section of sections) {
      const sectionEl = document.getElementById(section.id);
      if (!sectionEl) continue;

      const sectionContent: string[] = [];

      // Get all textareas in this section
      const textareas = sectionEl.querySelectorAll('textarea');
      const labels = sectionEl.querySelectorAll('label');

      textareas.forEach((textarea, idx) => {
        const value = textarea.value?.trim();
        if (!value) return;
        hasContent = true;

        // Find associated label
        let label = `Champ ${idx + 1}`;
        if (labels[idx] && labels[idx].textContent?.trim()) {
          label = labels[idx].textContent!.trim();
        }
        sectionContent.push(`  [${label}]`);
        sectionContent.push(`  ${value}`);
        sectionContent.push('');
      });

      // Get section notes
      const note = notes[section.id]?.trim();
      if (note) {
        hasContent = true;
        sectionContent.push('  [Note personnelle]');
        sectionContent.push(`  ${note}`);
        sectionContent.push('');
      }

      if (sectionContent.length > 0) {
        lines.push(`── ${section.title} ${'─'.repeat(Math.max(0, 40 - section.title.length))}`);
        lines.push('');
        lines.push(...sectionContent);
        lines.push('');
      }
    }

    if (!hasContent) {
      lines.push('  Aucun contenu saisi pour le moment.');
      lines.push('  Utilisez les zones d\'écriture dans les sections');
      lines.push('  pour commencer votre journal de pratique.');
    }

    lines.push('');
    lines.push('═'.repeat(60));
    lines.push('  Généré par L\'Alchimie du Miroir — Guide interactif');
    lines.push('═'.repeat(60));

    const content = lines.join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `journal-alchimie-${now.toISOString().split('T')[0]}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, [notes]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="sm:max-w-[440px] p-0"
        style={{
          background: 'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
          border: '1px solid var(--border-subtle)',
          borderRadius: '16px',
        }}
      >
        <DialogHeader className="px-6 pt-6 pb-2">
          <DialogTitle className="font-[family-name:var(--font-amiri)] text-xl text-[var(--gold-primary)] flex items-center gap-2">
            <FileText className="size-5" />
            Exporter le Journal
          </DialogTitle>
          <DialogDescription className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)]">
            Téléchargez toutes vos notes et observations de pratique
          </DialogDescription>
        </DialogHeader>

        <div className="px-6 pb-6 space-y-4">
          <div className="rounded-xl border border-[var(--border-subtle)] p-4 bg-[rgba(201,162,39,0.04)]">
            <p className="font-[family-name:var(--font-cormorant)] text-sm text-[var(--text-secondary)] leading-relaxed">
              L&apos;export incluera le contenu de toutes vos zones d&apos;écriture
              (observations, méditations, dhikr) ainsi que vos notes personnelles
              par section.
            </p>
          </div>

          <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] font-[family-name:var(--font-inter)]">
            <CheckCircle className="size-4 text-[var(--success-sage)] flex-shrink-0" />
            <span>Fichier texte (.txt) lisible sur tout appareil</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] font-[family-name:var(--font-inter)]">
            <CheckCircle className="size-4 text-[var(--success-sage)] flex-shrink-0" />
            <span>Sections organisées par titre</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[var(--text-muted)] font-[family-name:var(--font-inter)]">
            <CheckCircle className="size-4 text-[var(--success-sage)] flex-shrink-0" />
            <span>Notes personnelles incluses</span>
          </div>

          <button
            onClick={exportJournal}
            className="w-full flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[var(--gold-primary)] to-[var(--gold-light)] text-[var(--bg-primary)] font-[family-name:var(--font-inter)] text-[13px] font-semibold tracking-[1px] uppercase transition-all hover:shadow-[0_0_25px_rgba(201,162,39,0.4)] hover:scale-[1.02] active:scale-95"
          >
            <Download className="size-4" />
            Télécharger le Journal
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
