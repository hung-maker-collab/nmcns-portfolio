import { useState, type CSSProperties } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Compass,
  FolderKanban,
  Gamepad2,
  Heart,
  HeartHandshake,
  Lightbulb,
  MessageSquareCode,
  Quote,
  Rocket,
  ShieldCheck,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';
import { playBeep } from '../utils/storage';
import { CARTRIDGE_PALETTE, CartridgePixelIcon } from './CartridgeArt';

export const SHIFT_ITEMS = [
  {
    topic: 'Lưu trữ & dữ liệu',
    before: 'Lưu trữ tệp rời rạc, thao tác thủ công và chưa quen sao lưu an toàn.',
    after: 'Tổ chức cây thư mục khoa học trên ổ dữ liệu riêng D:, hiểu rõ cơ chế xóa & khôi phục.',
  },
  {
    topic: 'Tư duy Prompt & kiểm chứng',
    before: 'Đặt câu hỏi ngắn chung chung cho AI, dễ tin vào câu trả lời trôi chảy.',
    after: 'Thiết kế prompt có vai trò & ràng buộc nguồn, luôn kiểm chứng chéo với tài liệu học thuật.',
  },
  {
    topic: 'Cộng tác & liêm chính AI',
    before: 'Sử dụng công cụ rời rạc khi làm nhóm và chưa chú ý khai báo sử dụng AI.',
    after: 'Phối hợp đồng bộ Docs/Drive/Meet/Zalo và giữ vững minh bạch, bảo mật chuẩn ULIS – ĐHQGHN.',
  },
];

export const AI_DISCLOSURE = {
  title: 'Khai báo sử dụng AI cho portfolio này',
  body: 'Trong quá trình xây dựng Digital Portfolio này, em có sử dụng công cụ AI để hỗ trợ dựng phần giao diện và mã HTML, cũng như gợi ý một số phương án bố cục. Toàn bộ nội dung học thuật của sáu bài thực hành, ý tưởng, số liệu, sản phẩm và các quyết định về nội dung đều do em tự thực hiện và kiểm chứng; AI không tạo ra nội dung chuyên môn thay em. Ước lượng mức độ đóng góp của cá nhân em trong toàn bộ portfolio là trên 80%.',
};

const PLAN_THEMES = [
  {
    badge: 'Bước 01',
    horizon: 'Ngắn hạn · Học kỳ tới',
    title: 'Chuẩn hóa kho học liệu',
    bg: 'linear-gradient(155deg, #EEF2FF 0%, #F0F9FF 100%)',
    accent: 'linear-gradient(90deg, #3B5BFD 0%, #0EA5E9 100%)',
    border: '#A5B4FC',
    badgeBg: '#3B5BFD',
    text: '#1E3A8A',
    icon: FolderKanban,
  },
  {
    badge: 'Bước 02',
    horizon: 'Chuyên ngành · Ngôn ngữ Trung',
    title: 'Mở rộng bộ prompt học thuật',
    bg: 'linear-gradient(155deg, #FDF2F8 0%, #F5F3FF 100%)',
    accent: 'linear-gradient(90deg, #DB2777 0%, #8B5CF6 100%)',
    border: '#F9A8D4',
    badgeBg: '#DB2777',
    text: '#831843',
    icon: MessageSquareCode,
  },
  {
    badge: 'Bước 03',
    horizon: 'Dài hạn · Đồ án & khóa luận',
    title: 'Giữ vững liêm chính học thuật',
    bg: 'linear-gradient(155deg, #ECFDF5 0%, #F0FDFA 100%)',
    accent: 'linear-gradient(90deg, #059669 0%, #0EA5E9 100%)',
    border: '#6EE7B7',
    badgeBg: '#059669',
    text: '#065F46',
    icon: ShieldCheck,
  },
];

const LESSON_HIGHLIGHTS = [
  {
    shortLabel: 'Tệp tin',
    metric: '12 thao tác',
    motto: 'Lưu đúng ổ · Giảm rủi ro mất dữ liệu',
  },
  {
    shortLabel: 'Nguồn tin',
    metric: '11 nguồn DOI',
    motto: 'Đọc phản biện · Không kết luận vội',
  },
  {
    shortLabel: 'Prompt',
    metric: '9 phiên bản',
    motto: 'Ràng buộc rõ · Đầu ra chính xác',
  },
  {
    shortLabel: 'Làm nhóm',
    metric: 'Video 6p40s',
    motto: 'Đúng kênh · Đúng vai trò',
  },
  {
    shortLabel: 'Sáng tạo',
    metric: '7 slide AI',
    motto: 'Director & Refiner (80% kiểm duyệt)',
  },
  {
    shortLabel: 'Đạo đức AI',
    metric: '7 nguyên tắc',
    motto: 'Tư duy trước · AI sau',
  },
  {
    shortLabel: 'HSK 3',
    metric: '4 cơ chế AI',
    motto: 'AI linh hoạt · Giáo viên kiểm duyệt',
  },
];

