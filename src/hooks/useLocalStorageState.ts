'use client';

import { useSyncExternalStore, useCallback } from 'react';

// Module-level cache for stable references across renders
const cacheStore = new Map<string, { raw: string | null; parsed: unknown; default: unknown }>();

function getCacheEntry<T>(key: string, defaultValue: T) {
  if (!cacheStore.has(key)) {
    cacheStore.set(key, { raw: null, parsed: defaultValue, default: defaultValue });
  }
  return cacheStore.get(key)!;
}

/**
 * SSR-safe localStorage state hook using useSyncExternalStore.
 * Avoids hydration mismatches by returning defaultValue on server.
 * Provides stable references via module-level caching.
 */
export function useLocalStorageState<T>(
  key: string,
  defaultValue: T,
): [T, (value: T | ((prev: T) => T)) => void] {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const storageHandler = (e: StorageEvent) => {
        if (e.key === key || e.key === null) onStoreChange();
      };
      const customHandler = () => onStoreChange();
      window.addEventListener('storage', storageHandler);
      window.addEventListener(`ls-sync-${key}`, customHandler);
      return () => {
        window.removeEventListener('storage', storageHandler);
        window.removeEventListener(`ls-sync-${key}`, customHandler);
      };
    },
    [key],
  );

  const getSnapshot = useCallback((): T => {
    try {
      const cache = getCacheEntry(key, defaultValue);
      const raw = localStorage.getItem(key);
      if (raw !== cache.raw) {
        cache.raw = raw;
        cache.parsed = raw !== null ? (JSON.parse(raw) as T) : defaultValue;
      }
      return cache.parsed as T;
    } catch {
      return defaultValue;
    }
  }, [key, defaultValue]);

  const getServerSnapshot = useCallback((): T => {
    return defaultValue;
  }, [key, defaultValue]);

  const value = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const setValue = useCallback(
    (newValue: T | ((prev: T) => T)) => {
      try {
        const current = getSnapshot();
        const resolved =
          typeof newValue === 'function'
            ? (newValue as (prev: T) => T)(current)
            : newValue;
        const serialized = JSON.stringify(resolved);
        localStorage.setItem(key, serialized);

        const cache = getCacheEntry(key, defaultValue);
        cache.raw = serialized;
        cache.parsed = resolved;

        window.dispatchEvent(new Event(`ls-sync-${key}`));
      } catch {
        // Ignore write errors
      }
    },
    [key, defaultValue, getSnapshot],
  );

  return [value, setValue];
}
