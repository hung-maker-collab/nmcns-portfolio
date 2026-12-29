import { useEffect, useState } from 'react';
import type { PageId } from '../types/portfolio';
import { playBeep } from '../utils/storage';

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'about', label: 'Giới thiệu' },
  { id: 'projects', label: 'Dự án' },
  { id: 'reflection', label: 'Tổng kết' },
];

export function Navbar({
  activePage,
  showCover,
  soundEnabled,
  onNavigate,
  onShowCover,
}: {
  activePage: PageId;
  showCover: boolean;
  soundEnabled: boolean;
  onNavigate: (page: PageId) => void;
  onShowCover: () => void;
}) {
  const [scrollPct, setScrollPct] = useState(0);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(doc.scrollHeight - window.innerHeight, 0);
      setScrollPct(maxScroll > 4 ? Math.min((window.scrollY / maxScroll) * 100, 100) : 0);
    };
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [activePage, showCover]);

  return (
    <header className="no-print sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-[#DCE4F7]">
      <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between md:h-15 md:gap-8">
          {/* Brand + University Logos Row */}
          <div className="h-12 md:h-auto flex items-center justify-between md:justify-start gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => {
                playBeep(soundEnabled, 'select');
                onShowCover();
              }}
              className="font-display text-lg sm:text-xl font-bold tracking-wide y2k-gradient-text whitespace-nowrap shrink-0 cursor-pointer transition-transform duration-200 hover:scale-[1.03] active:scale-[0.98]"
            >
              Digital Portfolio
            </button>

            <span aria-hidden="true" className="hidden md:block h-6 w-px bg-[#CBD5E1] shrink-0" />

            <button
              type="button"
              onClick={() => {
                playBeep(soundEnabled, 'select');
                onShowCover();
              }}
              aria-label="Trường Đại học Ngoại ngữ – ĐHQGHN"
              className="flex items-center gap-2 sm:gap-2.5 shrink-0 cursor-pointer transition-transform duration-200 hover:scale-[1.04]"
            >
              <img
                src="/assets/logos/ulis-original.png"
                alt="Logo Trường Đại học Ngoại ngữ (ULIS)"
                className="h-7 sm:h-8 w-7 sm:w-8 rounded-md object-cover shadow-2xs"
              />
              <span className="inline-flex items-center rounded-md dark:bg-white/95 dark:px-1.5 dark:py-0.5 dark:shadow-xs transition-colors">
                <img
                  src="/assets/logos/vnu-transparent.png"
                  alt="Logo Đại học Quốc gia Hà Nội (VNU)"
                  className="h-5.5 sm:h-6.5 w-auto object-contain"
                />
              </span>
            </button>
          </div>

          {/* Primary Navigation Links */}
          <nav
            aria-label="Điều hướng chính"
            className="flex items-center justify-center md:justify-end gap-6 sm:gap-8 py-2 md:py-0 border-t border-[#EEF2FF] md:border-t-0 shrink-0"
          >
            {NAV_ITEMS.map((item) => {
              const isActive =
                !showCover &&
                (activePage === item.id || (item.id === 'about' && activePage === 'skills'));
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    playBeep(soundEnabled, 'select');
                    onNavigate(item.id);
                  }}
                  className={`text-[13px] sm:text-sm font-semibold pb-1 border-b-[2.5px] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#3B5BFD] border-[#3B5BFD]'
                      : 'text-[#525D7A] border-transparent hover:text-[#181C32] hover:border-[#CBD5E1]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>

      {/* Subtle Animated Scroll Progress Indicator */}
      <div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[2.5px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full transition-[width] duration-150 ease-out animate-gradient-bar rounded-r-full"
          style={{
            width: `${scrollPct}%`,
            backgroundImage:
              'linear-gradient(90deg, #3B5BFD 0%, #8B5CF6 35%, #EC4899 68%, #3B5BFD 100%)',
            opacity: scrollPct > 0.5 ? 1 : 0,
          }}
        />
      </div>
    </header>
  );
}
