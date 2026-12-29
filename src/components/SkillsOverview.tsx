import { useEffect, useState, type CSSProperties } from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpenCheck,
  BrainCircuit,
  FileText,
  FlaskConical,
  FolderOpen,
  GraduationCap,
  HardDrive,
  ImagePlus,
  Landmark,
  Layers,
  MessageCircleHeart,
  MessageSquareCode,
  MonitorPlay,
  Palette,
  Radar,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  Video,
  WandSparkles,
  Wrench,
  type LucideIcon,
} from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';

type ToolCategory = 'all' | 'system' | 'research' | 'ai' | 'collab';

const CATEGORY_TABS: { id: ToolCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'system', label: 'Hệ thống' },
  { id: 'research', label: 'Học thuật' },
  { id: 'ai', label: 'AI & thiết kế' },
  { id: 'collab', label: 'Hợp tác nhóm' },
];

export const RADAR_AXES = [
  { label: ['Quản lý', 'dữ liệu'], score: 0.9 },
  { label: ['Tìm kiếm &', 'lọc thông tin'], score: 0.88 },
  { label: ['Prompt', 'engineering'], score: 0.92 },
  { label: ['Cộng tác', 'trực tuyến'], score: 0.86 },
  { label: ['Ứng dụng AI', 'tạo sinh'], score: 0.84 },
  { label: ['Liêm chính', 'học thuật'], score: 0.94 },
];

export const THINKING_BARS: {
  label: string;
  desc: string;
  percent: number;
  gradient: string;
  textColor: string;
  bg: string;
  icon: LucideIcon;
}[] = [
  {
    label: 'Tư duy phản biện',
    desc: 'Phân tích ưu – nhược điểm nguồn & đầu ra AI',
    percent: 88,
    gradient: 'linear-gradient(90deg, #6366F1 0%, #8B5CF6 100%)',
    textColor: '#4F46E5',
    bg: '#EEF2FF',
    icon: BrainCircuit,
  },
  {
    label: 'Biên tập & kiểm chứng',
    desc: 'Đối chiếu tài liệu gốc, sửa lỗi ngữ nghĩa',
    percent: 90,
    gradient: 'linear-gradient(90deg, #EC4899 0%, #F43F5E 100%)',
    textColor: '#BE185D',
    bg: '#FDF2F8',
    icon: BookOpenCheck,
  },
  {
    label: 'Liêm chính học thuật',
    desc: 'Khai báo minh bạch theo chuẩn ULIS – ĐHQGHN',
    percent: 95,
    gradient: 'linear-gradient(90deg, #10B981 0%, #14B8A6 100%)',
    textColor: '#047857',
    bg: '#ECFDF5',
    icon: ShieldCheck,
  },
  {
    label: 'Tổ chức & trình bày',
    desc: 'Cấu trúc thư mục, slide & học liệu rõ ràng',
    percent: 87,
    gradient: 'linear-gradient(90deg, #0EA5E9 0%, #3B5BFD 100%)',
    textColor: '#0369A1',
    bg: '#F0F9FF',
    icon: Layers,
  },
];

