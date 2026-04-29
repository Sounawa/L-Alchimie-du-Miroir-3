'use client';

import { useState, useEffect, useCallback, useSyncExternalStore } from 'react';
import { RefreshCw, BookOpen, Share2 } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

interface Verse {
  arabic?: string;
  french: string;
  source: string;
}

const verses: Verse[] = [
  {
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    french: 'N\'est-ce point par le rappel d\'Allah que les cœurs se tranquillisent ?',
    source: 'Coran 13:28',
  },
  {
    arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    french: 'Certes, avec la difficulté vient la facilité.',
    source: 'Coran 94:6',
  },
  {
    arabic: 'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا ۝ وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ',
    french: 'Et quiconque craint Allah, Il lui donnera une issue. Et lui accordera Ses dons par des moyens qu\'il ne soupçonnait pas.',
    source: 'Coran 65:2-3',
  },
  {
    arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ',
    french: 'Souvenez-vous de Moi, Je me souviendrai de vous. Soyez reconnaissants envers Moi et ne Me reniez pas.',
    source: 'Coran 2:152',
  },
  {
    arabic: 'وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ',
    french: 'Ton Seigneur t\'accordera sûrement [ Ses faveurs ] et tu seras satisfait.',
    source: 'Coran 93:5',
  },
  {
    arabic: 'قُلْ يَا عِبَادِيَ الَّذِينَ أَسْرَفُوا عَلَىٰ أَنفُسِهِمْ لَا تَقْنَطُوا مِن رَّحْمَةِ اللَّهِ',
    french: 'Dis : Ô Mes serviteurs qui avez commis des excès à votre propre détriment, ne désespérez pas de la miséricorde d\'Allah.',
    source: 'Coran 39:53',
  },
  {
    arabic: 'وَنَحْنُ أَقْرَبُ إِلَيْهِ مِنْ حَبْلِ الْوَرِيدِ',
    french: 'Et Nous sommes plus près de lui que sa veine jugulaire.',
    source: 'Coran 50:16',
  },
  {
    arabic: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ',
    french: 'Ô Allah, Tu es la Paix et de Toi vient la paix.',
    source: 'Hadith — Sahih Muslim',
  },
  {
    arabic: 'وَمَنْ يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ',
    french: 'Et quiconque place sa confiance en Allah, Il lui suffit.',
    source: 'Coran 65:3',
  },
  {
    french: 'Celui qui connaît son âme connaît son Seigneur. Et celui qui connaît son Seigneur, son âme se dissout en Lui.',
    source: 'Sagesse soufie',
  },
  {
    french: 'La patience est la clé de la délivrance. Ne te précipite pas dans le chemin — chaque pas compté est un pas béni.',
    source: 'Sagesse spirituelle',
  },
  {
    arabic: 'وَلِلَّهِ الْأَسْمَاءُ الْحُسْنَىٰ فَادْعُوهُ بِهَا',
    french: 'C\'est à Allah qu\'appartiennent les plus beaux noms. Invoquez-Le par eux.',
    source: 'Coran 7:180',
  },
  {
    arabic: 'كُلُّ مَنْ عَلَيْهَا فَانٍ ۝ وَيَبْقَىٰ وَجْهُ رَبِّكَ ذُو الْجَلَالِ وَالْإِكْرَامِ',
    french: 'Tout ce qui se trouve sur la terre est périssable. Seul subsiste le Visage de ton Seigneur, plein de majesté et de noblesse.',
    source: 'Coran 55:26-27',
  },
  {
    french: 'Le dhikr du cœur est plus grand que le dhikr de la langue. Quand le cœur se souvient, tout l\'être se souvient.',
    source: "Ibn Ata'llah",
  },
  {
    french: 'La meilleure adoration est celle qui est accomplie avec constance, même si elle est petite.',
    source: 'Hadith — Sahih al-Bukhari',
  },
  {
    arabic: 'إِنَّ الصَّلَاةَ كَانَتْ عَلَى الْمُؤْمِنِينَ كِتَابًا مَّوْقُوتًا',
    french: 'La prière a certes été prescrite aux croyants à des moments déterminés.',
    source: 'Coran 4:103',
  },
  {
    french: 'Quand tu tournes ton regard vers l\'intérieur, tu verras que le chemin est déjà tracé. Il suffit de marcher avec sincérité.',
    source: 'Sagesse spirituelle',
  },
  {
    arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي ۝ وَيَسِّرْ لِي أَمْرِي',
    french: 'Seigneur, ouvre-moi ma poitrine. Et facilite ma mission.',
    source: 'Coran 20:25-26',
  },
];

