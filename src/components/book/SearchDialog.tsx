'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { SearchIcon, X, BookOpen, Sparkles, Quote, GraduationCap, Languages } from 'lucide-react';
import {
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandSeparator,
} from '@/components/ui/command';
import { searchBook, type SearchEntry } from '@/lib/searchIndex';

interface SearchDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onNavigate: (sectionId: string) => void;
}

const typeLabels: Record<SearchEntry['type'], { label: string; icon: React.ReactNode }> = {
  title: { label: 'Titre', icon: <BookOpen className="size-3.5" /> },
  subtitle: { label: 'Section', icon: <BookOpen className="size-3.5" /> },
  arabic: { label: 'Verset', icon: <Languages className="size-3.5" /> },
  body: { label: 'Contenu', icon: <GraduationCap className="size-3.5" /> },
  quote: { label: 'Citation', icon: <Quote className="size-3.5" /> },
  glossary: { label: 'Glossaire', icon: <Sparkles className="size-3.5" /> },
};

function HighlightText({ text, query }: { text: string; query: string }) {
  if (!query || query.length < 2) return <>{text}</>;

  const normalizedText = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const normalizedQuery = query.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  const idx = normalizedText.indexOf(normalizedQuery);

  if (idx === -1) return <>{text}</>;

  return (
    <>
      {text.slice(0, idx)}
      <mark
        className="bg-[rgba(201,162,39,0.3)] text-[var(--gold-light)] rounded-sm px-0.5"
      >
        {text.slice(idx, idx + query.length)}
      </mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export default function SearchDialog({ open, onOpenChange, onNavigate }: SearchDialogProps) {
  const [query, setQuery] = useState('');

  const results = useMemo(() => searchBook(query), [query]);

  const groupedResults = useMemo(() => {
    const groups: Record<string, SearchEntry[]> = {};
    for (const r of results) {
      const key = r.sectionTitle;
      if (!groups[key]) groups[key] = [];
      groups[key].push(r);
    }
    return groups;
  }, [results]);

  const handleSelect = useCallback((sectionId: string) => {
    onNavigate(sectionId);
    onOpenChange(false);
    setQuery('');
  }, [onNavigate, onOpenChange]);

  // Reset query on close
  useEffect(() => {
    if (!open) {
      // Small delay to allow the closing animation
      const t = setTimeout(() => setQuery(''), 200);
      return () => clearTimeout(t);
    }
  }, [open]);

  return (
    <CommandDialog
      open={open}
      onOpenChange={(v) => {
        onOpenChange(v);
        if (!v) setQuery('');
      }}
      title="Rechercher dans le livre"
      description="Rechercher des sections, versets, citations..."
      className="sm:max-w-[600px]"
    >
      <CommandInput
        placeholder="Rechercher un verset, un nom divin, un concept..."
        value={query}
        onValueChange={setQuery}
        className="font-[family-name:var(--font-inter)] text-sm"
      />
      <CommandList className="max-h-[400px]">
        <CommandEmpty className="py-8 text-center">
          <p className="font-[family-name:var(--font-inter)] text-sm text-[var(--text-muted)]">
            {query.length < 2 ? (
              'Tapez au moins 2 caractères...'
            ) : (
              <>Aucun résultat pour « <span className="text-[var(--gold-primary)]">{query}</span> »</>
            )}
          </p>
        </CommandEmpty>

        {Object.entries(groupedResults).map(([sectionTitle, entries], groupIdx) => (
          <div key={sectionTitle}>
            {groupIdx > 0 && <CommandSeparator />}
            <CommandGroup heading={sectionTitle}>
              {entries.map((entry, i) => {
                const typeInfo = typeLabels[entry.type];
                const uniqueKey = `${entry.sectionId}-${entry.type}-${i}`;
                return (
                  <CommandItem
                    key={uniqueKey}
                    value={`${entry.sectionId}-${i}`}
                    onSelect={() => handleSelect(entry.sectionId)}
                    className="flex items-start gap-3 px-3 py-2.5 cursor-pointer"
                    style={{
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span className="mt-0.5 text-[var(--gold-primary)] opacity-60 flex-shrink-0">
                      {typeInfo.icon}
                    </span>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span
                          className="font-[family-name:var(--font-inter)] text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-[rgba(201,162,39,0.08)] text-[var(--text-muted)]"
                        >
                          {typeInfo.label}
                        </span>
                      </div>
                      <p className="font-[family-name:var(--font-cormorant)] text-sm leading-relaxed line-clamp-2">
                        <HighlightText text={entry.displayText} query={query} />
                      </p>
                      {entry.arabicText && (
                        <p className="arabic font-[family-name:var(--font-naskh)] text-xs text-[var(--gold-primary)] opacity-50 mt-0.5 truncate" dir="rtl">
                          {entry.arabicText}
                        </p>
                      )}
                    </div>
                  </CommandItem>
                );
              })}
            </CommandGroup>
          </div>
        ))}
      </CommandList>

      {results.length > 0 && (
        <div className="px-4 py-2 border-t border-[var(--border-subtle)]">
          <p className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)] tracking-wider">
            {results.length} résultat{results.length > 1 ? 's' : ''} trouvé{results.length > 1 ? 's' : ''}
          </p>
        </div>
      )}
    </CommandDialog>
  );
}
