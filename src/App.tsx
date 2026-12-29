import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import { Download, Loader2, Volume2, VolumeX } from 'lucide-react';
import { GameConsoleHub } from './components/GameConsoleHub';
import { LightboxModal } from './components/LightboxModal';
import { Navbar } from './components/Navbar';
import { PrintDocument } from './components/PrintDocument';
import { DEFAULT_PORTFOLIO } from './data/defaultPortfolio';
import type { PageId } from './types/portfolio';
import { exportContainerToPdf } from './utils/exportPortfolioPdf';
import { playBeep, unlockAudio } from './utils/storage';

export default function App() {
  const data = DEFAULT_PORTFOLIO;
  const [showCover, setShowCover] = useState(true);
  const [activePage, setActivePage] = useState<PageId>('about');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);
  const [soundEnabled, setSoundEnabled] = useState(true);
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
      <div className="no-print flex-1 flex flex-col">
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
            onOpenPortfolio={handleOpenPortfolio}
            onShowCover={handleShowCover}
            onNavigate={handleNavigate}
            onSelectProject={handleSelectProject}
            onOpenLightbox={setLightboxItem}
            onExportPdf={handleExportPdf}
          />
        </main>

        <footer className="border-t border-[#DCE4F7] bg-white/80 mt-auto">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-between gap-4 text-xs text-[#525D7A]">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-[#181C32] font-semibold">{data.profile.fullName}</span>
              <span aria-hidden="true">·</span>
              <span>{data.profile.courseName}</span>
              <span aria-hidden="true">·</span>
              <span>{data.profile.semester}</span>
            </div>

            <div className="flex flex-col items-start sm:items-end gap-1 shrink-0">
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <button
                  type="button"
                  onClick={handleExportFullPortfolio}
                  disabled={isExportingPdf}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#EEF2FF] hover:bg-[#E0E7FF] border border-[#C7D2FE] text-[#3730A3] font-semibold transition-colors whitespace-nowrap cursor-pointer disabled:opacity-75 disabled:cursor-wait"
                  title="Tải trực tiếp toàn bộ Portfolio (Lời mở đầu, Kỹ năng, 7 báo cáo & Tổng kết) thành 1 file PDF"
                >
                  {isExportingPdf ? (
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  ) : (
                    <Download className="w-3.5 h-3.5" />
                  )}
                  <span>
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
                  className="inline-flex items-center gap-1.5 hover:text-[#3B5BFD] transition-colors whitespace-nowrap cursor-pointer"
                >
                  {soundEnabled ? (
                    <Volume2 className="w-3.5 h-3.5" />
                  ) : (
                    <VolumeX className="w-3.5 h-3.5" />
                  )}
                  <span>{soundEnabled ? 'Âm thanh bật' : 'Âm thanh tắt'}</span>
                </button>
              </div>
              {pdfError && (
                <p className="text-[11px] text-[#BE123C] font-medium">{pdfError}</p>
              )}
            </div>
          </div>
        </footer>
      </div>

      {/* Hidden off-screen A4 capture DOM mounted only while generating direct PDF */}
      {isExportingPdf && (
        <div
          ref={captureRootRef}
          aria-hidden="true"
          className="no-print fixed top-0 -left-[12000px] w-[794px] bg-white pointer-events-none"
        >
          <PrintDocument data={data} projectId={null} mode="capture" />
        </div>
      )}

      {/* Print / PDF A4 Layout for Ctrl+P */}
      <PrintDocument data={data} projectId={selectedProjectId} mode="print" />

      {/* Fullscreen Image Lightbox */}
      <LightboxModal item={lightboxItem} onClose={() => setLightboxItem(null)} />
    </div>
  );
}