export const TOOLS_USED: {
  name: string;
  role: string;
  category: Exclude<ToolCategory, 'all'>;
  icon: LucideIcon;
  iconColor: string;
  tileBg: string;
  border: string;
}[] = [
  { name: 'File Explorer', role: 'Quản lý tệp', category: 'system', icon: FolderOpen, iconColor: '#D97706', tileBg: '#FEF3C7', border: '#FCD34D' },
  { name: 'Steps Recorder', role: 'Ghi thao tác', category: 'system', icon: MonitorPlay, iconColor: '#0284C7', tileBg: '#E0F2FE', border: '#7DD3FC' },
  { name: 'Google Scholar', role: 'Tra cứu khoa học', category: 'research', icon: GraduationCap, iconColor: '#4338CA', tileBg: '#E0E7FF', border: '#A5B4FC' },
  { name: 'PubMed', role: 'Bài báo thực nghiệm', category: 'research', icon: FlaskConical, iconColor: '#0D9488', tileBg: '#CCFBF1', border: '#5EEAD4' },
  { name: 'PLOS ONE', role: 'Tạp chí mở', category: 'research', icon: BookOpenCheck, iconColor: '#0891B2', tileBg: '#CFFAFE', border: '#67E8F9' },
  { name: 'UNESCO Archive', role: 'Hồ sơ di sản', category: 'research', icon: Landmark, iconColor: '#2563EB', tileBg: '#DBEAFE', border: '#93C5FD' },
  { name: 'Google Gemini', role: 'AI đa phương thức', category: 'ai', icon: Sparkles, iconColor: '#6D28D9', tileBg: '#EDE9FE', border: '#C4B5FD' },
  { name: 'Claude AI', role: 'AI viết & phân tích', category: 'ai', icon: BrainCircuit, iconColor: '#EA580C', tileBg: '#FFEDD5', border: '#FDBA74' },
  { name: 'DALL-E 3', role: 'AI tạo ảnh', category: 'ai', icon: WandSparkles, iconColor: '#DB2777', tileBg: '#FCE7F3', border: '#F9A8D4' },
  { name: 'Midjourney', role: 'AI minh họa', category: 'ai', icon: ImagePlus, iconColor: '#7C3AED', tileBg: '#F3E8FF', border: '#D8B4FE' },
  { name: 'Canva AI', role: 'Thiết kế slide', category: 'ai', icon: Palette, iconColor: '#E11D48', tileBg: '#FFE4E6', border: '#FDA4AF' },
  { name: 'Google Docs', role: 'Soạn thảo nhóm', category: 'collab', icon: FileText, iconColor: '#1D4ED8', tileBg: '#DBEAFE', border: '#93C5FD' },
  { name: 'Google Drive', role: 'Lưu trữ chung', category: 'collab', icon: HardDrive, iconColor: '#059669', tileBg: '#D1FAE5', border: '#6EE7B7' },
  { name: 'Google Meet', role: 'Họp trực tuyến', category: 'collab', icon: Video, iconColor: '#0F766E', tileBg: '#CCFBF1', border: '#5EEAD4' },
  { name: 'Zalo', role: 'Liên lạc nhóm', category: 'collab', icon: MessageCircleHeart, iconColor: '#0369A1', tileBg: '#E0F2FE', border: '#7DD3FC' },
];

function polarPoint(cx: number, cy: number, radius: number, index: number, total: number) {
  const angle = -Math.PI / 2 + (index * 2 * Math.PI) / total;
  return {
    x: cx + radius * Math.cos(angle),
    y: cy + radius * Math.sin(angle),
  };
}

function CountUpNumber({ target, duration = 680 }: { target: number; duration?: number }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVal(target);
      return;
    }

    let rafId = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return <>{val}</>;
}

