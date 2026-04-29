'use client';

import { useState, useCallback } from 'react';
import { CloudRain, Waves, Moon, VolumeX } from 'lucide-react';
import { useLocalStorageState } from '@/hooks/useLocalStorageState';

const AMBIENT_MODES = [
  { key: 'silence', label: 'Silence', icon: VolumeX, tooltip: 'Silence' },
  { key: 'rain', label: 'Pluie', icon: CloudRain, tooltip: 'Pluie' },
  { key: 'ocean', label: 'Océan', icon: Waves, tooltip: 'Océan' },
  { key: 'night', label: 'Nuit', icon: Moon, tooltip: 'Nuit' },
] as const;

type AmbientMode = (typeof AMBIENT_MODES)[number]['key'];

const AMBIENT_KEY = 'alchimie-ambient-mode';
const DEFAULT_MODE: AmbientMode = 'silence';

export default function AmbientSoundToggle() {
  const [mode, setMode] = useLocalStorageState<AmbientMode>(AMBIENT_KEY, DEFAULT_MODE);

  const cycleMode = useCallback(() => {
    setMode((prev: AmbientMode) => {
      const currentIndex = AMBIENT_MODES.findIndex(m => m.key === prev);
      const nextIndex = (currentIndex + 1) % AMBIENT_MODES.length;
      return AMBIENT_MODES[nextIndex].key;
    });
  }, [setMode]);

  const currentMode = AMBIENT_MODES.find(m => m.key === mode) ?? AMBIENT_MODES[0];
  const Icon = currentMode.icon;
  const isActive = mode !== 'silence';

  return (
    <button
      onClick={cycleMode}
      className={`no-print fixed z-30 flex items-center gap-2 px-3 py-2.5 rounded-full transition-all duration-300 hover:scale-105 active:scale-95 ${
        isActive
          ? 'ambient-pulse'
          : ''
      }`}
      style={{
        bottom: 100,
        right: 24,
        background: isActive
          ? 'rgba(28, 33, 40, 0.92)'
          : 'rgba(28, 33, 40, 0.8)',
        border: `1px solid ${isActive ? 'var(--divine-cyan)' : 'var(--border-subtle)'}`,
        backdropFilter: 'blur(12px)',
        color: isActive ? 'var(--divine-cyan)' : 'var(--text-muted)',
        boxShadow: isActive
          ? '0 4px 20px rgba(0, 212, 255, 0.15), 0 0 0 1px rgba(0, 212, 255, 0.1)'
          : '0 4px 12px rgba(0, 0, 0, 0.3)',
      }}
      aria-label={`Son ambiant : ${currentMode.tooltip}`}
      title={currentMode.tooltip}
    >
      <Icon className="size-4" />
      <span className="font-[family-name:var(--font-inter)] text-[10px] tracking-wider uppercase hidden sm:inline">
        {currentMode.tooltip}
      </span>
    </button>
  );
}
