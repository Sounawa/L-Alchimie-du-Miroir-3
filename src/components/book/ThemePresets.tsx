'use client';

import { useEffect } from 'react';
import { useLocalStorageState } from '@/hooks/useLocalStorageState';
import { Palette, Check } from 'lucide-react';

export interface ThemePreset {
  key: string;
  name: string;
  description: string;
  cssClass: string;
  variables: {
    '--bg-primary': string;
    '--bg-secondary': string;
    '--bg-card': string;
    '--bg-elevated': string;
    '--text-primary': string;
    '--text-secondary': string;
    '--text-muted': string;
    '--gold-primary': string;
    '--gold-light': string;
    '--gold-dark': string;
    '--mystic-indigo': string;
    '--divine-cyan': string;
    '--danger-rose': string;
    '--success-sage': string;
    '--border-subtle': string;
    '--border-glow': string;
    '--shadow-deep': string;
    '--shadow-gold': string;
  };
  swatches: string[];
}

const THEME_PRESETS: ThemePreset[] = [
  {
    key: 'sombre-mystique',
    name: 'Sombre Mystique',
    description: 'Le thème sombre par défaut avec des accents dorés',
    cssClass: 'theme-sombre-mystique',
    swatches: ['#0D1117', '#C9A227', '#4A1C6B', '#00D4FF'],
    variables: {
      '--bg-primary': '#0D1117',
      '--bg-secondary': '#161B22',
      '--bg-card': '#1C2128',
      '--bg-elevated': '#21262D',
      '--text-primary': '#F5F0E1',
      '--text-secondary': '#C9D1C9',
      '--text-muted': '#8B949E',
      '--gold-primary': '#C9A227',
      '--gold-light': '#D4AF37',
      '--gold-dark': '#8B6914',
      '--mystic-indigo': '#4A1C6B',
      '--divine-cyan': '#00D4FF',
      '--danger-rose': '#B5838D',
      '--success-sage': '#56D364',
      '--border-subtle': 'rgba(201,162,39,0.15)',
      '--border-glow': 'rgba(201,162,39,0.3)',
      '--shadow-deep': '0 10px 40px rgba(0,0,0,0.5)',
      '--shadow-gold': '0 0 30px rgba(201,162,39,0.15)',
    },
  },
  {
    key: 'clair-parchemin',
    name: 'Clair Parchemin',
    description: 'Un thème clair rappelant le parchemin ancien',
    cssClass: 'theme-clair-parchemin',
    swatches: ['#FDF8F0', '#9B7B2C', '#5B2D8E', '#3D8B4F'],
    variables: {
      '--bg-primary': '#FDF8F0',
      '--bg-secondary': '#F5EDE0',
      '--bg-card': '#FFFBF5',
      '--bg-elevated': '#F0E6D6',
      '--text-primary': '#2C1810',
      '--text-secondary': '#4A3728',
      '--text-muted': '#8B7355',
      '--gold-primary': '#9B7B2C',
      '--gold-light': '#B8972F',
      '--gold-dark': '#6B5419',
      '--mystic-indigo': '#5B2D8E',
      '--divine-cyan': '#0A7EA4',
      '--danger-rose': '#A0525F',
      '--success-sage': '#3D8B4F',
      '--border-subtle': 'rgba(155,123,44,0.18)',
      '--border-glow': 'rgba(155,123,44,0.35)',
      '--shadow-deep': '0 10px 40px rgba(44,24,16,0.12)',
      '--shadow-gold': '0 0 30px rgba(155,123,44,0.12)',
    },
  },
  {
    key: 'nuit-etoilee',
    name: 'Nuit Étoilée',
    description: 'Un bleu profond comme un ciel nocturne avec des étoiles argentées',
    cssClass: 'theme-nuit-etoilee',
    swatches: ['#070B1A', '#A8B8D8', '#1A2744', '#C0C8E0'],
    variables: {
      '--bg-primary': '#070B1A',
      '--bg-secondary': '#0D1326',
      '--bg-card': '#111A33',
      '--bg-elevated': '#162040',
      '--text-primary': '#E8ECF5',
      '--text-secondary': '#B0BCDA',
      '--text-muted': '#6B7BA0',
      '--gold-primary': '#A8B8D8',
      '--gold-light': '#C0C8E0',
      '--gold-dark': '#5A6A90',
      '--mystic-indigo': '#1A2744',
      '--divine-cyan': '#7AACDE',
      '--danger-rose': '#B5838D',
      '--success-sage': '#6AB07A',
      '--border-subtle': 'rgba(168,184,216,0.12)',
      '--border-glow': 'rgba(168,184,216,0.25)',
      '--shadow-deep': '0 10px 40px rgba(0,0,0,0.6)',
      '--shadow-gold': '0 0 30px rgba(168,184,216,0.1)',
    },
  },
  {
    key: 'aube-doree',
    name: 'Aube Dorée',
    description: 'Les teintes chaudes du lever du soleil',
    cssClass: 'theme-aube-doree',
    swatches: ['#1A1008', '#E8A840', '#C4652A', '#F0D080'],
    variables: {
      '--bg-primary': '#1A1008',
      '--bg-secondary': '#241A0E',
      '--bg-card': '#2D2010',
      '--bg-elevated': '#382814',
      '--text-primary': '#F5E6D0',
      '--text-secondary': '#D4C0A0',
      '--text-muted': '#8A7A60',
      '--gold-primary': '#E8A840',
      '--gold-light': '#F0D080',
      '--gold-dark': '#A07020',
      '--mystic-indigo': '#5A3A20',
      '--divine-cyan': '#D4A060',
      '--danger-rose': '#C4652A',
      '--success-sage': '#8AB060',
      '--border-subtle': 'rgba(232,168,64,0.15)',
      '--border-glow': 'rgba(232,168,64,0.3)',
      '--shadow-deep': '0 10px 40px rgba(0,0,0,0.5)',
      '--shadow-gold': '0 0 30px rgba(232,168,64,0.15)',
    },
  },
  {
    key: 'foret-profonde',
    name: 'Forêt Profonde',
    description: 'Les verts profonds de la forêt ancienne avec des accents dorés',
    cssClass: 'theme-foret-profonde',
    swatches: ['#0A140A', '#8AB060', '#2A4A20', '#D4AF37'],
    variables: {
      '--bg-primary': '#0A140A',
      '--bg-secondary': '#0F1E0F',
      '--bg-card': '#142814',
      '--bg-elevated': '#1A321A',
      '--text-primary': '#E0EED0',
      '--text-secondary': '#B8D0A0',
      '--text-muted': '#6A8A5A',
      '--gold-primary': '#D4AF37',
      '--gold-light': '#E0C860',
      '--gold-dark': '#8A7020',
      '--mystic-indigo': '#2A4A20',
      '--divine-cyan': '#60A870',
      '--danger-rose': '#B57060',
      '--success-sage': '#6AB060',
      '--border-subtle': 'rgba(138,176,96,0.15)',
      '--border-glow': 'rgba(138,176,96,0.3)',
      '--shadow-deep': '0 10px 40px rgba(0,0,0,0.5)',
      '--shadow-gold': '0 0 30px rgba(138,176,96,0.1)',
    },
  },
];

