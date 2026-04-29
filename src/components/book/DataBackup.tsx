'use client';

import { useState, useCallback, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Database, Download, Upload, CheckCircle, AlertTriangle } from 'lucide-react';
import { toast } from '@/hooks/use-toast';

const ALCHIMIE_PREFIX = 'alchimie-';

const DATA_TYPES_INFO: { key: string; label: string }[] = [
  { key: 'alchimie-bookmarks', label: 'Favoris' },
  { key: 'alchimie-reading-progress', label: 'Progression de lecture' },
  { key: 'alchimie-section-notes', label: 'Notes de section' },
  { key: 'alchimie-font-size', label: 'Taille de police' },
  { key: 'alchimie-theme', label: 'Thème (clair/sombre)' },
  { key: 'alchimie-practice-stats', label: 'Statistiques de pratique' },
  { key: 'alchimie-completed-sections', label: 'Sections complétées' },
];

interface BackupData {
  exportDate: string;
  version: string;
  data: Record<string, string>;
}

export default function DataBackup({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const [confirmRestore, setConfirmRestore] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const collectData = useCallback((): BackupData => {
    const data: Record<string, string> = {};
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key && key.startsWith(ALCHIMIE_PREFIX)) {
        const value = localStorage.getItem(key);
        if (value !== null) {
          data[key] = value;
        }
      }
    }
    return {
      exportDate: new Date().toISOString(),
      version: '1.0',
      data,
    };
  }, []);

  const handleExport = useCallback(() => {
    try {
      const backup = collectData();
      const json = JSON.stringify(backup, null, 2);
      const blob = new Blob([json], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      const now = new Date();
      const dateStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
      a.href = url;
      a.download = `alchimie-backup-${dateStr}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      toast({
        title: '✦ Sauvegarde réussie',
        description: `${Object.keys(backup.data).length} élément(s) exporté(s) avec succès.`,
      });
    } catch {
      toast({
        title: 'Erreur de sauvegarde',
        description: 'Impossible de créer le fichier de sauvegarde.',
      });
    }
  }, [collectData]);

  const validateBackup = useCallback((json: unknown): { valid: boolean; backup?: BackupData; error?: string } => {
    if (!json || typeof json !== 'object') {
      return { valid: false, error: 'Format invalide — fichier corrompu.' };
    }
    const obj = json as Record<string, unknown>;
    if (!obj.exportDate || typeof obj.exportDate !== 'string') {
      return { valid: false, error: 'Date d\'export manquante.' };
    }
    if (!obj.data || typeof obj.data !== 'object') {
      return { valid: false, error: 'Données manquantes.' };
    }
    const data = obj.data as Record<string, unknown>;
    for (const [key, value] of Object.entries(data)) {
      if (!key.startsWith(ALCHIMIE_PREFIX)) {
        return { valid: false, error: `Clé non reconnue : ${key}` };
      }
      if (typeof value !== 'string') {
        return { valid: false, error: `Valeur invalide pour : ${key}` };
      }
    }
    return { valid: true, backup: json as BackupData };
  }, []);

  const handleImport = useCallback(() => {
    const file = fileInputRef.current?.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const text = e.target?.result;
        if (typeof text !== 'string') {
          toast({ title: 'Erreur de lecture', description: 'Impossible de lire le fichier.' });
          return;
        }
        const json = JSON.parse(text);
        const { valid, backup, error } = validateBackup(json);
        if (!valid || !backup) {
          toast({ title: 'Fichier invalide', description: error ?? 'Format non reconnu.' });
          return;
        }
        // Restore all data
        let restoredCount = 0;
        for (const [key, value] of Object.entries(backup.data)) {
          try {
            localStorage.setItem(key, value);
            restoredCount++;
          } catch { /* ignore individual errors */ }
        }
        toast({
          title: '✦ Restauration réussie',
          description: `${restoredCount} élément(s) restauré(s). Rechargez la page pour appliquer tous les changements.`,
        });
        setConfirmRestore(false);
        onOpenChange(false);
      } catch {
        toast({
          title: 'Erreur d\'importation',
          description: 'Le fichier n\'est pas un JSON valide.',
        });
      }
    };
    reader.readAsText(file);
  }, [validateBackup, onOpenChange]);

  const handleRestoreClick = useCallback(() => {
    setConfirmRestore(true);
    fileInputRef.current?.click();
  }, []);

  // Count what's available
  const availableDataTypes = DATA_TYPES_INFO.filter(dt => {
    try { return !!localStorage.getItem(dt.key); }
    catch { return false; }
  });

  return (
    <>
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
              <Database className="size-5" />
              Sauvegarde & Restauration
            </DialogTitle>
            <DialogDescription className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)]">
              Exportez ou importez toutes vos données d&apos;application
            </DialogDescription>
          </DialogHeader>

          <div className="px-6 pb-6 space-y-5">
            {/* Data types info */}
            <div className="space-y-2">
              <p className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)] tracking-[1.5px] uppercase">
                Données incluses
              </p>
              <div className="grid grid-cols-2 gap-2">
                {DATA_TYPES_INFO.map(dt => (
                  <div
                    key={dt.key}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg"
                    style={{
                      background: availableDataTypes.find(d => d.key === dt.key)
                        ? 'rgba(201,162,39,0.06)'
                        : 'rgba(255,255,255,0.02)',
                      border: availableDataTypes.find(d => d.key === dt.key)
                        ? '1px solid rgba(201,162,39,0.15)'
                        : '1px solid var(--border-subtle)',
                    }}
                  >
                    <CheckCircle
                      className="size-3 flex-shrink-0"
                      style={{
                        color: availableDataTypes.find(d => d.key === dt.key)
                          ? 'var(--gold-primary)'
                          : 'var(--text-muted)',
                        opacity: availableDataTypes.find(d => d.key === dt.key) ? 1 : 0.3,
                      }}
                    />
                    <span className="font-[family-name:var(--font-inter)] text-[11px] text-[var(--text-secondary)]">
                      {dt.label}
                    </span>
                  </div>
                ))}
              </div>
              <p className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)]">
                {availableDataTypes.length}/{DATA_TYPES_INFO.length} type(s) de données présent(s)
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleExport}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-gradient-to-r from-[var(--gold-primary)] to-[var(--gold-light)] text-[var(--bg-primary)] font-[family-name:var(--font-inter)] text-[12px] font-semibold tracking-[1px] uppercase transition-all hover:scale-[1.02] active:scale-95"
              >
                <Download className="size-4" />
                Exporter
              </button>
              <button
                onClick={handleRestoreClick}
                className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 border-[var(--gold-primary)] text-[var(--gold-primary)] font-[family-name:var(--font-inter)] text-[12px] font-semibold tracking-[1px] uppercase transition-all hover:bg-[rgba(201,162,39,0.1)] hover:scale-[1.02] active:scale-95"
              >
                <Upload className="size-4" />
                Importer
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept=".json"
              className="hidden"
              onChange={() => {
                if (confirmRestore) {
                  handleImport();
                }
              }}
            />
          </div>
        </DialogContent>
      </Dialog>

      {/* Confirmation dialog for restore */}
      <Dialog open={confirmRestore} onOpenChange={setConfirmRestore}>
        <DialogContent
          className="sm:max-w-[400px] p-0"
          style={{
            background: 'linear-gradient(180deg, var(--bg-secondary) 0%, var(--bg-primary) 100%)',
            border: '1px solid var(--border-subtle)',
            borderRadius: '16px',
          }}
        >
          <DialogHeader className="px-6 pt-6 pb-2">
            <DialogTitle className="font-[family-name:var(--font-amiri)] text-lg text-[var(--gold-light)] flex items-center gap-2">
              <AlertTriangle className="size-5 text-[var(--gold-primary)]" />
              Confirmer la restauration
            </DialogTitle>
            <DialogDescription className="font-[family-name:var(--font-inter)] text-xs text-[var(--text-muted)]">
              Les données actuelles seront écrasées par celles du fichier. Cette action est irréversible.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter className="px-6 pb-6 gap-2">
            <button
              onClick={() => {
                setConfirmRestore(false);
                if (fileInputRef.current) {
                  fileInputRef.current.value = '';
                }
              }}
              className="flex-1 px-4 py-2.5 rounded-xl border border-[var(--border-subtle)] text-[var(--text-muted)] font-[family-name:var(--font-inter)] text-[12px] tracking-wider uppercase transition-all hover:border-[var(--text-muted)] hover:text-[var(--text-secondary)] active:scale-95"
            >
              Annuler
            </button>
            <button
              onClick={() => {
                fileInputRef.current?.click();
              }}
              className="flex-1 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[var(--gold-primary)] to-[var(--gold-light)] text-[var(--bg-primary)] font-[family-name:var(--font-inter)] text-[12px] font-semibold tracking-wider uppercase transition-all hover:scale-[1.02] active:scale-95"
            >
              Restaurer
            </button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