function HexRadarChart({ isDark = false }: { isDark?: boolean }) {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const width = 430;
  const height = 310;
  const cx = width / 2;
  const cy = height / 2;
  const maxR = 86;
  const total = RADAR_AXES.length;
  const levels = [0.25, 0.5, 0.75, 1];

  const dataPoints = RADAR_AXES.map((axis, idx) =>
    polarPoint(cx, cy, maxR * axis.score, idx, total)
  );
  const dataPolygon = dataPoints.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
  const activeAxis = hoveredIdx !== null ? RADAR_AXES[hoveredIdx] : null;

  return (
    <div className="w-full flex flex-col items-center gap-1.5">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full max-w-[420px] h-auto mx-auto select-none overflow-visible"
        role="img"
        aria-label="Biểu đồ radar năng lực số qua các bài tập"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        <defs>
          <linearGradient id="radarFillGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B5BFD" stopOpacity="0.34" />
            <stop offset="55%" stopColor="#8B5CF6" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#EC4899" stopOpacity="0.3" />
          </linearGradient>
          <linearGradient id="radarStrokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3B5BFD" />
            <stop offset="55%" stopColor="#7C3AED" />
            <stop offset="100%" stopColor="#EC4899" />
          </linearGradient>
        </defs>

        {/* Concentric Hex Rings (rippling outward) */}
        {levels.map((level, levelIdx) => {
          const pts = RADAR_AXES.map((_, idx) => {
            const p = polarPoint(cx, cy, maxR * level, idx, total);
            return `${p.x.toFixed(1)},${p.y.toFixed(1)}`;
          }).join(' ');
          return (
            <polygon
              key={level}
              points={pts}
              fill={
                isDark
                  ? level === 1
                    ? 'rgba(30, 41, 74, 0.72)'
                    : level === 0.5
                      ? 'rgba(99, 102, 241, 0.14)'
                      : 'none'
                  : level === 1
                    ? '#F5F7FF'
                    : level === 0.5
                      ? '#EEF2FF'
                      : 'none'
              }
              fillOpacity={level === 0.5 ? (isDark ? 0.8 : 0.5) : 1}
              stroke={
                isDark
                  ? level === 1
                    ? '#6366F1'
                    : '#334155'
                  : level === 1
                    ? '#A5B4FC'
                    : '#CBD5E1'
              }
              strokeWidth={level === 1 ? 1.4 : 0.9}
              strokeDasharray={level === 0.75 || level === 0.25 ? '3 3' : undefined}
              className="animate-radar-ring"
              style={{ '--i': levelIdx } as CSSProperties}
            />
          );
        })}

        {/* Radial Axes (drawing outward from center) */}
        {RADAR_AXES.map((axis, idx) => {
          const outer = polarPoint(cx, cy, maxR, idx, total);
          const isHovered = hoveredIdx === idx;
          return (
            <line
              key={axis.label.join(' ')}
              x1={cx}
              y1={cy}
              x2={outer.x}
              y2={outer.y}
              stroke={isHovered ? (isDark ? '#A5B4FC' : '#4F46E5') : isDark ? '#334155' : '#CBD5E1'}
              strokeWidth={isHovered ? 1.8 : 0.9}
              className="animate-radar-axis transition-colors duration-150"
              style={{ '--i': idx } as CSSProperties}
            />
          );
        })}

        {/* Animated Breathing Competency Polygon */}
        <polygon
          points={dataPolygon}
          fill="url(#radarFillGrad)"
          stroke="url(#radarStrokeGrad)"
          strokeWidth={2.4}
          strokeLinejoin="round"
          className="animate-radar-poly"
        />

        {/* Animated Data Dots + Soft Expanding Ripple Halos */}
        {dataPoints.map((pt, idx) => {
          const strokeColor = idx % 2 === 0 ? (isDark ? '#818CF8' : '#4F46E5') : (isDark ? '#F472B6' : '#EC4899');
          const isHovered = hoveredIdx === idx;
          return (
            <g
              key={RADAR_AXES[idx].label.join('-')}
              className="cursor-pointer"
              onMouseEnter={() => setHoveredIdx(idx)}
            >
              <circle
                cx={pt.x}
                cy={pt.y}
                r={5.2}
                fill={strokeColor}
                className="animate-radar-halo pointer-events-none"
                style={{ '--i': idx } as CSSProperties}
              />
              <circle
                cx={pt.x}
                cy={pt.y}
                r={isHovered ? 6.4 : 4.8}
                fill={isDark ? '#0F172A' : '#FFFFFF'}
                stroke={strokeColor}
                strokeWidth={isHovered ? 3 : 2.5}
                className="animate-radar-dot transition-all duration-150"
                style={{ '--i': idx } as CSSProperties}
              />
            </g>
          );
        })}

        {/* Axis Labels (staggered smooth entrance + hover highlight) */}
        {RADAR_AXES.map((axis, idx) => {
          const lp = polarPoint(cx, cy, maxR + 24, idx, total);
          const anchor =
            idx === 0 || idx === 3 ? 'middle' : idx === 1 || idx === 2 ? 'start' : 'end';
          const dyStart = idx === 0 ? -12 : idx === 3 ? 6 : -4;
          const isHovered = hoveredIdx === idx;
          return (
            <text
              key={`label-${idx}`}
              x={lp.x}
              y={lp.y + dyStart}
              textAnchor={anchor}
              fill={isHovered ? (isDark ? '#A5B4FC' : '#4338CA') : isDark ? '#E2E8F0' : '#334155'}
              fontSize={isHovered ? '12' : '11.5'}
              fontFamily="Be Vietnam Pro, system-ui, sans-serif"
              fontWeight={isHovered ? '700' : '600'}
              className="animate-radar-label cursor-pointer transition-colors duration-150"
              style={{ '--i': idx } as CSSProperties}
              onMouseEnter={() => setHoveredIdx(idx)}
            >
              {axis.label.map((line, lineIdx) => (
                <tspan key={lineIdx} x={lp.x} dy={lineIdx === 0 ? 0 : 14}>
                  {line}
                </tspan>
              ))}
            </text>
          );
        })}
      </svg>

      {/* Subtle Live Hover Readout */}
      <div className="h-6 flex items-center justify-center">
        {activeAxis ? (
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#EEF2FF] border border-[#C7D2FE] text-[11px] font-semibold text-[#4338CA] animate-lcd-boot">
            <span>{activeAxis.label.join(' ')}</span>
            <span className="text-[#94A3B8]">·</span>
            <span className="font-mono font-bold text-[#DB2777] tabular-nums">
              {Math.round(activeAxis.score * 100)}%
            </span>
          </div>
        ) : (
          <span className="text-[11px] text-[#94A3B8]">
            Rê chuột vào từng đỉnh hoặc nhãn để xem mức độ tự đánh giá
          </span>
        )}
      </div>
    </div>
  );
}

