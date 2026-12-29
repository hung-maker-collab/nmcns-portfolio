import type { CSSProperties } from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Gamepad2,
  HeartHandshake,
  Lightbulb,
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
    before: 'Lưu trữ tệp rời rạc, thao tác thủ công và chưa quen sao lưu an toàn.',
    after: 'Tổ chức cây thư mục khoa học trên ổ dữ liệu riêng D:, hiểu rõ cơ chế xóa & khôi phục.',
  },
  {
    before: 'Đặt câu hỏi ngắn chung chung cho AI, dễ tin vào câu trả lời trôi chảy.',
    after: 'Thiết kế prompt có vai trò & ràng buộc nguồn, luôn kiểm chứng chéo với tài liệu học thuật.',
  },
  {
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
    bg: 'linear-gradient(155deg, #EEF2FF 0%, #F0F9FF 100%)',
    border: '#A5B4FC',
    badgeBg: '#3B5BFD',
    text: '#1E3A8A',
  },
  {
    badge: 'Bước 02',
    bg: 'linear-gradient(155deg, #FDF2F8 0%, #F5F3FF 100%)',
    border: '#F9A8D4',
    badgeBg: '#DB2777',
    text: '#831843',
  },
  {
    badge: 'Bước 03',
    bg: 'linear-gradient(155deg, #ECFDF5 0%, #F0FDFA 100%)',
    border: '#6EE7B7',
    badgeBg: '#059669',
    text: '#065F46',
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
      <section className="space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#EEF2FF] text-[#4338CA] flex items-center justify-center shrink-0">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#181C32] leading-tight">
                {reflection.skillsLearned.length} bài học cốt lõi qua từng báo cáo
              </h2>
              <p className="text-[11.5px] text-[#64748B]">
                Nhấn vào từng thẻ để xem lại báo cáo và hình ảnh minh chứng tương ứng.
              </p>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5 items-stretch">
          {reflection.skillsLearned.map((row, idx) => {
            const linkedProject = projects[idx];
            const pal = linkedProject
              ? CARTRIDGE_PALETTE[linkedProject.cartridgeColor]
              : CARTRIDGE_PALETTE.lime;
            const isFeaturedLast =
              idx === reflection.skillsLearned.length - 1 &&
              reflection.skillsLearned.length % 2 === 1;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (!linkedProject) return;
                  playBeep(soundEnabled, 'open');
                  onSelectProject(linkedProject.id);
                }}
                className={`group text-left rounded-2xl border-2 overflow-hidden bg-white flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[4px_6px_0_rgba(24,28,50,0.1)] cursor-pointer animate-stagger ${
                  isFeaturedLast ? 'xl:col-span-2' : ''
                }`}
                style={
                  {
                    borderColor: pal.border,
                    '--i': Math.min(idx + 1, 7),
                  } as CSSProperties
                }
              >
                {/* Thin Colored Top Bar */}
                <div
                  className="px-4 py-1.5 flex items-center justify-between gap-2 border-b"
                  style={{
                    background: pal.shell,
                    borderColor: pal.border,
                  }}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="font-mono text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-white/85 text-[#181C32] tabular-nums shrink-0">
                      0{idx + 1}
                    </span>
                    <span
                      className="font-mono text-[11px] font-bold truncate"
                      style={{ color: pal.labelText }}
                    >
                      {row.chapter}
                    </span>
                  </div>
                  <span
                    className="inline-flex items-center gap-1 font-display text-[11px] font-bold shrink-0"
                    style={{ color: pal.labelText }}
                  >
                    <span>Xem bài</span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-150 group-hover:translate-x-0.5" />
                  </span>
                </div>

                {/* Card Body */}
                <div
                  className={`p-4 flex-1 flex gap-3.5 ${
                    isFeaturedLast ? 'flex-col sm:flex-row sm:items-start' : 'flex-col'
                  }`}
                  style={{ backgroundColor: pal.stickerBg }}
                >
                  <div className="flex items-start gap-3 flex-1 min-w-0">
                    <div
                      className="w-11 h-11 rounded-xl border-2 bg-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                      style={{ borderColor: pal.border }}
                    >
                      <CartridgePixelIcon
                        index={linkedProject ? linkedProject.index : idx + 1}
                        color={pal.hex}
                        size={26}
                      />
                    </div>
                    <div className="min-w-0 space-y-1 flex-1">
                      <h3 className="font-display text-[15.5px] font-bold text-[#181C32] leading-snug">
                        {row.skill}
                      </h3>
                      <p className="text-[12.5px] text-[#334155] leading-relaxed">
                        {row.application}
                      </p>
                    </div>
                  </div>

                  {linkedProject && (
                    <div
                      className={`rounded-xl bg-white/85 border px-3 py-2 text-[11.5px] text-[#475569] leading-relaxed ${
                        isFeaturedLast ? 'sm:max-w-[340px] shrink-0' : 'mt-auto'
                      }`}
                      style={{ borderColor: pal.border }}
                    >
                      <span
                        className="font-mono text-[10px] font-bold uppercase mr-1.5"
                        style={{ color: pal.strongText }}
                      >
                        Rút ra:
                      </span>
                      <span className="line-clamp-2">{linkedProject.keyTakeaway}</span>
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 3. BEFORE -> AFTER GROWTH TRANSFORMATION */}
      <section
        className="rounded-2xl border border-[#DCE4F7] bg-white p-5 space-y-4 animate-stagger"
        style={{ '--i': 4 } as CSSProperties}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#FDF2F8] text-[#DB2777] flex items-center justify-center shrink-0">
            <TrendingUp className="w-4 h-4" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-[#181C32] leading-tight">
              Sự chuyển biến của em trước và sau học phần
            </h2>
            <p className="text-[11.5px] text-[#64748B]">
              Những thay đổi rõ rệt nhất trong cách học tập và ứng dụng công nghệ số của em.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5 items-stretch">
          {/* Before Column */}
          <div className="rounded-2xl border border-[#F1D5DE] bg-[#FFF8FA] p-4 space-y-2.5">
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#BE123C]">
              <Compass className="w-3.5 h-3.5" />
              <span>Trước học phần</span>
            </div>
            <ul className="space-y-2.5 text-[12.5px] sm:text-[13px] text-[#475569] leading-relaxed">
              {SHIFT_ITEMS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-white border border-[#FECDD3] text-[#E11D48] font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{item.before}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* After Column */}
          <div
            className="dm-card-emerald rounded-2xl border border-[#A7F3D0] p-4 space-y-2.5"
            style={{
              background: 'linear-gradient(155deg, #ECFDF5 0%, #EEF2FF 100%)',
            }}
          >
            <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase text-[#047857]">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Sau học phần {profile.className}</span>
            </div>
            <ul className="space-y-2.5 text-[12.5px] sm:text-[13px] text-[#0F172A] leading-relaxed">
              {SHIFT_ITEMS.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full bg-white border border-[#6EE7B7] text-[#059669] font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                    0{idx + 1}
                  </span>
                  <span className="font-medium">{item.after}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="rounded-xl bg-[#F8FAFF] border border-[#DCE4F7] p-3.5 flex items-start gap-2.5">
          <Sparkles className="w-4 h-4 text-[#4F46E5] shrink-0 mt-0.5" />
          <p className="text-[13px] text-[#334155] leading-relaxed">
            {reflection.growthAnalysis}
          </p>
        </div>
      </section>

      {/* 4. TWO HIGHLIGHT INSIGHT CARDS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
        <section
          className="dm-card-emerald rounded-2xl border-2 border-[#6EE7B7] p-5 space-y-2.5 hover-lift animate-stagger"
          style={
            {
              background: 'linear-gradient(150deg, #ECFDF5 0%, #F0FDFA 100%)',
              '--i': 5,
            } as CSSProperties
          }
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#6EE7B7] text-[#059669] flex items-center justify-center shrink-0">
              <Award className="w-[18px] h-[18px]" />
            </div>
            <h2 className="font-display text-lg font-bold text-[#065F46]">
              Điểm em tâm đắc nhất
            </h2>
          </div>
          <p className="text-[13.5px] text-[#064E3B] leading-relaxed">
            {reflection.proudestMoment}
          </p>
        </section>

        <section
          className="dm-card-sky rounded-2xl border-2 border-[#7DD3FC] p-5 space-y-2.5 hover-lift animate-stagger"
          style={
            {
              background: 'linear-gradient(150deg, #F0F9FF 0%, #EEF2FF 100%)',
              '--i': 6,
            } as CSSProperties
          }
        >
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-white border border-[#7DD3FC] text-[#0284C7] flex items-center justify-center shrink-0">
              <Lightbulb className="w-[18px] h-[18px]" />
            </div>
            <h2 className="font-display text-lg font-bold text-[#075985]">
              Thách thức &amp; bài học lớn
            </h2>
          </div>
          <p className="text-[13.5px] text-[#0C4A6E] leading-relaxed">
            {reflection.challenges}
          </p>
        </section>
      </div>

      {/* 5. FUTURE ROADMAP */}
      <section
        className="rounded-2xl border border-[#DCE4F7] bg-white p-5 space-y-3.5 animate-stagger"
        style={{ '--i': 7 } as CSSProperties}
      >
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-[#F5F3FF] text-[#7C3AED] flex items-center justify-center shrink-0">
            <Rocket className="w-4 h-4" />
          </div>
          <h2 className="font-display text-lg font-bold text-[#181C32]">
            Kế hoạch áp dụng trong thời gian tới
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-stretch">
          {reflection.futurePlan.map((step, idx) => {
            const theme = PLAN_THEMES[idx % PLAN_THEMES.length];
            const dmClass =
              idx % 3 === 0
                ? 'dm-card-indigo'
                : idx % 3 === 1
                  ? 'dm-card-pink'
                  : 'dm-card-emerald';
            return (
              <div
                key={idx}
                className={`${dmClass} rounded-2xl border p-4 space-y-2 hover-lift`}
                style={{
                  background: theme.bg,
                  borderColor: theme.border,
                }}
              >
                <span
                  className="inline-block font-mono text-[10.5px] font-bold text-white px-2 py-0.5 rounded-md"
                  style={{ backgroundColor: theme.badgeBg }}
                >
                  {theme.badge}
                </span>
                <p
                  className="dm-plan-text text-[12.5px] sm:text-[13px] leading-relaxed font-medium"
                  style={{ color: theme.text }}
                >
                  {step}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. AI ACADEMIC INTEGRITY DECLARATION CARD */}
      <section
        className="dm-card-indigo rounded-2xl border-2 border-[#C7D2FE] overflow-hidden shadow-[0_6px_20px_rgba(79,70,229,0.06)] animate-stagger"
        style={
          {
            background:
              'linear-gradient(145deg, #EEF2FF 0%, #F5F3FF 52%, #F0F9FF 100%)',
            '--i': 8,
          } as CSSProperties
        }
      >
        <div
          aria-hidden="true"
          className="h-1 w-full"
          style={{
            background: 'linear-gradient(90deg, #3B5BFD 0%, #7C3AED 55%, #0EA5E9 100%)',
          }}
        />
        <div className="p-5 flex flex-col sm:flex-row gap-4 items-start justify-between">
          <div className="space-y-2.5 flex-1 min-w-0">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-white border border-[#C7D2FE] text-[#4338CA] flex items-center justify-center shrink-0 shadow-2xs">
                <ShieldCheck className="w-[18px] h-[18px]" strokeWidth={2.2} />
              </div>
              <div className="min-w-0">
                <div className="text-[10.5px] font-mono font-bold uppercase tracking-wide text-[#4F46E5]">
                  Cam kết liêm chính sử dụng AI
                </div>
                <h2 className="font-display text-lg font-bold text-[#181C32] leading-snug">
                  {AI_DISCLOSURE.title}
                </h2>
              </div>
            </div>

            <p className="text-[13.5px] text-[#334155] leading-[1.78]">
              {AI_DISCLOSURE.body}
            </p>
          </div>

          <div className="w-full sm:w-[136px] shrink-0 rounded-2xl bg-white/95 border border-[#C7D2FE] p-3.5 text-center space-y-1 shadow-2xs self-center sm:self-start">
            <div className="font-display text-3xl font-bold text-[#4338CA] leading-none tabular-nums">
              &gt;80%
            </div>
            <div className="text-[11px] font-semibold text-[#334155] leading-tight">
              Đóng góp cá nhân
            </div>
            <div className="h-1.5 w-full rounded-full bg-[#E0E7FF] overflow-hidden mt-1.5">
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
        className="dm-hero-thankyou rounded-2xl border-2 border-[#A7F3D0] p-5 text-center space-y-1.5 animate-stagger"
        style={
          {
            background:
              'radial-gradient(ellipse 65% 80% at 15% 50%, rgba(167, 243, 208, 0.55) 0%, transparent 70%), radial-gradient(ellipse 65% 80% at 85% 50%, rgba(186, 230, 253, 0.55) 0%, transparent 70%), #FFFFFF',
            '--i': 9,
          } as CSSProperties
        }
      >
        <div className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white border border-[#6EE7B7] text-[#059669] mb-1 animate-glow-breathe">
          <HeartHandshake className="w-[18px] h-[18px]" />
        </div>
        <p className="text-[13.5px] sm:text-sm text-[#065F46] font-semibold leading-relaxed">
          Em xin chân thành cảm ơn thầy cô đã dành thời gian xem Portfolio của em.
        </p>
        <p className="text-xs sm:text-[13px] text-[#047857]">
          Kính chúc thầy cô luôn mạnh khỏe và công tác tốt ạ!
        </p>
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
