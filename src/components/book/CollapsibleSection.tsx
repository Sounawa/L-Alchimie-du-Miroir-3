'use client';

import { useMemo, useCallback, useSyncExternalStore } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const COLLAPSE_KEY_PREFIX = 'alchimie-collapse-';

interface CollapsibleSectionProps {
  id: string;
  title: string;
  children: React.ReactNode;
  previewLines?: number;
  defaultCollapsed?: boolean;
}

/* ── Create a collapse store for a given key ── */
function createCollapseStore(key: string, defaultCollapsed: boolean) {
  let listeners: Array<() => void> = [];

  function subscribe(cb: () => void) {
    listeners.push(cb);
    return () => { listeners = listeners.filter(l => l !== cb); };
  }

  function getSnapshot(): boolean {
    try {
      const saved = localStorage.getItem(key);
      if (saved !== null) return saved === 'true';
    } catch { /* ignore */ }
    return defaultCollapsed;
  }

  function getServerSnapshot(): boolean {
    return defaultCollapsed; // match client initial value to prevent hydration mismatch
  }

  function toggle() {
    try { localStorage.setItem(key, String(!getSnapshot())); } catch { /* ignore */ }
    listeners.forEach(l => l());
  }

  return { subscribe, getSnapshot, getServerSnapshot, toggle };
}

/* ── Height observer store using ResizeObserver ── */
function createHeightStore() {
  let listeners: Array<() => void> = [];
  let height = 0;
  let observer: ResizeObserver | null = null;
  let el: HTMLElement | null = null;

  function subscribe(cb: () => void) {
    listeners.push(cb);
    return () => { listeners = listeners.filter(l => l !== cb); };
  }

  function getSnapshot() { return height; }
  function getServerSnapshot() { return 0; }

  function observe(element: HTMLElement | null) {
    if (observer && el) observer.unobserve(el);
    el = element;
    if (!el) return;
    observer = new ResizeObserver(() => {
      height = el ? el.scrollHeight : 0;
      listeners.forEach(l => l());
    });
    observer.observe(el);
    height = el.scrollHeight;
  }

  function disconnect() {
    if (observer && el) observer.unobserve(el);
    observer = null;
    el = null;
  }

  return { subscribe, getSnapshot, getServerSnapshot, observe, disconnect };
}

export default function CollapsibleSection({
  id,
  title,
  children,
  previewLines = 2,
  defaultCollapsed = false,
}: CollapsibleSectionProps) {
  const key = `${COLLAPSE_KEY_PREFIX}${id}`;

  const collapseStore = useMemo(
    () => createCollapseStore(key, defaultCollapsed),
    [key, defaultCollapsed]
  );

  const isCollapsed = useSyncExternalStore(
    collapseStore.subscribe,
    collapseStore.getSnapshot,
    collapseStore.getServerSnapshot
  );

  const toggle = useCallback(() => {
    collapseStore.toggle();
  }, [collapseStore]);

  // Height stores for animation
  const contentHeightStore = useMemo(() => createHeightStore(), []);
  const previewHeightStore = useMemo(() => createHeightStore(), []);

  const contentHeight = useSyncExternalStore(
    contentHeightStore.subscribe,
    contentHeightStore.getSnapshot,
    contentHeightStore.getServerSnapshot
  );

  const previewHeight = useSyncExternalStore(
    previewHeightStore.subscribe,
    previewHeightStore.getSnapshot,
    previewHeightStore.getServerSnapshot
  );

  const observeContent = useCallback((el: HTMLElement | null) => {
    contentHeightStore.observe(el);
  }, [contentHeightStore]);

  const observePreview = useCallback((el: HTMLElement | null) => {
    previewHeightStore.observe(el);
  }, [previewHeightStore]);

  // Get child elements as array
  const childArray = Array.isArray(children) ? children : [children];
  const previewChildren = childArray.slice(0, previewLines);
  const remainingChildren = childArray.slice(previewLines);

  const hasOverflow = childArray.length > previewLines;
  const animatedMaxHeight = Math.max(contentHeight - previewHeight, 0);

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
        <div ref={observePreview}>
          {previewChildren}
        </div>

        {/* Collapsible content */}
        {hasOverflow && (
          <div
            ref={observeContent}
            style={{
              maxHeight: isCollapsed ? '0px' : `${animatedMaxHeight}px`,
              overflow: 'hidden',
              transition: animatedMaxHeight > 0
                ? 'max-height 0.4s ease-in-out, opacity 0.3s ease-in-out'
                : 'none',
              opacity: isCollapsed ? 0 : 1,
            }}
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