export function SkillsOverview({
  data,
  resolvedTheme = 'light',
  onOpenProjects,
}: {
  data: PortfolioData;
  resolvedTheme?: 'light' | 'dark';
  onOpenProjects: () => void;
}) {
  const isDark = resolvedTheme === 'dark';
  const [activeCategory, setActiveCategory] = useState<ToolCategory>('all');

  const filteredTools =
    activeCategory === 'all'
      ? TOOLS_USED
      : TOOLS_USED.filter((t) => t.category === activeCategory);

  const stats: {
    value: number;
    label: string;
    icon: LucideIcon;
    gradient: string;
    border: string;
    text: string;
    iconBg: string;
  }[] = [
    {
      value: data.projects.length,
      label: 'Báo cáo & học liệu',
      icon: BookMarked,
      gradient: 'linear-gradient(145deg, #EEF2FF 0%, #E0E7FF 100%)',
      border: '#A5B4FC',
      text: '#3730A3',
      iconBg: '#FFFFFF',
    },
    {
      value: TOOLS_USED.length,
      label: 'Công cụ số & AI',
      icon: Wrench,
      gradient: 'linear-gradient(145deg, #FDF2F8 0%, #FCE7F3 100%)',
      border: '#F9A8D4',
      text: '#9D174D',
      iconBg: '#FFFFFF',
    },
    {
      value: 11,
      label: 'Nguồn học thuật',
      icon: GraduationCap,
      gradient: 'linear-gradient(145deg, #F0F9FF 0%, #E0F2FE 100%)',
      border: '#7DD3FC',
      text: '#075985',
      iconBg: '#FFFFFF',
    },
    {
      value: 9,
      label: 'Prompt thử nghiệm',
      icon: MessageSquareCode,
      gradient: 'linear-gradient(145deg, #ECFDF5 0%, #D1FAE5 100%)',
      border: '#6EE7B7',
      text: '#065F46',
      iconBg: '#FFFFFF',
    },
  ];

  return (
    <div className="space-y-5">
      {/* VIBRANT PASTEL HERO BANNER */}
      <section
        className="dm-hero-skills relative overflow-hidden rounded-3xl border-2 border-[#FBCFE8] p-5 sm:p-6 animate-stagger"
        style={
          {
            background:
              'radial-gradient(ellipse 65% 60% at 8% 15%, rgba(251, 207, 232, 0.72) 0%, transparent 65%), radial-gradient(ellipse 60% 60% at 92% 85%, rgba(186, 230, 253, 0.72) 0%, transparent 66%), radial-gradient(ellipse 50% 45% at 78% 12%, rgba(221, 214, 254, 0.65) 0%, transparent 68%), #FFFFFF',
            boxShadow: '0 10px 26px rgba(236, 72, 153, 0.08)',
            '--i': 0,
          } as CSSProperties
        }
      >
        <Sparkles
          aria-hidden="true"
          className="w-4 h-4 text-[#EC4899] absolute top-5 right-[20%] animate-sparkle"
          style={{ animationDelay: '0.2s' }}
        />
        <Sparkles
          aria-hidden="true"
          className="w-3.5 h-3.5 text-[#3B5BFD] absolute bottom-5 right-[34%] animate-sparkle"
          style={{ animationDelay: '1.3s' }}
        />

        <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#DB2777] tracking-wide uppercase">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Tổng quan năng lực · VNU1001 QHF 1 (Nhóm 17)</span>
            </div>
            <h1 className="font-display text-2xl sm:text-[34px] font-bold y2k-gradient-text leading-tight">
              Kỹ năng phát triển qua các bài tập
            </h1>
            <p className="text-[13.5px] text-[#475569] max-w-[54ch]">
              Bức tranh tổng hợp các kỹ năng số, tư duy học thuật và hệ sinh thái công cụ em đã
              rèn luyện xuyên suốt {data.projects.length} báo cáo &amp; học liệu.
            </p>
          </div>

          <button
            type="button"
            onClick={onOpenProjects}
            className="pixel-btn-primary px-4 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer group"
          >
            <span>Xem {data.projects.length} bài tập</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
          </button>
        </div>
      </section>

      {/* 4 COLORFUL PASTEL STAT TILES WITH ICONS */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
        {stats.map((stat, idx) => {
          const Icon = stat.icon;
          const dmClass =
            idx === 0
              ? 'dm-card-indigo'
              : idx === 1
                ? 'dm-card-pink'
                : idx === 2
                  ? 'dm-card-sky'
                  : 'dm-card-emerald';
          const darkText =
            idx === 0
              ? '#A5B4FC'
              : idx === 1
                ? '#F9A8D4'
                : idx === 2
                  ? '#7DD3FC'
                  : '#6EE7B7';
          return (
            <div
              key={stat.label}
              className={`${dmClass} group rounded-2xl border-2 p-4 space-y-2.5 hover-lift animate-stagger`}
              style={
                {
                  background: stat.gradient,
                  borderColor: stat.border,
                  '--i': idx + 1,
                } as CSSProperties
              }
            >
              <div className="flex items-center justify-between gap-2">
                <div
                  className="dm-icon-chip w-9 h-9 rounded-xl border flex items-center justify-center transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                  style={{
                    backgroundColor: isDark ? 'rgba(15, 23, 42, 0.72)' : stat.iconBg,
                    borderColor: stat.border,
                    color: isDark ? darkText : stat.text,
                  }}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={2.2} />
                </div>
                <div
                  className="font-display text-3xl font-bold tabular-nums leading-none"
                  style={{ color: isDark ? darkText : stat.text }}
                >
                  <CountUpNumber target={stat.value} />
                </div>
              </div>
              <div className="text-xs font-semibold text-[#334155] leading-snug">
                {stat.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* MIDDLE ROW: GRADIENT RADAR CHART + ICON COMPETENCY BARS */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
        <div
          className="rounded-2xl border border-[#DCE4F7] bg-white p-5 flex flex-col hover-lift animate-stagger"
          style={{ '--i': 4 } as CSSProperties}
        >
          <div className="flex items-center justify-between gap-2 mb-1">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
                <Radar className="w-4 h-4" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#181C32]">
                Năng lực số
              </h2>
            </div>
            <span className="font-mono text-[10.5px] font-semibold text-[#64748B]">
              6 trục kỹ năng
            </span>
          </div>
          <div className="flex-1 flex items-center justify-center py-2">
            <HexRadarChart isDark={isDark} />
          </div>
        </div>

        <div
          className="rounded-2xl border border-[#DCE4F7] bg-white p-5 flex flex-col justify-between gap-4 hover-lift animate-stagger"
          style={{ '--i': 5 } as CSSProperties}
        >
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-[#FDF2F8] text-[#DB2777] flex items-center justify-center shrink-0">
                <TrendingUp className="w-4 h-4" />
              </div>
              <h2 className="font-display text-lg font-bold text-[#181C32]">
                Năng lực học thuật và tư duy
              </h2>
            </div>

            <div className="space-y-3.5">
              {THINKING_BARS.map((item, idx) => {
                const Icon = item.icon;
                const darkBarColor =
                  idx === 0
                    ? '#A5B4FC'
                    : idx === 1
                      ? '#F9A8D4'
                      : idx === 2
                        ? '#6EE7B7'
                        : '#7DD3FC';
                return (
                  <div key={item.label} className="space-y-1.5 group">
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className="w-6 h-6 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
                          style={{
                            backgroundColor: isDark ? 'rgba(30, 41, 74, 0.9)' : item.bg,
                            color: isDark ? darkBarColor : item.textColor,
                          }}
                        >
                          <Icon className="w-3.5 h-3.5" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-[13px] font-bold text-[#181C32] leading-tight truncate">
                            {item.label}
                          </div>
                          <div className="text-[11px] text-[#64748B] truncate">
                            {item.desc}
                          </div>
                        </div>
                      </div>
                      <span
                        className="font-mono text-xs font-bold tabular-nums shrink-0"
                        style={{ color: isDark ? darkBarColor : item.textColor }}
                      >
                        <CountUpNumber target={item.percent} duration={760} />%
                      </span>
                    </div>
                    <div
                      className="h-2.5 w-full rounded-full overflow-hidden border border-[#E2E8F0]"
                      style={{ backgroundColor: isDark ? '#1E293B' : item.bg }}
                    >
                      <div
                        className="h-full rounded-full animate-bar-fill"
                        style={
                          {
                            width: `${item.percent}%`,
                            background: item.gradient,
                            '--i': idx,
                          } as CSSProperties
                        }
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <p className="text-[11.5px] text-[#64748B] pt-2 border-t border-dashed border-[#E2E8F0]">
            Em tự nhìn nhận lại sau khi hoàn thành trọn bộ {data.projects.length} báo cáo &amp; học
            liệu thực hành học kỳ I.
          </p>
        </div>
      </div>

      {/* BOTTOM INTERACTIVE TOOLS GRID WITH CATEGORY FILTERS */}
      <div
        className="rounded-2xl border border-[#DCE4F7] bg-white p-5 space-y-4 animate-stagger"
        style={{ '--i': 6 } as CSSProperties}
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#ECFDF5] text-[#059669] flex items-center justify-center shrink-0">
              <Wrench className="w-4 h-4" />
            </div>
            <div>
              <h2 className="font-display text-lg font-bold text-[#181C32] leading-tight">
                Công cụ đã sử dụng
              </h2>
              <div className="font-mono text-[10.5px] text-[#64748B]">
                Đang hiển thị {filteredTools.length} / {TOOLS_USED.length} công cụ
              </div>
            </div>
          </div>

          {/* Clean Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Lọc nhóm công cụ"
            className="flex flex-wrap items-center gap-1.5"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-3 py-1 rounded-lg text-[11.5px] font-semibold transition-all duration-150 cursor-pointer whitespace-nowrap border ${
                    isActive
                      ? 'bg-[#3B5BFD] text-white border-[#181C32] shadow-[2px_2px_0_#181C32]'
                      : 'bg-[#F8FAFF] text-[#475569] border-[#DCE4F7] hover:border-[#818CF8] hover:text-[#181C32]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div
          key={activeCategory}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5"
        >
          {filteredTools.map((tool, idx) => {
            const Icon = tool.icon;
            return (
              <div
                key={tool.name}
                className="group flex items-center gap-3 p-2.5 rounded-xl border bg-[#F8FAFF] border-[#E2E8F0] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:border-[#A5B4FC] hover:shadow-[0_6px_16px_rgba(59,91,253,0.1)] animate-stagger"
                style={{ '--i': Math.min(idx, 10) } as CSSProperties}
              >
                <div
                  className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                  style={{
                    backgroundColor: tool.tileBg,
                    borderColor: tool.border,
                    color: tool.iconColor,
                  }}
                >
                  <Icon className="w-[18px] h-[18px]" strokeWidth={2.2} />
                </div>
                <div className="min-w-0">
                  <div className="text-[13px] font-bold text-[#181C32] leading-tight truncate">
                    {tool.name}
                  </div>
                  <div className="text-[11px] text-[#64748B] truncate mt-0.5">
                    {tool.role}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
