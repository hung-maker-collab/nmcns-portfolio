import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Download, Loader2, Monitor, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { GameConsoleHub } from './components/GameConsoleHub';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { PrintDocument } from './components/PrintDocument';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import type { PageId } from './types/portfolio';
import { exportContainerToPdf } from './utils/exportPortfolioPdf';
import { playBeep, unlockAudio } from './utils/storage';
import {
  applyTheme,
  getSavedThemeMode,
  resolveTheme,
  saveThemeMode,
  type ResolvedTheme,
  type ThemeMode,
} from './utils/theme';

const THEME_OPTIONS: { mode: ThemeMode; label: string; title: string; icon: typeof Monitor }[] = [
  { mode: 'system', label: 'Hệ thống', title: 'Tự động theo giao diện thiết bị', icon: Monitor },
  { mode: 'light', label: 'Sáng', title: 'Chế độ sáng', icon: Sun },
  { mode: 'dark', label: 'Tối', title: 'Chế độ tối', icon: Moon },
];

export default function App() {
  const data = DEFAULT_PORTFOLIO;
  const [showCover, setShowCover] = useState(true);
  const [activePage, setActivePage] = useState<PageId>('about');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [themeMode, setThemeMode] = useState<ThemeMode>(getSavedThemeMode);
  const [resolvedTheme, setResolvedTheme] = useState<ResolvedTheme>(() =>
    resolveTheme(getSavedThemeMode())
  );
  const [isExportingPdf, setIsExportingPdf] = useState(false);
  const [pdfProgress, setPdfProgress] = useState<{ current: number; total: number } | null>(null);
  const [pdfError, setPdfError] = useState<string | null>(null);
  const captureRootRef = useRef<HTMLDivElement | null>(null);
  const [lightboxItem, setLightboxItem] = useState<{
    src: string;
    caption: string;
    alt: string;
  } | null>(null);

  useEffect(() => {
    const nextResolved = resolveTheme(themeMode);
    applyTheme(nextResolved);
    setResolvedTheme(nextResolved);
    saveThemeMode(themeMode);

    if (themeMode !== 'system' || typeof window === 'undefined' || !window.matchMedia) {
      return;
    }
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => {
      const updated = resolveTheme('system');
      applyTheme(updated);
      setResolvedTheme(updated);
    };
    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, [themeMode]);

  useEffect(() => {
    const handleUnlock = () => {
      if (soundEnabled) unlockAudio();
    };
    window.addEventListener('pointerdown', handleUnlock, { passive: true });
    window.addEventListener('touchstart', handleUnlock, { passive: true });
    window.addEventListener('keydown', handleUnlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', handleUnlock);
      window.removeEventListener('touchstart', handleUnlock);
      window.removeEventListener('keydown', handleUnlock);
    };
  }, [soundEnabled]);

  const handleNavigate = (page: PageId) => {
    setShowCover(false);
    setActivePage(page);
    setSelectedProjectId(null);
  };

  const handleSelectProject = (projectId: string | null) => {
    setShowCover(false);
    setActivePage('projects');
    setSelectedProjectId(projectId);
  };

  const handleOpenPortfolio = () => {
    setShowCover(false);
    setActivePage('about');
    setSelectedProjectId(null);
  };

  const handleShowCover = () => {
    setShowCover(true);
    setSelectedProjectId(null);
  };

  const handleExportPdf = () => {
    window.print();
  };

  const handleExportFullPortfolio = async () => {
    if (isExportingPdf) return;
    playBeep(soundEnabled, 'open');
    setPdfError(null);
    flushSync(() => {
      setIsExportingPdf(true);
      setPdfProgress({ current: 0, total: 1 });
    });

    try {
      // Wait a tick for capture DOM to mount cleanly
      await new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
      const container = captureRootRef.current;
      if (!container) {
        throw new Error('Không thể khởi tạo vùng xuất PDF.');
      }

      await exportContainerToPdf({
        container,
        filename: `Digital-Portfolio-${data.profile.studentId}-VNU1001-QHF1.pdf`,
        footerText: `Digital Portfolio - Dinh Cong Quang Hung - MSSV ${data.profile.studentId}`,
        onProgress: (current, total) => setPdfProgress({ current, total }),
      });
    } catch (err) {
      console.error('PDF export failed:', err);
      setPdfError('Xuất PDF chưa thành công. Thầy cô vui lòng thử lại ạ.');
    } finally {
      setIsExportingPdf(false);
      setPdfProgress(null);
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <div className="theme-app no-print flex-1 flex flex-col">
        <Navbar
          activePage={activePage}
          showCover={showCover}
          soundEnabled={soundEnabled}
          onNavigate={handleNavigate}
          onShowCover={handleShowCover}
        />

        <main className="flex-1 w-full max-w-[1280px] mx-auto px-3 sm:px-6 py-5 sm:py-7 flex flex-col justify-center">
          <GameConsoleHub
            data={data}
            showCover={showCover}
            activePage={activePage}
            selectedProjectId={selectedProjectId}
            soundEnabled={soundEnabled}
            resolvedTheme={resolvedTheme}
            onOpenPortfolio={handleOpenPortfolio}
            onShowCover={handleShowCover}
            onNavigate={handleNavigate}
            onSelectProject={handleSelectProject}
            onOpenLightbox={setLightboxItem}
            onExportPdf={handleExportPdf}
          />
        </main>

        <footer className="border-t border-[#DCE4F7] bg-white/80 backdrop-blur-sm mt-auto">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-3.5 sm:gap-4 text-xs text-[#525D7A]">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 text-center sm:text-left">
              <span className="text-[#181C32] font-semibold">{data.profile.fullName}</span>
              <span aria-hidden="true">·</span>
              <span>{data.profile.courseName}</span>
              <span aria-hidden="true">·</span>
              <span>{data.profile.semester}</span>
            </div>

            <div className="w-full sm:w-auto flex flex-col items-stretch sm:items-end gap-2 sm:gap-1 min-w-0">
              <div className="w-full sm:w-auto flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-2.5 sm:gap-3 min-w-0">
                {/* Mobile Row 1: PDF Export + Sound Toggle side by side */}
                <div className="grid grid-cols-[minmax(0,1fr)_auto] sm:flex items-center gap-2 sm:gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={handleExportFullPortfolio}
                    disabled={isExportingPdf}
                    className="inline-flex items-center justify-center gap-1.5 min-h-[42px] sm:min-h-0 px-3.5 sm:px-3 py-2 sm:py-1.5 rounded-xl sm:rounded-lg bg-[#EEF2FF] hover:bg-[#E0E7FF] border border-[#C7D2FE] text-[#3730A3] font-semibold transition-all active:scale-[0.98] touch-manipulation whitespace-nowrap cursor-pointer disabled:opacity-75 disabled:cursor-wait"
                    title="Tải trực tiếp toàn bộ Portfolio (Lời mở đầu, Kỹ năng, 7 báo cáo & Tổng kết) thành 1 file PDF"
                  >
                    {isExportingPdf ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin shrink-0" />
                    ) : (
                      <Download className="w-3.5 h-3.5 shrink-0" />
                    )}
                    <span className="truncate">
                      {isExportingPdf
                        ? `Đang xuất PDF${
                            pdfProgress && pdfProgress.current > 0
                              ? ` (${pdfProgress.current}/${pdfProgress.total})`
                              : '...'
                          }`
                        : 'Tải PDF Portfolio'}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      const next = !soundEnabled;
                      setSoundEnabled(next);
                      if (next) playBeep(true, 'select');
                    }}
                    className="footer-sound-btn inline-flex items-center justify-center gap-1.5 min-h-[42px] sm:min-h-0 px-3 sm:px-0 py-2 sm:py-0 rounded-xl sm:rounded-none hover:text-[#3B5BFD] font-semibold sm:font-normal transition-all active:scale-[0.97] touch-manipulation whitespace-nowrap cursor-pointer shrink-0"
                  >
                    {soundEnabled ? (
                      <Volume2 className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" />
                    ) : (
                      <VolumeX className="w-4 h-4 sm:w-3.5 sm:h-3.5 shrink-0" />
                    )}
                    <span>{soundEnabled ? 'Âm thanh bật' : 'Âm thanh tắt'}</span>
                  </button>
                </div>

                {/* Mobile Row 2: Full-width thumb-friendly 3-segment Theme Switcher */}
                <div
                  role="radiogroup"
                  aria-label="Chọn giao diện sáng tối"
                  className="theme-switcher grid grid-cols-3 sm:inline-flex items-center gap-1 sm:gap-0.5 p-1 sm:p-0.5 rounded-xl sm:rounded-lg border border-[#DCE4F7] bg-[#F1F5FF] w-full sm:w-auto"
                >
                  {THEME_OPTIONS.map((opt) => {
                    const Icon = opt.icon;
                    const active = themeMode === opt.mode;
                    return (
                      <button
                        key={opt.mode}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        title={opt.title}
                        onClick={() => {
                          playBeep(soundEnabled, 'select');
                          setThemeMode(opt.mode);
                        }}
                        className={`inline-flex items-center justify-center gap-1 min-h-[40px] sm:min-h-0 px-1.5 sm:px-2 py-2 sm:py-1 rounded-lg sm:rounded-md text-[11.5px] sm:text-[11px] font-semibold transition-all active:scale-[0.97] touch-manipulation whitespace-nowrap cursor-pointer ${
                          active ? 'theme-switcher-btn-active' : 'theme-switcher-btn'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5 sm:w-3 sm:h-3 shrink-0" strokeWidth={2.2} />
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              {pdfError && (
                <p className="text-[11px] text-[#BE123C] font-medium text-center sm:text-right">
                  {pdfError}
                </p>
              )}
            </div>
          </div>
        </footer>

        {/* Fullscreen Image Lightbox inside .theme-app so it matches light/dark mode */}
        <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
      </div>

      {/* Hidden off-screen A4 capture DOM mounted only while generating direct PDF (always light mode) */}
      {isExportingPdf && (
        <div
          ref={captureRootRef}
          aria-hidden="true"
          className="no-print fixed top-0 -left-[12000px] w-[794px] bg-white pointer-events-none"
        >
          <PrintDocument data={data} projectId={null} mode="capture" />
        </div>
      )}

      {/* Print / PDF A4 Layout for Ctrl+P (always light mode) */}
      <PrintDocument data={data} projectId={selectedProjectId} mode="print" />
    </div>
  );
}