export function ReflectionOverview({
  data,
  soundEnabled,
  onSelectProject,
  onOpenProjects,
  onOpenSnake,
}: {
  data: PortfolioData;
  soundEnabled: boolean;
  onSelectProject: (id: string) => void;
  onOpenProjects: () => void;
  onOpenSnake: (theme: 'classic' | 'digital') => void;
}) {
  const { profile, projects, reflection } = data;
  const [focusedLessonIdx, setFocusedLessonIdx] = useState<number | null>(null);

  const jumpToLesson = (idx: number) => {
    setFocusedLessonIdx(idx);
    playBeep(soundEnabled, 'select');
    const el = document.getElementById(`lesson-card-${idx}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <div className="space-y-5">
      {/* 1. VIBRANT PASTEL HERO BANNER */}
      <section
        className="dm-hero-reflection relative overflow-hidden rounded-3xl border-2 border-[#A7F3D0] p-5 sm:p-6 animate-stagger"
        style={
          {
            background:
              'radial-gradient(ellipse 68% 60% at 8% 12%, rgba(167, 243, 208, 0.72) 0%, transparent 66%), radial-gradient(ellipse 58% 58% at 94% 86%, rgba(186, 230, 253, 0.72) 0%, transparent 66%), radial-gradient(ellipse 50% 48% at 82% 14%, rgba(221, 214, 254, 0.65) 0%, transparent 68%), #FFFFFF',
            boxShadow: '0 10px 28px rgba(5, 150, 105, 0.09)',
            '--i': 0,
          } as CSSProperties
        }
      >
        <Sparkles
          aria-hidden="true"
          className="w-4 h-4 text-[#10B981] absolute top-5 right-[18%] animate-sparkle"
          style={{ animationDelay: '0.1s' }}
        />
        <Sparkles
          aria-hidden="true"
          className="w-3.5 h-3.5 text-[#3B5BFD] absolute bottom-6 right-[32%] animate-sparkle"
          style={{ animationDelay: '1.1s' }}
        />

        <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-2 min-w-0 max-w-[58ch]">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#059669] tracking-wide uppercase">
              <Award className="w-3.5 h-3.5" />
              <span>Tổng kết học kỳ · {profile.semester}</span>
            </div>
            <h1 className="font-display text-3xl sm:text-[38px] font-bold y2k-gradient-text leading-tight">
              Em đã học được gì?
            </h1>
            <p className="text-[13.5px] sm:text-[14px] font-semibold text-[#1E293B] leading-snug">
              {reflection.heroTitle}
            </p>
            <p className="text-[13.5px] text-[#475569] leading-[1.7]">
              {reflection.experience}
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              playBeep(soundEnabled, 'open');
              onOpenProjects();
            }}
            className="pixel-btn-primary px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer group"
          >
            <span>Xem lại {projects.length} bài tập</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>

        {/* Hero Summary Counters */}
        <div className="relative z-10 mt-5 pt-4 border-t border-white/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#475569]">
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-xl font-bold text-[#059669] tabular-nums">
              {reflection.skillsLearned.length}
            </span>
            <span className="font-medium">Bài học cốt lõi</span>
          </div>
          <span aria-hidden="true" className="hidden sm:inline text-[#CBD5E1]">|</span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-xl font-bold text-[#3B5BFD] tabular-nums">
              {projects.length}
            </span>
            <span className="font-medium">Sản phẩm hoàn thiện</span>
          </div>
          <span aria-hidden="true" className="hidden sm:inline text-[#CBD5E1]">|</span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-xl font-bold text-[#7C3AED] tabular-nums">
              {SHIFT_ITEMS.length}
            </span>
            <span className="font-medium">Bước chuyển biến tư duy</span>
          </div>
          <span aria-hidden="true" className="hidden sm:inline text-[#CBD5E1]">|</span>
          <div className="flex items-baseline gap-1.5">
            <span className="font-display text-xl font-bold text-[#DB2777] tabular-nums">
              {reflection.futurePlan.length}
            </span>
            <span className="font-medium">Định hướng tiếp theo</span>
          </div>
        </div>
      </section>

      {/* 2. CORE SECTION: 7 LEARNING OUTCOMES TIED TO EACH REPORT */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#3B5BFD] via-[#7C3AED] to-[#EC4899] text-white border-2 border-[#181C32] shadow-[2px_2px_0_#181C32] flex items-center justify-center shrink-0">
              <Lightbulb className="w-5 h-5" strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#4F46E5]">
                Hành trình tích lũy kiến thức · Học đi đôi với rút kinh nghiệm
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#181C32] leading-tight">
                {reflection.skillsLearned.length} bài học cốt lõi qua từng báo cáo
              </h2>
            </div>
          </div>

          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EEF2FF] border border-[#C7D2FE] text-[11px] font-semibold text-[#4338CA]">
            <Sparkles className="w-3.5 h-3.5 text-[#EC4899]" />
            <span>Thực hành</span>
            <ArrowRight className="w-3 h-3" />
            <span>Bài học rút ra</span>
          </div>
        </div>

        {/* Interactive 7-Step Journey Strip */}
        <div className="rounded-2xl border border-[#DCE4F7] bg-[#F8FAFF] p-3 overflow-x-auto lcd-scroll">
          <div className="flex items-center justify-between gap-1.5 min-w-[600px]">
            {reflection.skillsLearned.map((row, idx) => {
              const linkedProject = projects[idx];
              const pal = linkedProject
                ? CARTRIDGE_PALETTE[linkedProject.cartridgeColor]
                : CARTRIDGE_PALETTE.lime;
              const meta = LESSON_HIGHLIGHTS[idx] ?? {
                shortLabel: `Bài ${idx + 1}`,
                metric: '',
                motto: row.skill,
              };
              const isActive = focusedLessonIdx === idx;
              return (
                <div key={idx} className="flex items-center gap-1.5 flex-1">
                  <button
                    type="button"
                    onClick={() => jumpToLesson(idx)}
                    onMouseEnter={() => setFocusedLessonIdx(idx)}
                    onMouseLeave={() => setFocusedLessonIdx(null)}
                    className={`w-full rounded-xl border px-2 py-2 flex flex-col items-center gap-1 transition-all duration-150 cursor-pointer ${
                      isActive ? '-translate-y-0.5 shadow-sm' : 'hover:-translate-y-0.5'
                    }`}
                    style={{
                      backgroundColor: isActive ? pal.softBg : pal.stickerBg,
                      borderColor: isActive ? pal.hex : pal.border,
                    }}
                    title={`Nhảy tới Bài 0${idx + 1}: ${row.skill}`}
                  >
                    <span
                      className="w-6 h-6 rounded-full font-mono text-[10px] font-bold flex items-center justify-center bg-white border shadow-2xs tabular-nums"
                      style={{
                        borderColor: pal.hex,
                        color: pal.strongText,
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      className="text-[11px] font-display font-bold leading-tight whitespace-nowrap"
                      style={{ color: pal.labelText }}
                    >
                      {meta.shortLabel}
                    </span>
                  </button>
                  {idx < reflection.skillsLearned.length - 1 && (
                    <ArrowRight
                      aria-hidden="true"
                      className="w-3 h-3 text-[#94A3B8] shrink-0"
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Redesigned Lesson Cards with Clear 2-Step Practice -> Takeaway Visual Flow */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
          {reflection.skillsLearned.map((row, idx) => {
            const linkedProject = projects[idx];
            const pal = linkedProject
              ? CARTRIDGE_PALETTE[linkedProject.cartridgeColor]
              : CARTRIDGE_PALETTE.lime;
            const meta = LESSON_HIGHLIGHTS[idx];
            const isFeaturedLast =
              idx === reflection.skillsLearned.length - 1 &&
              reflection.skillsLearned.length % 2 === 1;
            const isFocused = focusedLessonIdx === idx;

            return (
              <button
                key={idx}
                id={`lesson-card-${idx}`}
                type="button"
                onClick={() => {
                  if (!linkedProject) return;
                  playBeep(soundEnabled, 'open');
                  onSelectProject(linkedProject.id);
                }}
                onMouseEnter={() => setFocusedLessonIdx(idx)}
                onMouseLeave={() => setFocusedLessonIdx(null)}
                className={`scroll-mt-24 group text-left rounded-2xl border-2 overflow-hidden bg-white flex flex-col transition-all duration-200 hover:-translate-y-1 hover:shadow-[4px_7px_0_rgba(24,28,50,0.12)] active:translate-y-0 cursor-pointer animate-stagger ${
                  isFeaturedLast ? 'xl:col-span-2' : ''
                } ${isFocused ? 'ring-2 ring-offset-2 dark:ring-offset-[#0E1528] ring-[#818CF8]/60 -translate-y-0.5' : ''}`}
                style={
                  {
                    borderColor: isFocused ? pal.hex : pal.border,
                    '--i': Math.min(idx + 1, 7),
                  } as CSSProperties
                }
              >
                {/* Vibrant Colored Ribbon Header */}
                <div
                  className="px-4 py-2 flex items-center justify-between gap-2 border-b"
                  style={{
                    background: pal.shell,
                    borderColor: pal.border,
                  }}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[10.5px] font-bold px-2 py-0.5 rounded-md bg-white/90 text-[#181C32] tabular-nums shrink-0 shadow-2xs">
                      BÀI 0{idx + 1}
                    </span>
                    <span
                      className="font-mono text-[11px] font-bold truncate"
                      style={{ color: pal.labelText }}
                    >
                      {row.chapter}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    {meta?.metric && (
                      <span
                        className="hidden sm:inline-flex items-center font-mono text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/85 border leading-none"
                        style={{ color: pal.strongText, borderColor: pal.border }}
                      >
                        {meta.metric}
                      </span>
                    )}
                    <span
                      className="inline-flex items-center gap-1 font-display text-[11px] font-bold shrink-0"
                      style={{ color: pal.labelText }}
                    >
                      <span>Mở bài</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>

                {/* Card Body */}
                <div
                  className="p-4 sm:p-5 flex-1 flex flex-col gap-3.5"
                  style={{ backgroundColor: pal.stickerBg }}
                >
                  {/* Title + Pixel Icon + Core Motto */}
                  <div className="flex items-start gap-3.5">
                    <div
                      className="w-12 h-12 rounded-2xl border-2 bg-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6 shadow-xs"
                      style={{ borderColor: pal.border }}
                    >
                      <CartridgePixelIcon
                        index={linkedProject ? linkedProject.index : idx + 1}
                        color={pal.hex}
                        size={28}
                      />
                    </div>
                    <div className="min-w-0 flex-1 space-y-1.5">
                      <h3 className="font-display text-[16.5px] sm:text-[17.5px] font-bold text-[#181C32] leading-snug">
                        {row.skill}
                      </h3>
                      {meta?.motto && (
                        <span
                          className="inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-0.5 rounded-lg border leading-snug"
                          style={{
                            backgroundColor: pal.softBg,
                            borderColor: pal.border,
                            color: pal.strongText,
                          }}
                        >
                          <Sparkles className="w-3 h-3 shrink-0" />
                          <span>{meta.motto}</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Intuitive 2-Step Flow: Em đã học/làm -> Bài học rút ra */}
                  <div
                    className={`flex-1 flex gap-2.5 ${
                      isFeaturedLast
                        ? 'flex-col xl:flex-row xl:items-stretch'
                        : 'flex-col'
                    }`}
                  >
                    {/* Step 1: Em đã thực hành & học */}
                    <div
                      className={`rounded-xl bg-white/85 border px-3.5 py-3 space-y-1 ${
                        isFeaturedLast ? 'xl:flex-[0.9] flex flex-col justify-center' : ''
                      }`}
                      style={{ borderColor: pal.border }}
                    >
                      <div className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wide text-[#525D7A]">
                        <BookOpen className="w-3.5 h-3.5 shrink-0" style={{ color: pal.hex }} />
                        <span>Em đã thực hành &amp; học</span>
                      </div>
                      <p className="text-[12.5px] sm:text-[13px] text-[#334155] leading-relaxed">
                        {row.application}
                      </p>
                    </div>

                    {/* Directional Flow Arrow */}
                    <div
                      aria-hidden="true"
                      className={`flex items-center justify-center shrink-0 ${
                        isFeaturedLast ? 'xl:w-8' : 'h-4'
                      }`}
                    >
                      <span
                        className="w-6 h-6 rounded-full bg-white border flex items-center justify-center shadow-2xs"
                        style={{ borderColor: pal.border, color: pal.hex }}
                      >
                        <ArrowDown
                          className={`w-3.5 h-3.5 ${isFeaturedLast ? 'xl:-rotate-90' : ''}`}
                          strokeWidth={2.5}
                        />
                      </span>
                    </div>

                    {/* Step 2: Bài học cốt lõi em rút ra (FULL UNTRUNCATED TEXT) */}
                    {linkedProject && (
                      <div
                        className={`rounded-xl bg-white border border-l-4 px-3.5 py-3 space-y-1 shadow-2xs flex-1 flex flex-col justify-center`}
                        style={{
                          borderColor: pal.border,
                          borderLeftColor: pal.hex,
                        }}
                      >
                        <div
                          className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wide"
                          style={{ color: pal.strongText }}
                        >
                          <Lightbulb className="w-3.5 h-3.5 shrink-0" strokeWidth={2.4} />
                          <span>Bài học em rút ra</span>
                        </div>
                        <p className="text-[12.5px] sm:text-[13px] text-[#181C32] font-medium leading-[1.62]">
                          {linkedProject.keyTakeaway}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. BEFORE -> AFTER GROWTH TRANSFORMATION */}
      <section
        className="relative overflow-hidden rounded-3xl border-2 border-[#DCE4F7] bg-white shadow-[0_10px_28px_rgba(79,70,229,0.06)] animate-stagger"
        style={{ '--i': 4 } as CSSProperties}
      >
        <div
          aria-hidden="true"
          className="h-1.5 w-full animate-gradient-bar"
          style={{
            background:
              'linear-gradient(90deg, #FB7185 0%, #8B5CF6 48%, #10B981 100%)',
          }}
        />
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#F43F5E] via-[#A855F7] to-[#10B981] text-white border-2 border-[#181C32] shadow-[2px_2px_0_#181C32] flex items-center justify-center shrink-0">
                <TrendingUp className="w-5 h-5" strokeWidth={2.2} />
              </div>
              <div>
                <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#DB2777]">
                  Đối chiếu hành trình phát triển
                </div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-[#181C32] leading-tight">
                  Sự chuyển biến của em trước và sau học phần
                </h2>
              </div>
            </div>

            <div className="inline-flex items-center gap-2 text-[11px] font-mono font-bold">
              <span className="px-2.5 py-0.5 rounded-full bg-[#FFF8FA] border border-[#FECDD3] text-[#BE123C]">
                Trước
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#94A3B8]" />
              <span className="px-2.5 py-0.5 rounded-full bg-[#ECFDF5] border border-[#6EE7B7] text-[#047857]">
                Sau {profile.className}
              </span>
            </div>
          </div>

          {/* 3 Paired 1-to-1 Before -> After Transformation Rows */}
          <div className="space-y-3">
            {SHIFT_ITEMS.map((item, idx) => (
              <div
                key={item.topic}
                className="group rounded-2xl border border-[#DCE4F7] bg-[#F8FAFF] p-3 sm:p-3.5 grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] gap-2.5 lg:gap-3 items-stretch hover-lift"
              >
                {/* Before */}
                <div className="rounded-xl border border-[#F1D5DE] bg-[#FFF8FA] p-3.5 flex items-start gap-2.5">
                  <span className="w-6 h-6 rounded-lg bg-white border border-[#FECDD3] text-[#E11D48] font-mono text-[10.5px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                    0{idx + 1}
                  </span>
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase text-[#BE123C]">
                      <span>Trước · {item.topic}</span>
                    </div>
                    <p className="text-[12.5px] sm:text-[13px] text-[#475569] leading-relaxed">
                      {item.before}
                    </p>
                  </div>
                </div>

                {/* Directional Bridge Arrow */}
                <div
                  aria-hidden="true"
                  className="flex items-center justify-center"
                >
                  <span className="w-8 h-8 rounded-full bg-white border-2 border-[#C7D2FE] text-[#4F46E5] flex items-center justify-center shadow-xs transition-transform duration-200 group-hover:scale-110">
                    <ArrowDown className="w-4 h-4 lg:-rotate-90" strokeWidth={2.5} />
                  </span>
                </div>

                {/* After */}
                <div
                  className="dm-card-emerald rounded-xl border border-[#6EE7B7] p-3.5 flex items-start gap-2.5"
                  style={{
                    background: 'linear-gradient(155deg, #ECFDF5 0%, #EEF2FF 100%)',
                  }}
                >
                  <span className="w-6 h-6 rounded-lg bg-white border border-[#6EE7B7] text-[#059669] flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={2.5} />
                  </span>
                  <div className="space-y-1 min-w-0">
                    <div className="text-[10.5px] font-mono font-bold uppercase text-[#047857]">
                      Sau học phần
                    </div>
                    <p className="text-[12.5px] sm:text-[13px] text-[#0F172A] font-medium leading-relaxed">
                      {item.after}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            className="dm-card-indigo rounded-2xl border border-[#C7D2FE] p-4 flex items-start gap-3"
            style={{
              background: 'linear-gradient(135deg, #EEF2FF 0%, #F5F3FF 100%)',
            }}
          >
            <span className="w-8 h-8 rounded-xl bg-white border border-[#C7D2FE] text-[#4F46E5] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
              <Sparkles className="w-4 h-4" />
            </span>
            <div className="space-y-0.5 min-w-0">
              <div className="text-[10.5px] font-mono font-bold uppercase tracking-wide text-[#4F46E5]">
                Đúc kết sự trưởng thành
              </div>
              <p className="text-[13px] sm:text-[13.5px] text-[#1E293B] leading-relaxed font-medium">
                {reflection.growthAnalysis}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. TWO HIGHLIGHT INSIGHT CARDS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
        <section
          className="dm-card-emerald relative overflow-hidden rounded-3xl border-2 border-[#6EE7B7] shadow-[0_10px_24px_rgba(5,150,105,0.08)] hover-lift animate-stagger flex flex-col"
          style={
            {
              background: 'linear-gradient(150deg, #ECFDF5 0%, #F0FDFA 100%)',
              '--i': 5,
            } as CSSProperties
          }
        >
          <div
            aria-hidden="true"
            className="h-1.5 w-full animate-gradient-bar"
            style={{
              background: 'linear-gradient(90deg, #10B981 0%, #14B8A6 50%, #34D399 100%)',
            }}
          />
          <Sparkles
            aria-hidden="true"
            className="w-4 h-4 text-[#10B981] absolute top-5 right-5 animate-sparkle pointer-events-none"
          />
          <div className="p-5 sm:p-6 flex-1 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white border-2 border-[#6EE7B7] text-[#059669] flex items-center justify-center shrink-0 shadow-xs animate-badge-float">
                <Award className="w-5 h-5" strokeWidth={2.2} />
              </div>
              <div>
                <div className="text-[10.5px] font-mono font-bold uppercase tracking-wide text-[#047857]">
                  Tự hào nhất
                </div>
                <h2 className="font-display text-lg sm:text-[19px] font-bold text-[#065F46] leading-snug">
                  Điểm em tâm đắc nhất
                </h2>
              </div>
            </div>
            <p className="text-[13.5px] text-[#064E3B] leading-[1.72] flex-1">
              {reflection.proudestMoment}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-dashed border-[#6EE7B7]">
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/85 border border-[#6EE7B7] text-[#047857]">
                Kết nối chuyên ngành
              </span>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/85 border border-[#6EE7B7] text-[#047857]">
                Thử nghiệm thực tế
              </span>
            </div>
          </div>
        </section>

        <section
          className="dm-card-sky relative overflow-hidden rounded-3xl border-2 border-[#7DD3FC] shadow-[0_10px_24px_rgba(2,132,199,0.08)] hover-lift animate-stagger flex flex-col"
          style={
            {
              background: 'linear-gradient(150deg, #F0F9FF 0%, #EEF2FF 100%)',
              '--i': 6,
            } as CSSProperties
          }
        >
          <div
            aria-hidden="true"
            className="h-1.5 w-full animate-gradient-bar"
            style={{
              background: 'linear-gradient(90deg, #0EA5E9 0%, #6366F1 50%, #38BDF8 100%)',
            }}
          />
          <Sparkles
            aria-hidden="true"
            className="w-4 h-4 text-[#0EA5E9] absolute top-5 right-5 animate-sparkle pointer-events-none"
            style={{ animationDelay: '0.9s' }}
          />
          <div className="p-5 sm:p-6 flex-1 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white border-2 border-[#7DD3FC] text-[#0284C7] flex items-center justify-center shrink-0 shadow-xs animate-badge-float">
                <Lightbulb className="w-5 h-5" strokeWidth={2.2} />
              </div>
              <div>
                <div className="text-[10.5px] font-mono font-bold uppercase tracking-wide text-[#0369A1]">
                  Bài học xương máu
                </div>
                <h2 className="font-display text-lg sm:text-[19px] font-bold text-[#075985] leading-snug">
                  Thách thức &amp; bài học lớn
                </h2>
              </div>
            </div>
            <p className="text-[13.5px] text-[#0C4A6E] leading-[1.72] flex-1">
              {reflection.challenges}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-dashed border-[#7DD3FC]">
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/85 border border-[#7DD3FC] text-[#075985]">
                Kiểm chứng chéo
              </span>
              <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-white/85 border border-[#7DD3FC] text-[#075985]">
                Quản trị thông tin nhóm
              </span>
            </div>
          </div>
        </section>
      </div>

      {/* 4.5. DEDICATED HEARTFELT PERSONAL REFLECTION CARD (LỜI CẢM NGHĨ) */}
      <section
        className="dm-card-quote relative overflow-hidden rounded-3xl border-2 border-[#C7D2FE] shadow-[0_14px_38px_rgba(99,102,241,0.12)] animate-stagger"
        style={
          {
            background:
              'radial-gradient(ellipse 68% 60% at 8% 10%, rgba(186, 230, 253, 0.58) 0%, transparent 65%), radial-gradient(ellipse 62% 60% at 92% 90%, rgba(251, 207, 232, 0.58) 0%, transparent 66%), radial-gradient(ellipse 50% 45% at 75% 18%, rgba(221, 214, 254, 0.52) 0%, transparent 68%), #FFFFFF',
            '--i': 7,
          } as CSSProperties
        }
      >
        {/* Animated Gradient Top Strip */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full animate-gradient-bar"
          style={{
            background:
              'linear-gradient(90deg, #3B5BFD 0%, #8B5CF6 35%, #EC4899 68%, #10B981 100%)',
          }}
        />

        {/* Soft Ambient Orbs */}
        <span
          aria-hidden="true"
          className="w-40 h-40 rounded-full bg-[#FBCFE8]/45 blur-3xl absolute -bottom-10 -right-10 animate-orb-drift-slow pointer-events-none"
        />
        <span
          aria-hidden="true"
          className="w-36 h-36 rounded-full bg-[#BAE6FD]/45 blur-3xl absolute -top-10 -left-10 animate-orb-drift pointer-events-none"
        />

        {/* Decorative Giant Quote Watermark */}
        <Quote
          aria-hidden="true"
          className="w-24 h-24 text-[#818CF8]/14 absolute top-6 right-6 pointer-events-none"
          strokeWidth={1.5}
        />

        <div className="relative z-10 p-5 sm:p-7 space-y-5">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-[#EC4899] via-[#8B5CF6] to-[#3B5BFD] text-white border-2 border-[#181C32] shadow-[3px_3px_0_#181C32] flex items-center justify-center shrink-0 animate-badge-float">
                <Heart className="w-5 h-5" strokeWidth={2.2} />
              </div>
              <div>
                <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#DB2777]">
                  Chia sẻ chân thành từ sinh viên
                </div>
                <h2 className="font-display text-xl sm:text-2xl font-bold y2k-gradient-text leading-tight">
                  Lời cảm nghĩ của em sau học phần
                </h2>
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold px-3 py-1 rounded-full bg-white/90 border border-[#DCE4F7] text-[#4F46E5] shadow-2xs">
              <Sparkles className="w-3 h-3 text-[#EC4899]" />
              <span>{profile.className}</span>
            </span>
          </div>

          {/* 3-Beat Personal Reflection Letter */}
          <div className="rounded-2xl bg-white/88 backdrop-blur-xs border border-[#DCE4F7] p-5 sm:p-6 space-y-3.5 text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.82] shadow-2xs">
            <p>
              Khi mới bước vào học phần <strong className="text-[#181C32]">{profile.courseName}</strong>, em từng nghĩ công nghệ số và trí tuệ nhân tạo chỉ là những công cụ giúp làm bài nhanh hơn. Nhưng qua từng tuần thực hành và hoàn thiện trọn bộ {projects.length} báo cáo, em mới nhận ra điều giá trị nhất mà môn học mang lại không nằm ở việc biết thêm bao nhiêu phần mềm, mà là{' '}
              <strong className="text-[#312E81]">cách tư duy có hệ thống, biết đặt câu hỏi đúng và luôn kiểm chứng trước khi tin</strong>.
            </p>
            <p>
              Mỗi sản phẩm đều để lại cho em một dấu ấn rất riêng: từ lúc tập sắp xếp lại từng thư mục gọn gàng trên ổ đĩa <span className="font-mono font-semibold text-[#4F46E5]">D:</span>, kiên nhẫn đọc 11 nguồn học thuật về thư pháp Trung Quốc, chỉnh sửa 9 phiên bản prompt, phối hợp nhịp nhàng cùng các bạn trong <strong className="text-[#181C32]">Nhóm 17</strong> cho tới khi tự tay thử nghiệm bộ học liệu HSK 3 ngoài thực tế. Nhờ đó, em thấy mình tự tin hơn hẳn khi kết nối công nghệ số vào chuyên ngành <strong className="text-[#181C32]">{profile.major}</strong> mà em đang theo đuổi.
            </p>
            <p>
              Với em, AI không phải là công cụ để thay thế nỗ lực hay bản sắc riêng của người học, mà là người bạn đồng hành cần được dẫn dắt tỉnh táo. Em sẽ luôn mang theo tinh thần{' '}
              <strong className="text-[#BE185D]">“Tư duy trước – AI sau”</strong> cùng sự trung thực, minh bạch trong suốt những học kỳ tiếp theo tại Trường Đại học Ngoại ngữ – ĐHQGHN ạ.
            </p>

            {/* Closing Signature Row */}
            <div className="pt-4 mt-2 border-t border-dashed border-[#DCE4F7] flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#EEF2FF] border border-[#C7D2FE] text-[#4338CA]">
                  Tự tin hơn với công nghệ số
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#FDF2F8] border border-[#FBCFE8] text-[#BE185D]">
                  Gắn bó chuyên ngành
                </span>
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857]">
                  Dùng AI có trách nhiệm
                </span>
              </div>

              <div className="text-right ml-auto">
                <div className="text-[11px] italic text-[#64748B]">Trân trọng,</div>
                <div className="font-display text-sm font-bold text-[#181C32]">
                  {profile.fullName}
                </div>
                <div className="font-mono text-[10.5px] font-semibold text-[#4F46E5]">
                  MSSV {profile.studentId} · Lớp 26C9
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FUTURE ROADMAP */}
      <section
        className="relative overflow-hidden rounded-3xl border-2 border-[#DDD6FE] bg-white shadow-[0_10px_24px_rgba(124,58,237,0.06)] animate-stagger"
        style={{ '--i': 8 } as CSSProperties}
      >
        <div
          aria-hidden="true"
          className="h-1.5 w-full animate-gradient-bar"
          style={{
            background: 'linear-gradient(90deg, #3B5BFD 0%, #8B5CF6 50%, #10B981 100%)',
          }}
        />
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#7C3AED] to-[#3B5BFD] text-white border-2 border-[#181C32] shadow-[2px_2px_0_#181C32] flex items-center justify-center shrink-0">
              <Rocket className="w-5 h-5" strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-[10.5px] font-mono font-bold uppercase tracking-wider text-[#6D28D9]">
                Lộ trình tiếp theo sau học phần
              </div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#181C32] leading-tight">
                Kế hoạch áp dụng trong thời gian tới
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 items-stretch">
            {reflection.futurePlan.map((step, idx) => {
              const theme = PLAN_THEMES[idx % PLAN_THEMES.length];
              const StepIcon = theme.icon;
              const dmClass =
                idx % 3 === 0
                  ? 'dm-card-indigo'
                  : idx % 3 === 1
                    ? 'dm-card-pink'
                    : 'dm-card-emerald';
              return (
                <div
                  key={idx}
                  className={`${dmClass} group relative overflow-hidden rounded-2xl border-2 flex flex-col hover-lift`}
                  style={{
                    background: theme.bg,
                    borderColor: theme.border,
                  }}
                >
                  <div
                    aria-hidden="true"
                    className="h-1 w-full animate-gradient-bar"
                    style={{ background: theme.accent }}
                  />
                  <span
                    aria-hidden="true"
                    className="font-display text-6xl font-bold opacity-[0.07] absolute -bottom-2 right-3 select-none pointer-events-none"
                    style={{ color: theme.badgeBg }}
                  >
                    0{idx + 1}
                  </span>
                  <div className="relative z-10 p-4 flex-1 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className="w-9 h-9 rounded-xl bg-white border flex items-center justify-center shrink-0 shadow-2xs transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                        style={{ borderColor: theme.border, color: theme.badgeBg }}
                      >
                        <StepIcon className="w-[18px] h-[18px]" strokeWidth={2.2} />
                      </span>
                      <span
                        className="inline-block font-mono text-[10px] font-bold text-white px-2.5 py-0.5 rounded-full shadow-2xs"
                        style={{ backgroundColor: theme.badgeBg }}
                      >
                        {theme.badge}
                      </span>
                    </div>
                    <div className="space-y-0.5">
                      <div className="text-[10.5px] font-mono font-semibold text-[#64748B]">
                        {theme.horizon}
                      </div>
                      <h3 className="font-display text-[14.5px] font-bold text-[#181C32] leading-snug">
                        {theme.title}
                      </h3>
                    </div>
                    <p
                      className="dm-plan-text text-[12.5px] sm:text-[13px] leading-relaxed font-medium flex-1"
                      style={{ color: theme.text }}
                    >
                      {step}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. AI ACADEMIC INTEGRITY DECLARATION CARD */}
      <section
        className="dm-card-indigo relative overflow-hidden rounded-3xl border-2 border-[#C7D2FE] shadow-[0_10px_28px_rgba(79,70,229,0.08)] animate-stagger"
        style={
          {
            background:
              'linear-gradient(145deg, #EEF2FF 0%, #F5F3FF 52%, #F0F9FF 100%)',
            '--i': 9,
          } as CSSProperties
        }
      >
        <div
          aria-hidden="true"
          className="h-1.5 w-full animate-gradient-bar"
          style={{
            background: 'linear-gradient(90deg, #3B5BFD 0%, #7C3AED 55%, #0EA5E9 100%)',
          }}
        />
        <div className="p-5 sm:p-6 flex flex-col sm:flex-row gap-5 items-start justify-between">
          <div className="space-y-3 flex-1 min-w-0">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-white border-2 border-[#C7D2FE] text-[#4338CA] flex items-center justify-center shrink-0 shadow-xs">
                <ShieldCheck className="w-5 h-5" strokeWidth={2.2} />
              </div>
              <div className="min-w-0">
                <div className="text-[10.5px] font-mono font-bold uppercase tracking-wide text-[#4F46E5]">
                  Cam kết liêm chính sử dụng AI
                </div>
                <h2 className="font-display text-lg sm:text-[19px] font-bold text-[#181C32] leading-snug">
                  {AI_DISCLOSURE.title}
                </h2>
              </div>
            </div>

            <p className="text-[13.5px] text-[#334155] leading-[1.78]">
              {AI_DISCLOSURE.body}
            </p>

            <div className="flex flex-wrap gap-2 pt-1">
              {[
                'Tự thực hiện nội dung',
                'Tự kiểm chứng số liệu',
                'Khai báo minh bạch',
              ].map((label) => (
                <span
                  key={label}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-white/85 border border-[#C7D2FE] text-[#3730A3]"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#059669]" />
                  <span>{label}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="w-full sm:w-[152px] shrink-0 rounded-2xl bg-white/95 border-2 border-[#C7D2FE] p-4 text-center space-y-1.5 shadow-sm self-center sm:self-start">
            <div className="font-display text-4xl font-bold text-[#4338CA] leading-none tabular-nums">
              &gt;80%
            </div>
            <div className="text-[11.5px] font-semibold text-[#334155] leading-tight">
              Đóng góp cá nhân
            </div>
            <div className="h-2 w-full rounded-full bg-[#E0E7FF] overflow-hidden mt-2">
              <div
                className="h-full rounded-full animate-bar-fill"
                style={
                  {
                    width: '82%',
                    background: 'linear-gradient(90deg, #3B5BFD 0%, #7C3AED 100%)',
                    '--i': 3,
                  } as CSSProperties
                }
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. WARM CLOSING THANK-YOU BANNER */}
      <section
        className="dm-hero-thankyou relative overflow-hidden rounded-3xl border-2 border-[#A7F3D0] shadow-[0_10px_24px_rgba(5,150,105,0.08)] animate-stagger"
        style={
          {
            background:
              'radial-gradient(ellipse 65% 80% at 15% 50%, rgba(167, 243, 208, 0.58) 0%, transparent 70%), radial-gradient(ellipse 65% 80% at 85% 50%, rgba(186, 230, 253, 0.58) 0%, transparent 70%), #FFFFFF',
            '--i': 10,
          } as CSSProperties
        }
      >
        <div
          aria-hidden="true"
          className="h-1.5 w-full animate-gradient-bar"
          style={{
            background: 'linear-gradient(90deg, #10B981 0%, #0EA5E9 50%, #34D399 100%)',
          }}
        />
        <Sparkles
          aria-hidden="true"
          className="w-4 h-4 text-[#10B981] absolute top-5 left-6 animate-sparkle pointer-events-none"
        />
        <Sparkles
          aria-hidden="true"
          className="w-4 h-4 text-[#0EA5E9] absolute bottom-5 right-6 animate-sparkle pointer-events-none"
          style={{ animationDelay: '1.1s' }}
        />
        <div className="p-6 sm:p-7 text-center space-y-2 relative z-10">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-white border-2 border-[#6EE7B7] text-[#059669] mb-1 shadow-xs animate-glow-breathe">
            <HeartHandshake className="w-6 h-6" strokeWidth={2.1} />
          </div>
          <p className="font-display text-base sm:text-lg text-[#065F46] font-bold leading-relaxed">
            Em xin chân thành cảm ơn thầy cô đã dành thời gian xem Portfolio của em.
          </p>
          <p className="text-[13px] sm:text-sm text-[#047857] font-medium">
            Kính chúc thầy cô luôn mạnh khỏe và công tác tốt ạ!
          </p>
        </div>
      </section>

      {/* 8. SNAKE GAME INVITATION CARD FOR INSTRUCTORS */}
      <section
        className="dm-hero-invite relative overflow-hidden rounded-2xl border-2 border-[#C7D2FE] shadow-[0_10px_28px_rgba(79,70,229,0.08)] hover-lift animate-stagger"
        style={
          {
            background:
              'radial-gradient(ellipse 60% 75% at 10% 20%, rgba(186, 230, 253, 0.55) 0%, transparent 65%), radial-gradient(ellipse 60% 75% at 92% 85%, rgba(251, 207, 232, 0.55) 0%, transparent 65%), #FFFFFF',
            '--i': 10,
          } as CSSProperties
        }
      >
        <div
          aria-hidden="true"
          className="h-1 w-full animate-gradient-bar"
          style={{
            background:
              'linear-gradient(90deg, #3B5BFD 0%, #8B5CF6 35%, #EC4899 70%, #3B5BFD 100%)',
          }}
        />
        <Sparkles
          aria-hidden="true"
          className="w-4 h-4 text-[#EC4899] absolute top-4 right-5 animate-sparkle pointer-events-none"
        />

        <div className="p-5 flex flex-col md:flex-row items-center md:items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 text-center sm:text-left min-w-0">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3B5BFD] via-[#7C3AED] to-[#EC4899] text-white border-2 border-[#181C32] shadow-[3px_3px_0_#181C32] flex items-center justify-center shrink-0 animate-badge-float">
              <Gamepad2 className="w-6 h-6" strokeWidth={2.2} />
            </div>
            <div className="space-y-1 min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[10.5px] font-mono font-bold uppercase tracking-wide text-[#4F46E5]">
                <Sparkles className="w-3 h-3 text-[#EC4899]" />
                <span>Góc trải nghiệm nhỏ</span>
              </div>
              <h2 className="font-display text-base sm:text-lg font-bold text-[#181C32] leading-snug">
                Kính mời quý thầy cô trải nghiệm trò chơi Rắn săn mồi
              </h2>
              <p className="text-[12.5px] sm:text-[13px] text-[#475569] leading-relaxed max-w-[54ch]">
                Trước khi khép lại Portfolio, em kính mời quý thầy cô thư giãn đôi chút với trò
                chơi mô phỏng hành trình em tiếp thu 15 công cụ số và AI qua từng bài học trong
                học kỳ ạ.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                playBeep(soundEnabled, 'open');
                onOpenSnake('digital');
              }}
              className="pixel-btn-primary px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer group whitespace-nowrap"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Chơi theme Công nghệ số</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                playBeep(soundEnabled, 'select');
                onOpenSnake('classic');
              }}
              className="pixel-btn-secondary px-3.5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
            >
              <Gamepad2 className="w-3.5 h-3.5 text-[#059669]" />
              <span>Bản Classic</span>
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
