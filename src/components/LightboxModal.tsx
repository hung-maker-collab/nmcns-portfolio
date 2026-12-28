import { useEffect } from 'react';
import { X } from 'lucide-react';

export function LightboxModal({
  item,
  onClose,
}: {
  item: { src: string; caption: string; alt: string } | null;
  onClose: () => void;
}) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Xem phóng to ảnh minh chứng"
      className="no-print fixed inset-0 z-50 bg-[#0F172A]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
      onClick={onClose}
    >
      <div
        className="max-w-5xl w-full bg-white border-2 border-[#181C32] rounded-2xl p-4 flex flex-col gap-3 pixel-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <p className="text-sm font-medium text-[#181C32] truncate">{item.caption}</p>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng ảnh"
            className="pixel-btn-secondary px-3 py-1.5 text-xs font-mono inline-flex items-center gap-1.5 shrink-0 cursor-pointer"
          >
            <X className="w-4 h-4" />
            Đóng
          </button>
        </div>
        <div className="border border-[#E2E8F0] rounded-lg bg-[#F8FAFC] p-2 flex items-center justify-center max-h-[84vh] overflow-auto">
          <img
            src={item.src}
            alt={item.alt}
            referrerPolicy="no-referrer"
            className="max-w-full max-h-[80vh] object-contain bg-white rounded shadow-xs"
          />
        </div>
      </div>
    </div>
  );
}
