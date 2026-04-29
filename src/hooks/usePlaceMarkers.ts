'use client';

import { useCallback } from 'react';
import { useLocalStorageState } from './useLocalStorageState';

export interface PlaceMarker {
  sectionId: string;
  color: 'gold' | 'cyan' | 'indigo';
  label: string;
}

const MARKERS_KEY = 'alchimie-place-markers';
const EMPTY_MARKERS: PlaceMarker[] = [];
const MAX_MARKERS = 3;

const MARKER_COLORS = ['gold', 'cyan', 'indigo'] as const;
const MARKER_CSS_COLORS: Record<PlaceMarker['color'], string> = {
  gold: 'var(--gold-primary)',
  cyan: 'var(--divine-cyan)',
  indigo: 'var(--mystic-indigo)',
};

export function usePlaceMarkers() {
  const [markers, setMarkers] = useLocalStorageState<PlaceMarker[]>(MARKERS_KEY, EMPTY_MARKERS);

  const getMarkersForSection = useCallback(
    (sectionId: string): PlaceMarker[] => {
      return markers.filter(m => m.sectionId === sectionId);
    },
    [markers],
  );

  const hasMarkerForSection = useCallback(
    (sectionId: string): boolean => {
      return markers.some(m => m.sectionId === sectionId);
    },
    [markers],
  );

  const canPlaceMarker = useCallback((): boolean => {
    return markers.length < MAX_MARKERS;
  }, [markers]);

  const placeMarker = useCallback(
    (sectionId: string, color: PlaceMarker['color'], label: string) => {
      setMarkers((prev) => {
        if (prev.length >= MAX_MARKERS) return prev;
        // Check if there's already a marker of this color on this section
        const exists = prev.some(m => m.sectionId === sectionId && m.color === color);
        if (exists) return prev;
        return [...prev, { sectionId, color, label }];
      });
    },
    [setMarkers],
  );

  const removeMarker = useCallback(
    (sectionId: string, color: PlaceMarker['color']) => {
      setMarkers((prev) => prev.filter(m => !(m.sectionId === sectionId && m.color === color)));
    },
    [setMarkers],
  );

  const getMarkerColor = useCallback(
    (color: PlaceMarker['color']): string => {
      return MARKER_CSS_COLORS[color];
    },
    [],
  );

  const getAvailableColors = useCallback(
    (sectionId: string): PlaceMarker['color'][] => {
      const existingColors = markers.filter(m => m.sectionId === sectionId).map(m => m.color);
      return MARKER_COLORS.filter(c => !existingColors.includes(c));
    },
    [markers],
  );

  return {
    markers,
    getMarkersForSection,
    hasMarkerForSection,
    canPlaceMarker,
    placeMarker,
    removeMarker,
    getMarkerColor,
    getAvailableColors,
  };
}