function getDayOfYear(): number {
  const now = new Date();
  const start = new Date(now.getFullYear(), 0, 0);
  const diff = now.getTime() - start.getTime();
  return Math.floor(diff / (1000 * 60 * 60 * 24));
}

function fallbackCopy(text: string, toast: ReturnType<typeof useToast>['toast']) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    toast({
      title: 'Citation copiée !',
      description: 'La citation a été copiée dans le presse-papiers.',
    });
  } catch {
    toast({
      title: 'Erreur',
      description: 'Impossible de copier la citation.',
      variant: 'destructive',
    });
  }
}

// No-op subscribe for useSyncExternalStore (no external subscription needed)
const noopSubscribe = () => () => {};

export default function DailyInspiration() {
  // SSR-safe: server returns 0, client returns day-based index
  const dailyIndex = useSyncExternalStore(
    noopSubscribe,
    () => getDayOfYear() % verses.length,
    () => 0,
  );
  const [currentIndex, setCurrentIndex] = useState(dailyIndex);
  const [isAnimating, setIsAnimating] = useState(false);

  // Sync to daily verse after mount (client-only)
  useEffect(() => {
    setCurrentIndex(dailyIndex);
  }, [dailyIndex]);

  const verse = verses[currentIndex];

  const { toast } = useToast();

  const shareQuote = useCallback(() => {
    const parts = [];
    if (verse.arabic) parts.push(verse.arabic);
    parts.push(`« ${verse.french} »`);
    parts.push(`— ${verse.source}`);
    const text = parts.join('\n');

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        toast({
          title: 'Citation copiée !',
          description: 'La citation a été copiée dans le presse-papiers.',
        });
      }).catch(() => {
        fallbackCopy(text, toast);
      });
    } else {
      fallbackCopy(text, toast);
    }
  }, [verse, toast]);

  const refresh = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => {
      let next: number;
      do {
        next = Math.floor(Math.random() * verses.length);
      } while (next === currentIndex && verses.length > 1);
      setCurrentIndex(next);
      setIsAnimating(false);
    }, 300);
  }, [currentIndex]);

  return (
    <div
      className="max-w-[960px] mx-auto px-4 mb-4 no-print"
    >
      <div
        className="relative rounded-xl border border-[var(--border-subtle)] overflow-hidden"
        style={{
          background: 'linear-gradient(135deg, rgba(77,28,107,0.12) 0%, rgba(201,162,39,0.06) 50%, rgba(0,212,255,0.04) 100%)',
          transition: 'opacity 0.3s ease-in-out',
          opacity: isAnimating ? 0 : 1,
        }}
      >
        {/* Decorative top accent */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[var(--mystic-indigo)] via-[var(--gold-primary)] to-[var(--divine-cyan)]" />

        <div className="px-5 py-4 md:px-6 md:py-5">
          {/* Header row */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <BookOpen className="size-4 text-[var(--gold-primary)] opacity-70" />
              <span className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)] uppercase tracking-[2px]">
                Inspiration du jour
              </span>
            </div>
            <div className="flex items-center gap-1">
              <button
                onClick={shareQuote}
                className="p-1.5 rounded-lg transition-colors text-[var(--text-muted)] hover:text-[var(--gold-primary)] hover:bg-[rgba(201,162,39,0.08)]"
                aria-label="Copier la citation"
                title="Copier"
              >
                <Share2 className="size-3.5" />
              </button>
              <button
                onClick={refresh}
                className="daily-refresh-btn p-1.5 rounded-lg text-[var(--text-muted)]"
                aria-label="Voir une autre citation"
                title="Autre citation"
              >
                <RefreshCw className="size-3.5" />
              </button>
            </div>
          </div>

          {/* Arabic verse */}
          {verse.arabic && (
            <p
              className="arabic font-[family-name:var(--font-naskh)] rtl text-center text-[22px] md:text-[26px] text-[var(--gold-light)] mb-3 leading-[1.9] daily-inspiration-arabic"
              dir="rtl"
              style={{ textShadow: '0 0 20px rgba(212,175,55,0.1)' }}
            >
              {verse.arabic}
            </p>
          )}

          {/* French translation */}
          <p className="font-[family-name:var(--font-cormorant)] text-[15px] md:text-[16px] text-[var(--text-secondary)] text-center leading-relaxed italic">
            « {verse.french} »
          </p>

          {/* Source */}
          <p className="font-[family-name:var(--font-inter)] text-[10px] text-[var(--text-muted)] text-center mt-2 tracking-wider uppercase">
            — {verse.source}
          </p>
        </div>
      </div>
    </div>
  );
}
