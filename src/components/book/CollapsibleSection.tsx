'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const COLLAPSE_KEY_PREFIX = 'alchimie-collapse-';

interface CollapsibleSectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  previewLines?: number; // number of direct children to show as preview (default: 2)
  defaultCollapsed?: boolean;
}

export default function CollapsibleSection({
  id,
  title,
  children,
  previewLines = 2,
  defaultCollapsed = false,
}: CollapsibleSectionProps) {
  const [isCollapsed, setIsCollapsed] = useState(() => {
    if (typeof window === 'undefined') return defaultCollapsed;
    try {
      const saved = localStorage.getItem(`${COLLAPSE_KEY_PREFIX}${id}`);
      if (saved !== null) return saved === 'true';
    } catch { /* ignore */ }
    return defaultCollapsed;
  });
  const [contentHeight, setContentHeight] = useState(0);
  const [previewHeight, setPreviewHeight] = useState(0);
  const contentRef = useRef<HTMLDivElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);

  // Save state to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem(`${COLLAPSE_KEY_PREFIX}${id}`, String(isCollapsed));
    } catch { /* ignore */ }
  }, [isCollapsed, id]);

  // Measure content height on mount and children change
  useEffect(() => {
    const measure = () => {
      if (contentRef.current) {
        setContentHeight(contentRef.current.scrollHeight);
      }
      if (previewRef.current) {
        setPreviewHeight(previewRef.current.scrollHeight);
      }
    };
    measure();
    // Re-measure after layout settles
    const t = setTimeout(measure, 100);
    return () => clearTimeout(t);
  }, [children]);

  const toggle = useCallback(() => {
    setIsCollapsed(prev => !prev);
  }, []);

  // Get child elements as array
  const childArray = Array.isArray(children) ? children : [children];
  const previewChildren = childArray.slice(0, previewLines);
  const remainingChildren = childArray.slice(previewLines);

  const hasOverflow = childArray.length > previewLines;

  return (
    <div className="collapsible-section">
      {/* Toggle button */}
      {hasOverflow && (
        <button
          onClick={toggle}
          className="flex items-center gap-2 mb-4 group cursor-pointer w-full text-left"
          aria-expanded={!isCollapsed}
          aria-controls={`collapsible-content-${id}`}
        >
          <span className="font-[family-name:var(--font-inter)] text-[11px] text-[var(--text-muted)] uppercase tracking-wider group-hover:text-[var(--gold-primary)] transition-colors">
            {title}
          </span>
          <span className="text-[var(--text-muted)] group-hover:text-[var(--gold-primary)] transition-colors ml-auto">
            {isCollapsed ? (
              <ChevronDown className="size-3.5" />
            ) : (
              <ChevronUp className="size-3.5" />
            )}
          </span>
        </button>
      )}

      {/* Content */}
      <div id={`collapsible-content-${id}`}>
        {/* Preview (always visible) */}
        <div ref={previewRef}>
          {previewChildren}
        </div>

        {/* Collapsible content */}
        {hasOverflow && (
          <div
            style={{
              maxHeight: isCollapsed ? '0px' : `${Math.max(contentHeight - previewHeight, 0)}px`,
              overflow: 'hidden',
              transition: 'max-height 0.4s ease-in-out, opacity 0.3s ease-in-out',
              opacity: isCollapsed ? 0 : 1,
            }}
            ref={contentRef}
          >
            {remainingChildren}
          </div>
        )}

        {/* Show more / less button */}
        {hasOverflow && (
          <div className="mt-4 text-center">
            <button
              onClick={toggle}
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-[var(--border-subtle)] text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:border-[var(--gold-primary)] font-[family-name:var(--font-inter)] text-[11px] tracking-wider uppercase transition-all duration-300 hover:shadow-[0_0_15px_rgba(201,162,39,0.1)]"
            >
              {isCollapsed ? (
                <>
                  <ChevronDown className="size-3.5" />
                  Voir plus
                </>
              ) : (
                <>
                  <ChevronUp className="size-3.5" />
                  Voir moins
                </>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