const THEME_PRESET_KEY = 'alchimie-theme-preset';
const DEFAULT_PRESET_KEY = 'sombre-mystique';

export function useThemePresets() {
  const [presetKey, setPresetKey] = useLocalStorageState<string>(THEME_PRESET_KEY, DEFAULT_PRESET_KEY);

  const currentPreset = THEME_PRESETS.find(p => p.key === presetKey) ?? THEME_PRESETS[0];

  const applyThemePreset = (preset: ThemePreset) => {
    const root = document.documentElement;
    // Remove all preset classes
    THEME_PRESETS.forEach(p => root.classList.remove(p.cssClass));
    // Remove standard theme classes
    root.classList.remove('theme-dark', 'theme-light');
    // Add new preset class
    root.classList.add(preset.cssClass);
    // Apply CSS variables
    Object.entries(preset.variables).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  };

  useEffect(() => {
    applyThemePreset(currentPreset);
  }, [currentPreset]);

  const setThemePreset = (key: string) => {
    setPresetKey(key);
  };

  return {
    presetKey,
    currentPreset,
    allPresets: THEME_PRESETS,
    setThemePreset,
  };
}

export { THEME_PRESETS, ThemePreset };
export default function ThemePresets({
  presetKey,
  currentPreset,
  allPresets,
  setThemePreset,
  isOpen,
  onOpenChange,
}: {
  presetKey: string;
  currentPreset: ThemePreset;
  allPresets: ThemePreset[];
  setThemePreset: (key: string) => void;
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  return (
    <div className="relative">
      {/* Trigger button */}
      <button
        onClick={() => onOpenChange(!isOpen)}
        className="p-1.5 rounded-md transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
        aria-label="Thèmes de couleur"
        title="Thèmes de couleur"
      >
        <Palette className="size-4" />
      </button>

      {/* Dropdown panel */}
      {isOpen && (
        <>
          {/* Backdrop */}
          <div
            className="fixed inset-0 z-40"
            onClick={() => onOpenChange(false)}
          />
          {/* Panel */}
          <div
            className="absolute right-0 top-full mt-1 z-50 w-[280px] rounded-xl border border-[var(--border-subtle)] shadow-[0_10px_40px_rgba(0,0,0,0.4)] overflow-hidden"
            style={{
              background: 'var(--bg-secondary)',
              backdropFilter: 'blur(12px)',
            }}
          >
            <div className="px-4 py-3 border-b border-[var(--border-subtle)]">
              <p className="font-[family-name:var(--font-inter)] text-xs font-semibold text-[var(--text-secondary)] tracking-wider uppercase">
                Thèmes de couleur
              </p>
            </div>
            <div className="py-2 max-h-[320px] overflow-y-auto">
              {allPresets.map((preset) => (
                <button
                  key={preset.key}
                  onClick={() => setThemePreset(preset.key)}
                  className="w-full flex items-start gap-3 px-4 py-3 transition-colors hover:bg-[rgba(201,162,39,0.06)] text-left"
                >
                  {/* Swatches */}
                  <div className="flex gap-1.5 mt-0.5 flex-shrink-0">
                    {preset.swatches.map((color, i) => (
                      <span
                        key={i}
                        className="w-5 h-5 rounded-full border border-[var(--border-subtle)]"
                        style={{ backgroundColor: color }}
                      />
                    ))}
                  </div>
                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="font-[family-name:var(--font-inter)] text-xs font-medium text-[var(--text-primary)]">
                        {preset.name}
                      </p>
                      {presetKey === preset.key && (
                        <Check className="size-3 text-[var(--gold-primary)] flex-shrink-0" />
                      )}
                    </div>
                    <p className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)] mt-0.5 leading-relaxed">
                      {preset.description}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
