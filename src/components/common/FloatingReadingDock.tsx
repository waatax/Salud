import React, { useState, useEffect } from 'react';
import { ArrowUp, Type, Bookmark, Palette } from 'lucide-react';
import { useFontSize } from '../../context/FontSizeContext';
import { useModal } from '../../context/ModalContext';
import { useBookmarks } from '../../hooks/useBookmarks';
import { useTheme, THEME_OPTIONS, ThemeId } from '../../context/ThemeContext';

interface Props {
  isDark?: boolean;
  onToggleTheme?: () => void;
}

/**
 * FloatingReadingDock — ergonomic reading assistant for mobile and desktop.
 * Floats at bottom-right after scrolling. Below 2xl only back-to-top shows: the other three already
 * live in the sticky header and would otherwise cover the reading column. Offers 1-tap font size
 * cycling, theme palette switching (暗色/藍青/棕色/粉色/森林綠), and smooth scroll back to top.
 */
export const FloatingReadingDock: React.FC<Props> = () => {
  const [show, setShow] = useState(false);
  const { cycleFontSize, fontSizeLabel } = useFontSize();
  const { openModal } = useModal();
  const { bookmarks } = useBookmarks();
  const { theme, setTheme } = useTheme();

  const currentTheme = THEME_OPTIONS.find((t) => t.id === theme) ?? THEME_OPTIONS[0];

  const cycleTheme = () => {
    const order: ThemeId[] = ['light', 'dark', 'ocean', 'earth', 'blossom'];
    const next = order[(order.indexOf(theme) + 1) % order.length];
    setTheme(next);
  };

  useEffect(() => {
    const onScroll = () => setShow((window.scrollY || document.documentElement.scrollTop) > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <div
      data-print-hide
      className="fixed right-3 sm:right-6 bottom-[calc(5.75rem+env(safe-area-inset-bottom,0px))] sm:bottom-24 lg:bottom-8 z-30 flex flex-col items-center gap-2 animate-fade-in"
      role="region"
      aria-label="快速閱讀工具"
    >
      <button
        onClick={() => openModal('backpack')}
        className="relative hidden 2xl:flex w-11 h-11 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-md items-center justify-center hover:text-amber-600 dark:hover:text-amber-400 backdrop-blur-md btn-tactile"
        title="我的健康背包與收藏"
        aria-label="我的健康背包與收藏"
      >
        <Bookmark className="w-4 h-4 sm:w-5 sm:h-5 text-amber-500" aria-hidden="true" />
        {bookmarks.length > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-white font-mono text-[0.6875rem] flex items-center justify-center font-bold">
            {bookmarks.length > 9 ? '9+' : bookmarks.length}
          </span>
        )}
      </button>

      <button
        onClick={cycleFontSize}
        className="hidden 2xl:flex w-11 h-11 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-md items-center justify-center hover:text-emerald-700 dark:hover:text-emerald-400 backdrop-blur-md btn-tactile"
        title={`調整字級大小（當前：${fontSizeLabel}）`}
        aria-label={`調整字級大小，當前：${fontSizeLabel}`}
      >
        <Type className="w-4 h-4 sm:w-5 sm:h-5 text-nature-sky-600 dark:text-nature-sky-400" aria-hidden="true" />
      </button>

      <button
        onClick={cycleTheme}
        className="hidden 2xl:flex w-11 h-11 rounded-full bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-md items-center justify-center hover:text-emerald-700 dark:hover:text-emerald-400 backdrop-blur-md btn-tactile"
        title={`切換配色主題（當前：${currentTheme.label}，點擊切換：森夜暗色／藍青／大地棕／櫻花粉／靜葉綠）`}
        aria-label={`切換配色主題，當前：${currentTheme.label}`}
      >
        <Palette className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
      </button>

      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="w-9 h-9 sm:w-11 sm:h-11 rounded-full bg-white/85 dark:bg-slate-900/85 opacity-85 hover:opacity-100 border border-slate-200/90 dark:border-slate-700 text-slate-700 dark:text-slate-200 shadow-md flex items-center justify-center hover:text-emerald-700 dark:hover:text-emerald-400 backdrop-blur-md transition-opacity btn-tactile"
        title="回到頂部"
        aria-label="回到頂部"
      >
        <ArrowUp className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
      </button>
    </div>
  );
};
