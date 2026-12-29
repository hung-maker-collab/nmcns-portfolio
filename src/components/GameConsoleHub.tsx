import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Brush,
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Compass,
  FileText,
  FolderKanban,
  Gamepad2,
  GraduationCap,
  Heart,
  Languages,
  List,
  Monitor,
  Palette,
  RotateCcw,
  Sparkles,
  Target,
  Trophy,
  X,
} from 'lucide-react';
import type {
  PageId,
  PortfolioData,
  ProjectReport,
} from '../types/portfolio';
import { playBeep } from '../utils/storage';
import {
  CARTRIDGE_PALETTE,
  CartridgePixelIcon,
} from './CartridgeArt';
import { ProjectReportView } from './ProjectReportView';
import { ReflectionOverview } from './ReflectionOverview';
import { SkillsOverview, TOOLS_USED } from './SkillsOverview';

type Direction = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
type SnakeTheme = 'classic' | 'digital';
const GRID = 14;
const STUDENT_PORTRAIT_URL = '/assets/portrait-student.jpg';

function roundRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function PixelHandheldEmblem() {
  return (
    <svg
      width="44"
      height="52"
      viewBox="0 0 22 26"
      shapeRendering="crispEdges"
      aria-hidden="true"
      className="mx-auto animate-emblem-bob drop-shadow-[0_6px_12px_rgba(59,91,253,0.22)]"
    >
      <rect x="2" y="1" width="18" height="24" rx="2" fill="#3B5BFD" />
      <rect x="3" y="2" width="16" height="22" rx="1.5" fill="#EEF2FF" />
      <rect x="5" y="4" width="12" height="9" fill="#1E293B" />
      <rect x="6" y="5" width="10" height="7" fill="#BAE6FD" />
      <rect x="8" y="7" width="2" height="2" fill="#3B5BFD" />
      <rect x="12" y="7" width="2" height="2" fill="#EC4899" />
      <rect x="6" y="16" width="2" height="5" fill="#334155" />
      <rect x="4.5" y="17.5" width="5" height="2" fill="#334155" />
      <rect x="13" y="18.5" width="2" height="2" fill="#FACC15" />
      <rect x="16" y="16.5" width="2" height="2" fill="#EC4899" />
    </svg>
  );
}

function StudentAvatar({ fullName }: { fullName: string }) {
  return (
    <div
      className="dm-avatar-box w-24 h-24 mx-auto rounded-2xl border-2 border-[#DCE4F7] flex flex-col items-center justify-center p-2 relative overflow-hidden bg-white shadow-xs"
      style={{
        background:
          'linear-gradient(150deg, #F0F9FF 0%, #FFFFFF 48%, #EEF2FF 100%)',
      }}
      title={fullName}
    >
      <img
        src="/assets/logos/ulis-original.png"
        alt="Logo Trường Đại học Ngoại ngữ – ĐHQGHN (ULIS)"
        className="w-14 h-14 rounded-lg object-cover shadow-2xs"
      />
      <span className="font-mono text-[9.5px] font-bold text-[#233B77] mt-0.5 leading-none">
        ULIS · 26C9
      </span>
      <span
        aria-hidden="true"
        className="w-2 h-2 rounded-full bg-[#34D399] absolute top-1.5 right-1.5"
      />
      <span
        aria-hidden="true"
        className="w-1.5 h-1.5 rounded-full bg-[#F472B6] absolute bottom-1.5 left-1.5"
      />
    </div>
  );
}

function SidebarToc({
  data,
  activePage,
  onNavigate,
  onShowCover,
  soundEnabled,
  onAfterSelect,
}: {
  data: PortfolioData;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
  onShowCover: () => void;
  soundEnabled: boolean;
  onAfterSelect?: () => void;
}) {
  const { profile, projects } = data;

  const choosePage = (page: PageId) => {
    playBeep(soundEnabled, 'select');
    onNavigate(page);
    onAfterSelect?.();
  };

  return (
    <div className="space-y-4">
      {/* Compact Profile Card */}
      <div className="rounded-2xl bg-white border border-[#DCE4F7] px-3.5 py-4 text-center space-y-3">
        <button
          type="button"
          onClick={() => {
            playBeep(soundEnabled, 'select');
            onShowCover();
            onAfterSelect?.();
          }}
          className="block w-full cursor-pointer group"
          title="Quay lại trang bìa"
        >
          <StudentAvatar fullName={profile.fullName} />
        </button>

        <div className="space-y-0.5">
          <div className="text-[10.5px] font-mono text-[#64748B]">Sinh viên</div>
          <div className="font-display text-[14.5px] font-bold text-[#181C32] leading-snug tracking-tight whitespace-nowrap">
            {profile.fullName}
          </div>
          <div className="font-mono text-[11px] font-semibold text-[#3B5BFD]">
            MSSV {profile.studentId}
          </div>
        </div>

        <div className="pt-2.5 border-t border-[#E8EEFA] text-left space-y-1 text-[11.5px] text-[#475569] leading-snug">
          <div>
            <span className="font-semibold text-[#181C32]">Ngành:</span> {profile.major}
          </div>
          <div>
            <span className="font-semibold text-[#181C32]">Lớp:</span> {profile.className}
          </div>
          <div>
            <span className="font-semibold text-[#181C32]">Học kỳ:</span> {profile.semester}
          </div>
        </div>
      </div>

      {/* Table of Contents */}
      <div className="space-y-2">
        <div className="flex items-center justify-center gap-1.5 text-[11.5px] font-display font-bold text-[#4F46E5]">
          <Sparkles className="w-3 h-3" />
          <span>Mục lục</span>
          <Sparkles className="w-3 h-3" />
        </div>

        <button
          type="button"
          onClick={() => choosePage('about')}
          className={`w-full text-left px-3 py-2 rounded-xl text-[13.5px] font-display font-bold transition-colors cursor-pointer ${
            activePage === 'about'
              ? 'bg-white text-[#3B5BFD] border border-[#C7D2FE] shadow-xs'
              : 'text-[#334155] hover:bg-white/70 border border-transparent'
          }`}
        >
          Lời mở đầu
        </button>

        <button
          type="button"
          onClick={() => choosePage('skills')}
          className={`w-full text-left px-3 py-2 rounded-xl text-[13.5px] font-display font-bold transition-colors cursor-pointer ${
            activePage === 'skills'
              ? 'bg-white text-[#DB2777] border border-[#FBCFE8] shadow-xs'
              : 'text-[#334155] hover:bg-white/70 border border-transparent'
          }`}
        >
          Kỹ năng &amp; công cụ
        </button>

        <button
          type="button"
          onClick={() => choosePage('projects')}
          className={`w-full text-left px-3 py-2 rounded-xl text-[13.5px] font-display font-bold transition-colors cursor-pointer flex items-center justify-between gap-2 ${
            activePage === 'projects'
              ? 'bg-white text-[#7C3AED] border border-[#DDD6FE] shadow-xs'
              : 'text-[#334155] hover:bg-white/70 border border-transparent'
          }`}
        >
          <span>Bài tập dự án</span>
          <span
            className={`text-[11px] font-mono font-bold px-1.5 py-0.5 rounded-md tabular-nums ${
              activePage === 'projects'
                ? 'bg-[#EDE9FE] text-[#6D28D9]'
                : 'bg-[#E2E8F0]/70 text-[#64748B]'
            }`}
          >
            {projects.length}
          </span>
        </button>

        <button
          type="button"
          onClick={() => choosePage('reflection')}
          className={`w-full text-left px-3 py-2 rounded-xl text-[13.5px] font-display font-bold transition-colors cursor-pointer ${
            activePage === 'reflection'
              ? 'bg-white text-[#059669] border border-[#A7F3D0] shadow-xs'
              : 'text-[#334155] hover:bg-white/70 border border-transparent'
          }`}
        >
          Tổng kết học kỳ
        </button>
      </div>
    </div>
  );
}

export function GameConsoleHub({
  data,
  showCover,
  activePage,
  selectedProjectId,
  soundEnabled,
  resolvedTheme = 'light',
  onOpenPortfolio,
  onShowCover,
  onNavigate,
  onSelectProject,
  onOpenLightbox,
  onExportPdf,
}: {
  data: PortfolioData;
  showCover: boolean;
  activePage: PageId;
  selectedProjectId: string | null;
  soundEnabled: boolean;
  resolvedTheme?: 'light' | 'dark';
  onOpenPortfolio: () => void;
  onShowCover: () => void;
  onNavigate: (page: PageId) => void;
  onSelectProject: (projectId: string | null) => void;
  onOpenLightbox: (img: { src: string; caption: string; alt: string }) => void;
  onExportPdf: () => void;
}) {
  const { profile, projects } = data;
  const [snakeMode, setSnakeMode] = useState(false);
  const [snakeTheme, setSnakeTheme] = useState<SnakeTheme>('classic');
  const [snakeScore, setSnakeScore] = useState(0);
  const [snakeBestScore, setSnakeBestScore] = useState<number>(() => {
    try {
      const saved = window.localStorage.getItem('portfolio_snake_best');
      const parsed = saved ? Number(saved) : 0;
      return Number.isFinite(parsed) && parsed > 0 ? parsed : 0;
    } catch {
      return 0;
    }
  });
  const [snakeOver, setSnakeOver] = useState(false);
  const [foodPos, setFoodPos] = useState<{ x: number; y: number }>({ x: 10, y: 5 });
  const [activeToolIdx, setActiveToolIdx] = useState(0);
  const [collectedToolIdxs, setCollectedToolIdxs] = useState<number[]>([]);
  const [lastEatenToast, setLastEatenToast] = useState<{ name: string; color: string; id: number } | null>(null);
  const [mobileTocOpen, setMobileTocOpen] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const snakeRef = useRef<{ x: number; y: number }[]>([
    { x: 6, y: 7 },
    { x: 5, y: 7 },
    { x: 4, y: 7 },
  ]);
  const dirRef = useRef<Direction>('RIGHT');
  const foodRef = useRef<{ x: number; y: number }>({ x: 10, y: 5 });
  const activeToolIdxRef = useRef(0);
  const collectedRef = useRef<number[]>([]);
  const snakeThemeRef = useRef<SnakeTheme>('classic');
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    snakeThemeRef.current = snakeTheme;
  }, [snakeTheme]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const selectedIndex = selectedProjectId
    ? projects.findIndex((p) => p.id === selectedProjectId)
    : -1;
  const selectedProject: ProjectReport | null =
    activePage === 'projects' && selectedIndex >= 0 ? projects[selectedIndex] : null;
  const prevProject = selectedIndex > 0 ? projects[selectedIndex - 1] : null;
  const nextProject =
    selectedIndex >= 0 && selectedIndex < projects.length - 1
      ? projects[selectedIndex + 1]
      : null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [showCover, activePage, selectedProjectId, snakeMode]);

  useEffect(() => {
    if (snakeMode) {
      setSnakeMode(false);
    }
    setMobileTocOpen(false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showCover, activePage, selectedProjectId]);

  const pickNextToolIdx = useCallback((excludeIdx?: number) => {
    const allIdxs = TOOLS_USED.map((_, i) => i);
    const uncollected = allIdxs.filter(
      (i) => !collectedRef.current.includes(i) && i !== excludeIdx
    );
    const pool =
      uncollected.length > 0
        ? uncollected
        : allIdxs.filter((i) => i !== excludeIdx);
    const nextIdx = pool[Math.floor(Math.random() * pool.length)] ?? 0;
    activeToolIdxRef.current = nextIdx;
    setActiveToolIdx(nextIdx);
  }, []);

  const spawnFood = useCallback((advanceTool = false) => {
    const body = snakeRef.current;
    let next = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
    let guard = 0;
    while (body.some((s) => s.x === next.x && s.y === next.y) && guard < 120) {
      next = { x: Math.floor(Math.random() * GRID), y: Math.floor(Math.random() * GRID) };
      guard++;
    }
    foodRef.current = next;
    setFoodPos(next);
    if (advanceTool) {
      pickNextToolIdx(activeToolIdxRef.current);
    }
  }, [pickNextToolIdx]);

  const resetSnake = useCallback(() => {
    snakeRef.current = [
      { x: 6, y: 7 },
      { x: 5, y: 7 },
      { x: 4, y: 7 },
    ];
    dirRef.current = 'RIGHT';
    collectedRef.current = [];
    setCollectedToolIdxs([]);
    setLastEatenToast(null);
    setSnakeScore(0);
    setSnakeOver(false);
    spawnFood(false);
    pickNextToolIdx();
  }, [spawnFood, pickNextToolIdx]);

  const handleDirection = useCallback(
    (dir: Direction) => {
      if (!snakeMode) return;
      const cur = dirRef.current;
      if (
        (dir === 'UP' && cur === 'DOWN') ||
        (dir === 'DOWN' && cur === 'UP') ||
        (dir === 'LEFT' && cur === 'RIGHT') ||
        (dir === 'RIGHT' && cur === 'LEFT')
      ) {
        return;
      }
      dirRef.current = dir;
    },
    [snakeMode]
  );

  useEffect(() => {
    if (!snakeMode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      if (['arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        e.preventDefault();
      }
      if (key === 'arrowup' || key === 'w') handleDirection('UP');
      if (key === 'arrowdown' || key === 's') handleDirection('DOWN');
      if (key === 'arrowleft' || key === 'a') handleDirection('LEFT');
      if (key === 'arrowright' || key === 'd') handleDirection('RIGHT');
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [snakeMode, handleDirection]);

  useEffect(() => {
    if (!snakeMode) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const draw = () => {
      const cell = canvas.width / GRID;
      const isDigital = snakeTheme === 'digital';
      const isDark = resolvedTheme === 'dark';

      if (isDigital) {
        // Digital checkerboard canvas with crisp depth (light pastel / midnight neon)
        const bgGrad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        if (isDark) {
          bgGrad.addColorStop(0, '#0F172A');
          bgGrad.addColorStop(0.5, '#131D36');
          bgGrad.addColorStop(1, '#1E1535');
        } else {
          bgGrad.addColorStop(0, '#EEF2FF');
          bgGrad.addColorStop(0.5, '#F0F9FF');
          bgGrad.addColorStop(1, '#FDF2F8');
        }
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        for (let r = 0; r < GRID; r++) {
          for (let c = 0; c < GRID; c++) {
            if ((r + c) % 2 === 0) {
              ctx.fillStyle = isDark
                ? 'rgba(148, 163, 255, 0.075)'
                : 'rgba(255, 255, 255, 0.56)';
              ctx.fillRect(c * cell, r * cell, cell, cell);
            }
          }
        }

        // Subtle intersection circuit dots
        ctx.fillStyle = isDark
          ? 'rgba(129, 140, 248, 0.28)'
          : 'rgba(99, 102, 241, 0.2)';
        for (let r = 1; r < GRID; r += 2) {
          for (let c = 1; c < GRID; c += 2) {
            ctx.beginPath();
            ctx.arc(c * cell, r * cell, 1.3, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Soft glowing target halo underneath the active tool icon overlay
        const fx = (foodRef.current.x + 0.5) * cell;
        const fy = (foodRef.current.y + 0.5) * cell;
        const halo = ctx.createRadialGradient(fx, fy, cell * 0.15, fx, fy, cell * 0.95);
        halo.addColorStop(0, isDark ? 'rgba(167, 139, 250, 0.45)' : 'rgba(99, 102, 241, 0.28)');
        halo.addColorStop(1, 'rgba(236, 72, 153, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath();
        ctx.arc(fx, fy, cell * 0.95, 0, Math.PI * 2);
        ctx.fill();

        // Rounded tapering gradient tech snake with soft drop shadow
        const total = snakeRef.current.length;
        for (let idx = total - 1; idx >= 0; idx--) {
          const seg = snakeRef.current[idx];
          const ratio = total > 1 ? idx / (total - 1) : 0;
          const inset = idx === 0 ? 1.2 : 1.5 + ratio * 2.2;
          const x = seg.x * cell + inset;
          const y = seg.y * cell + inset;
          const size = cell - inset * 2;

          ctx.save();
          ctx.shadowColor = isDark
            ? idx === 0
              ? 'rgba(96, 165, 250, 0.65)'
              : 'rgba(192, 132, 252, 0.4)'
            : idx === 0
              ? 'rgba(59, 91, 253, 0.34)'
              : 'rgba(124, 58, 237, 0.2)';
          ctx.shadowBlur = idx === 0 ? (isDark ? 12 : 8) : isDark ? 8 : 5;
          ctx.shadowOffsetY = isDark ? 0 : 2;

          if (idx === 0) {
            const headGrad = ctx.createLinearGradient(x, y, x + size, y + size);
            headGrad.addColorStop(0, isDark ? '#60A5FA' : '#3B5BFD');
            headGrad.addColorStop(1, isDark ? '#818CF8' : '#6366F1');
            ctx.fillStyle = headGrad;
            roundRectPath(ctx, x, y, size, size, 7);
            ctx.fill();
            ctx.restore();

            // Subtle glossy highlight on head
            ctx.fillStyle = 'rgba(255, 255, 255, 0.32)';
            roundRectPath(ctx, x + 2.5, y + 2, size - 5, size * 0.32, 3);
            ctx.fill();

            // Cute expressive eyes pointing along current direction
            ctx.fillStyle = '#FFFFFF';
            const d = dirRef.current;
            const e1 =
              d === 'RIGHT'
                ? [x + size - 6.5, y + 6]
                : d === 'LEFT'
                  ? [x + 6.5, y + 6]
                  : d === 'UP'
                    ? [x + 6, y + 6.5]
                    : [x + 6, y + size - 6.5];
            const e2 =
              d === 'RIGHT'
                ? [x + size - 6.5, y + size - 6]
                : d === 'LEFT'
                  ? [x + 6.5, y + size - 6]
                  : d === 'UP'
                    ? [x + size - 6, y + 6.5]
                    : [x + size - 6, y + size - 6.5];

            ctx.beginPath();
            ctx.arc(e1[0], e1[1], 2.5, 0, Math.PI * 2);
            ctx.arc(e2[0], e2[1], 2.5, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = '#0F172A';
            ctx.beginPath();
            ctx.arc(e1[0], e1[1], 1.2, 0, Math.PI * 2);
            ctx.arc(e2[0], e2[1], 1.2, 0, Math.PI * 2);
            ctx.fill();
          } else {
            const rCol = isDark
              ? Math.round(129 + (244 - 129) * ratio)
              : Math.round(99 + (236 - 99) * ratio);
            const gCol = isDark
              ? Math.round(140 + (114 - 140) * ratio)
              : Math.round(102 + (72 - 102) * ratio);
            const bCol = isDark
              ? Math.round(248 + (182 - 248) * ratio)
              : Math.round(241 + (153 - 241) * ratio);
            ctx.fillStyle = `rgb(${rCol}, ${gCol}, ${bCol})`;
            roundRectPath(ctx, x, y, size, size, Math.max(4, 6 - ratio * 2));
            ctx.fill();
            ctx.restore();
          }
        }
      } else {
        // Classic checkerboard theme (mint pastel / deep emerald night)
        ctx.fillStyle = isDark ? '#0B221B' : '#ECFDF5';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        for (let r = 0; r < GRID; r++) {
          for (let c = 0; c < GRID; c++) {
            if ((r + c) % 2 === 0) {
              ctx.fillStyle = isDark
                ? 'rgba(52, 211, 153, 0.08)'
                : 'rgba(255, 255, 255, 0.55)';
              ctx.fillRect(c * cell, r * cell, cell, cell);
            }
          }
        }

        // Crisp glossy pink food square
        const fx = foodRef.current.x * cell + 3;
        const fy = foodRef.current.y * cell + 3;
        const fs = cell - 6;
        ctx.save();
        ctx.shadowColor = isDark
          ? 'rgba(244, 114, 182, 0.72)'
          : 'rgba(236, 72, 153, 0.35)';
        ctx.shadowBlur = isDark ? 12 : 7;
        ctx.fillStyle = isDark ? '#F472B6' : '#EC4899';
        roundRectPath(ctx, fx, fy, fs, fs, 4.5);
        ctx.fill();
        ctx.restore();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
        roundRectPath(ctx, fx + 2.5, fy + 2, fs * 0.45, fs * 0.25, 2);
        ctx.fill();

        // Crisp emerald retro snake with tiny eyes on head
        const total = snakeRef.current.length;
        for (let idx = total - 1; idx >= 0; idx--) {
          const seg = snakeRef.current[idx];
          const x = seg.x * cell + 2;
          const y = seg.y * cell + 2;
          const size = cell - 4;
          ctx.save();
          if (isDark) {
            ctx.shadowColor = idx === 0 ? 'rgba(52, 211, 153, 0.55)' : 'rgba(16, 185, 129, 0.28)';
            ctx.shadowBlur = idx === 0 ? 10 : 5;
          }
          ctx.fillStyle = isDark
            ? idx === 0
              ? '#34D399'
              : '#10B981'
            : idx === 0
              ? '#059669'
              : '#34D399';
          roundRectPath(ctx, x, y, size, size, idx === 0 ? 5 : 3.5);
          ctx.fill();
          ctx.restore();

          if (idx === 0) {
            ctx.fillStyle = '#FFFFFF';
            const d = dirRef.current;
            const e1 =
              d === 'RIGHT'
                ? [x + size - 5, y + 5]
                : d === 'LEFT'
                  ? [x + 5, y + 5]
                  : d === 'UP'
                    ? [x + 5, y + 5]
                    : [x + 5, y + size - 5];
            const e2 =
              d === 'RIGHT'
                ? [x + size - 5, y + size - 5]
                : d === 'LEFT'
                  ? [x + 5, y + size - 5]
                  : d === 'UP'
                    ? [x + size - 5, y + 5]
                    : [x + size - 5, y + size - 5];
            ctx.beginPath();
            ctx.arc(e1[0], e1[1], 1.9, 0, Math.PI * 2);
            ctx.arc(e2[0], e2[1], 1.9, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = '#064E3B';
            ctx.beginPath();
            ctx.arc(e1[0], e1[1], 0.9, 0, Math.PI * 2);
            ctx.arc(e2[0], e2[1], 0.9, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    draw();
    if (snakeOver) return;

    const timer = window.setInterval(() => {
      const body = [...snakeRef.current];
      const head = { ...body[0] };
      if (dirRef.current === 'UP') head.y -= 1;
      if (dirRef.current === 'DOWN') head.y += 1;
      if (dirRef.current === 'LEFT') head.x -= 1;
      if (dirRef.current === 'RIGHT') head.x += 1;

      if (
        head.x < 0 ||
        head.x >= GRID ||
        head.y < 0 ||
        head.y >= GRID ||
        body.some((s) => s.x === head.x && s.y === head.y)
      ) {
        setSnakeOver(true);
        playBeep(soundEnabled, 'back');
        return;
      }

      body.unshift(head);
      if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
        setSnakeScore((s) => {
          const nextScore = s + 1;
          setSnakeBestScore((best) => {
            if (nextScore > best) {
              try {
                window.localStorage.setItem('portfolio_snake_best', String(nextScore));
              } catch {
                // ignore storage errors
              }
              return nextScore;
            }
            return best;
          });
          return nextScore;
        });
        playBeep(soundEnabled, 'score');
        if (snakeThemeRef.current === 'digital') {
          const eatenIdx = activeToolIdxRef.current;
          const eatenTool = TOOLS_USED[eatenIdx];
          if (!collectedRef.current.includes(eatenIdx)) {
            const updated = [...collectedRef.current, eatenIdx];
            collectedRef.current = updated;
            setCollectedToolIdxs(updated);
          }
          if (eatenTool) {
            setLastEatenToast({
              name: eatenTool.name,
              color: eatenTool.iconColor,
              id: Date.now(),
            });
            if (toastTimerRef.current !== null) {
              window.clearTimeout(toastTimerRef.current);
            }
            toastTimerRef.current = window.setTimeout(() => {
              setLastEatenToast(null);
            }, 1300);
          }
          spawnFood(true);
        } else {
          spawnFood(false);
        }
      } else {
        body.pop();
      }
      snakeRef.current = body;
      draw();
    }, 170);

    return () => window.clearInterval(timer);
  }, [snakeMode, snakeOver, snakeTheme, resolvedTheme, spawnFood, soundEnabled]);

  const handleToggleGame = () => {
    playBeep(soundEnabled, 'select');
    if (!snakeMode) {
      resetSnake();
      setSnakeMode(true);
    } else {
      setSnakeMode(false);
    }
  };

  return (
    <div className="w-full max-w-[1220px] mx-auto animate-console-enter">
      {/* Main Clean Frameless Pastel Portfolio Card */}
      <div className="bg-white border border-[#DCE4F7] rounded-3xl shadow-[0_18px_50px_rgba(79,70,229,0.08)]">
        {/* Slim Utility Header Bar */}
        <div className="rounded-t-3xl px-4 sm:px-6 py-2.5 bg-[#F8FAFF] border-b border-[#E2E8F0] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            {!showCover && !snakeMode && (
              <button
                type="button"
                onClick={() => setMobileTocOpen((v) => !v)}
                className="md:hidden inline-flex items-center gap-1 text-xs font-semibold text-[#3B5BFD] px-2.5 py-1 rounded-lg bg-[#EEF2FF] cursor-pointer shrink-0"
              >
                {mobileTocOpen ? <X className="w-3.5 h-3.5" /> : <List className="w-3.5 h-3.5" />}
                <span>Mục lục</span>
              </button>
            )}
            <span className="font-mono text-[11px] font-semibold text-[#525D7A] truncate">
              {profile.fullName}
              <span className="hidden sm:inline text-[#94A3B8]"> · </span>
              <span className="hidden sm:inline text-[#4F46E5]">VNU1001 QHF 1 (Nhóm 17)</span>
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleGame}
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg border-2 border-[#181C32] text-xs font-display font-bold tracking-wide text-white shadow-[2px_2px_0_#181C32] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[3px_3px_0_#181C32] active:translate-y-0.5 active:shadow-[1px_1px_0_#181C32] whitespace-nowrap shrink-0 cursor-pointer group ${
              snakeMode
                ? 'bg-gradient-to-r from-[#3B5BFD] to-[#6366F1]'
                : 'bg-gradient-to-r from-[#10B981] to-[#059669]'
            }`}
          >
            <Gamepad2 className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-rotate-12 group-hover:scale-110" />
            <span>{snakeMode ? 'Về Portfolio' : 'Chơi rắn'}</span>
          </button>
        </div>

        {/* MAIN CONTENT BODY */}
        {snakeMode ? (() => {
          const isDigital = snakeTheme === 'digital';
          const currentTool = TOOLS_USED[activeToolIdx] ?? TOOLS_USED[0];
          const CurrentToolIcon = currentTool.icon;
          const progressPct = Math.round((collectedToolIdxs.length / TOOLS_USED.length) * 100);
          const completedAll = collectedToolIdxs.length === TOOLS_USED.length;
          return (
            <div
              className={`relative overflow-hidden rounded-b-3xl min-h-[600px] flex flex-col items-center gap-5 p-5 sm:p-8 text-center animate-lcd-boot ${
                isDigital ? 'dm-hero-snake-digital' : 'dm-hero-snake-classic'
              }`}
              style={{
                background: isDigital
                  ? 'radial-gradient(ellipse 65% 55% at 12% 10%, rgba(186, 230, 253, 0.52) 0%, transparent 65%), radial-gradient(ellipse 60% 55% at 88% 88%, rgba(251, 207, 232, 0.48) 0%, transparent 65%), radial-gradient(ellipse 45% 45% at 75% 16%, rgba(221, 214, 254, 0.45) 0%, transparent 68%), #FFFFFF'
                  : 'radial-gradient(ellipse 65% 55% at 14% 12%, rgba(167, 243, 208, 0.5) 0%, transparent 65%), radial-gradient(ellipse 60% 55% at 86% 86%, rgba(186, 230, 253, 0.4) 0%, transparent 65%), #FFFFFF',
              }}
            >
              {/* Soft Drifting Pastel Ambient Orbs */}
              <span
                aria-hidden="true"
                className={`w-48 h-48 rounded-full blur-3xl absolute -top-12 -left-12 animate-orb-drift pointer-events-none ${
                  isDigital ? 'bg-[#C7D2FE]/55' : 'bg-[#A7F3D0]/55'
                }`}
              />
              <span
                aria-hidden="true"
                className={`w-52 h-52 rounded-full blur-3xl absolute -bottom-14 -right-12 animate-orb-drift-slow pointer-events-none ${
                  isDigital ? 'bg-[#FBCFE8]/55' : 'bg-[#BAE6FD]/50'
                }`}
              />
              <Sparkles
                aria-hidden="true"
                className={`w-4 h-4 absolute top-10 left-[10%] animate-sparkle pointer-events-none ${
                  isDigital ? 'text-[#7C3AED]' : 'text-[#10B981]'
                }`}
              />
              <Sparkles
                aria-hidden="true"
                className={`w-4 h-4 absolute top-14 right-[11%] animate-sparkle pointer-events-none ${
                  isDigital ? 'text-[#EC4899]' : 'text-[#059669]'
                }`}
                style={{ animationDelay: '1.1s' }}
              />

              {/* Arcade Title + Theme Switcher */}
              <div className="relative z-10 space-y-2.5 flex flex-col items-center">
                <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/90 border border-[#DCE4F7] shadow-2xs text-[#4F46E5]">
                  <Gamepad2 className="w-3 h-3 text-[#EC4899]" />
                  <span>Góc thư giãn · Mini Game</span>
                </div>

                <h2
                  className={`font-display text-3xl sm:text-4xl font-bold leading-tight ${
                    isDigital
                      ? 'y2k-gradient-text'
                      : 'bg-gradient-to-r from-[#059669] via-[#10B981] to-[#0284C7] bg-clip-text text-transparent'
                  }`}
                >
                  Rắn săn mồi
                </h2>

                {/* Theme Selector: Classic vs Công nghệ số */}
                <div className="flex flex-col items-center gap-2">
                  <div
                    role="tablist"
                    aria-label="Chọn giao diện trò chơi rắn"
                    className="inline-flex items-center gap-1.5 p-1.5 rounded-2xl bg-white/90 backdrop-blur-xs border border-[#DCE4F7] shadow-[0_6px_18px_rgba(79,70,229,0.08)]"
                  >
                    <button
                      type="button"
                      role="tab"
                      aria-selected={!isDigital}
                      onClick={() => {
                        playBeep(soundEnabled, 'select');
                        setSnakeTheme('classic');
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-display font-bold transition-all cursor-pointer ${
                        !isDigital
                          ? 'bg-gradient-to-r from-[#059669] to-[#10B981] text-white border border-[#181C32] shadow-[2px_2px_0_#181C32]'
                          : 'text-[#475569] hover:text-[#181C32] border border-transparent'
                      }`}
                    >
                      <Gamepad2 className="w-3.5 h-3.5" />
                      <span>Classic</span>
                    </button>
                    <button
                      type="button"
                      role="tab"
                      aria-selected={isDigital}
                      onClick={() => {
                        playBeep(soundEnabled, 'select');
                        setSnakeTheme('digital');
                      }}
                      className={`relative inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-display font-bold transition-all cursor-pointer ${
                        isDigital
                          ? 'bg-gradient-to-r from-[#3B5BFD] via-[#7C3AED] to-[#EC4899] text-white border border-[#181C32] shadow-[2px_2px_0_#181C32]'
                          : 'bg-gradient-to-r from-[#EEF2FF] via-[#F5F3FF] to-[#FDF2F8] text-[#4338CA] border border-[#818CF8] shadow-[0_0_0_3px_rgba(99,102,241,0.16),0_6px_16px_rgba(99,102,241,0.22)] hover:-translate-y-0.5 hover:border-[#4F46E5] animate-glow-breathe'
                      }`}
                    >
                      {!isDigital && (
                        <span
                          aria-hidden="true"
                          className="absolute -top-1 -right-1 flex h-2.5 w-2.5"
                        >
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#EC4899] opacity-80" />
                          <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#EC4899] border border-white" />
                        </span>
                      )}
                      <Sparkles
                        className={`w-3.5 h-3.5 ${!isDigital ? 'text-[#EC4899] animate-sparkle' : ''}`}
                      />
                      <span>Công nghệ số</span>
                      {!isDigital && (
                        <span className="text-[9.5px] font-mono font-bold uppercase tracking-wide px-1.5 py-0.5 rounded bg-gradient-to-r from-[#4F46E5] to-[#EC4899] text-white leading-none">
                          Mới
                        </span>
                      )}
                    </button>
                  </div>

                  {/* Friendly eye-catching nudge when opening in Classic mode */}
                  {!isDigital && (
                    <button
                      type="button"
                      onClick={() => {
                        playBeep(soundEnabled, 'select');
                        setSnakeTheme('digital');
                      }}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-gradient-to-r from-[#EEF2FF] to-[#FDF2F8] border border-[#C7D2FE] text-[11px] font-semibold text-[#4338CA] hover:border-[#818CF8] hover:shadow-xs transition-all cursor-pointer"
                    >
                      <Sparkles className="w-3 h-3 text-[#EC4899]" />
                      <span>
                        Thử ngay theme <strong>Công nghệ số</strong> để săn biểu tượng 15 công cụ
                        của môn học ạ!
                      </span>
                    </button>
                  )}

                  {/* Small animated clickable notice telling user to scroll down for the explanation */}
                  {isDigital && (
                    <button
                      type="button"
                      onClick={() => {
                        playBeep(soundEnabled, 'select');
                        document
                          .getElementById('snake-meaning-card')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      }}
                      className="animate-scroll-notice inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-gradient-to-r from-[#EEF2FF] via-[#F5F3FF] to-[#FDF2F8] border border-[#A5B4FC] text-[11.5px] font-semibold text-[#4338CA] hover:border-[#6366F1] transition-colors cursor-pointer"
                    >
                      <span
                        aria-hidden="true"
                        className="relative w-4.5 h-4.5 rounded-full bg-white border border-[#C7D2FE] flex items-center justify-center shrink-0 shadow-2xs"
                      >
                        <ChevronDown className="w-3 h-3 text-[#EC4899] animate-bounce" strokeWidth={2.6} />
                      </span>
                      <span className="relative z-10">
                        Kéo xuống dưới để xem giải thích vì sao có trò chơi này ạ
                      </span>
                      <Sparkles
                        aria-hidden="true"
                        className="w-3 h-3 text-[#7C3AED] animate-sparkle shrink-0"
                      />
                    </button>
                  )}
                </div>
              </div>

              {/* MAIN ARCADE STAGE: Glowing Board + Side HUD Card */}
              <div className="relative z-10 w-full max-w-[790px] flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6">
                {/* LEFT: Board Frame + Tactile D-Pad */}
                <div className="flex flex-col items-center gap-4 shrink-0">
                  {/* Sleek Glowing Board Bezel */}
                  <div
                    className={`p-2.5 rounded-3xl border-2 shadow-[0_14px_34px_rgba(79,70,229,0.12)] transition-all ${
                      isDigital
                        ? 'dm-snake-bezel-digital bg-gradient-to-br from-[#EEF2FF] via-[#FFFFFF] to-[#FDF2F8] border-[#A5B4FC]'
                        : 'dm-snake-bezel-classic bg-gradient-to-br from-[#ECFDF5] via-[#FFFFFF] to-[#F0F9FF] border-[#6EE7B7]'
                    }`}
                  >
                    <div
                      className={`relative w-[280px] h-[280px] sm:w-[336px] sm:h-[336px] border-2 rounded-2xl overflow-hidden transition-colors shadow-inner ${
                        isDigital ? 'border-[#4F46E5]' : 'border-[#059669]'
                      }`}
                    >
                      <canvas
                        ref={canvasRef}
                        width={336}
                        height={336}
                        className="block w-full h-full"
                      />

                      {/* Crisp Digital Tool Icon Overlay on the Board */}
                      {isDigital && !snakeOver && (
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute flex items-center justify-center transition-none"
                          style={{
                            left: `${(foodPos.x / GRID) * 100}%`,
                            top: `${(foodPos.y / GRID) * 100}%`,
                            width: `${100 / GRID}%`,
                            height: `${100 / GRID}%`,
                          }}
                        >
                          <div
                            className="w-[96%] h-[96%] rounded-md border flex items-center justify-center shadow-[0_2px_8px_rgba(79,70,229,0.32)] animate-pulse"
                            style={{
                              backgroundColor: currentTool.tileBg,
                              borderColor: currentTool.iconColor,
                              color: currentTool.iconColor,
                            }}
                          >
                            <CurrentToolIcon className="w-[74%] h-[74%]" strokeWidth={2.5} />
                          </div>
                        </div>
                      )}

                      {/* Brief Collected Tool Toast */}
                      {isDigital && lastEatenToast && !snakeOver && (
                        <div
                          key={lastEatenToast.id}
                          className="pointer-events-none absolute top-2.5 left-1/2 -translate-x-1/2 px-3 py-1 rounded-full bg-white/95 border border-[#C7D2FE] shadow-md text-[11.5px] font-bold whitespace-nowrap animate-lcd-boot"
                          style={{ color: lastEatenToast.color }}
                        >
                          +1 {lastEatenToast.name}
                        </div>
                      )}

                      {snakeOver && (
                        <div className="absolute inset-0 bg-white/92 backdrop-blur-sm flex flex-col items-center justify-center gap-3 p-5 animate-lcd-boot">
                          <div className="w-11 h-11 rounded-2xl bg-[#FDF2F8] border-2 border-[#FBCFE8] text-[#DB2777] flex items-center justify-center">
                            <Trophy className="w-5 h-5" />
                          </div>
                          <div className="font-display text-2xl font-bold text-[#181C32]">
                            Kết thúc lượt chơi
                          </div>
                          <div className="space-y-0.5 font-mono text-sm text-[#334155] tabular-nums">
                            <div>
                              Điểm: <strong className="text-[#4F46E5]">{snakeScore}</strong> · Kỷ
                              lục: <strong className="text-[#059669]">{snakeBestScore}</strong>
                            </div>
                            {isDigital && (
                              <div className="text-xs text-[#64748B]">
                                Đã thu thập {collectedToolIdxs.length}/{TOOLS_USED.length} công cụ số
                              </div>
                            )}
                          </div>
                          <button
                            type="button"
                            onClick={resetSnake}
                            className="pixel-btn-primary px-5 py-2.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                          >
                            <RotateCcw className="w-3.5 h-3.5" />
                            <span>Chơi lại</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Tactile Keycap Arrow Controls */}
                  <div className="flex flex-col items-center gap-2">
                    <div
                      className="grid grid-cols-3 grid-rows-2 gap-1.5 w-[150px]"
                      aria-label="Điều khiển rắn săn mồi"
                    >
                      <div />
                      <button
                        type="button"
                        aria-label="Lên"
                        onClick={() => handleDirection('UP')}
                        className={`h-11 bg-white border-2 active:translate-y-0.5 active:shadow-none flex items-center justify-center rounded-xl cursor-pointer transition-all ${
                          isDigital
                            ? 'border-[#C7D2FE] shadow-[0_3px_0_#C7D2FE] hover:border-[#6366F1] hover:bg-[#EEF2FF]'
                            : 'border-[#A7F3D0] shadow-[0_3px_0_#A7F3D0] hover:border-[#059669] hover:bg-[#ECFDF5]'
                        }`}
                      >
                        <ChevronUp className="w-4.5 h-4.5 text-[#181C32]" strokeWidth={2.5} />
                      </button>
                      <div />
                      <button
                        type="button"
                        aria-label="Trái"
                        onClick={() => handleDirection('LEFT')}
                        className={`h-11 bg-white border-2 active:translate-y-0.5 active:shadow-none flex items-center justify-center rounded-xl cursor-pointer transition-all ${
                          isDigital
                            ? 'border-[#C7D2FE] shadow-[0_3px_0_#C7D2FE] hover:border-[#6366F1] hover:bg-[#EEF2FF]'
                            : 'border-[#A7F3D0] shadow-[0_3px_0_#A7F3D0] hover:border-[#059669] hover:bg-[#ECFDF5]'
                        }`}
                      >
                        <ChevronLeft className="w-4.5 h-4.5 text-[#181C32]" strokeWidth={2.5} />
                      </button>
                      <button
                        type="button"
                        aria-label="Xuống"
                        onClick={() => handleDirection('DOWN')}
                        className={`h-11 bg-white border-2 active:translate-y-0.5 active:shadow-none flex items-center justify-center rounded-xl cursor-pointer transition-all ${
                          isDigital
                            ? 'border-[#C7D2FE] shadow-[0_3px_0_#C7D2FE] hover:border-[#6366F1] hover:bg-[#EEF2FF]'
                            : 'border-[#A7F3D0] shadow-[0_3px_0_#A7F3D0] hover:border-[#059669] hover:bg-[#ECFDF5]'
                        }`}
                      >
                        <ChevronDown className="w-4.5 h-4.5 text-[#181C32]" strokeWidth={2.5} />
                      </button>
                      <button
                        type="button"
                        aria-label="Phải"
                        onClick={() => handleDirection('RIGHT')}
                        className={`h-11 bg-white border-2 active:translate-y-0.5 active:shadow-none flex items-center justify-center rounded-xl cursor-pointer transition-all ${
                          isDigital
                            ? 'border-[#C7D2FE] shadow-[0_3px_0_#C7D2FE] hover:border-[#6366F1] hover:bg-[#EEF2FF]'
                            : 'border-[#A7F3D0] shadow-[0_3px_0_#A7F3D0] hover:border-[#059669] hover:bg-[#ECFDF5]'
                        }`}
                      >
                        <ChevronRight className="w-4.5 h-4.5 text-[#181C32]" strokeWidth={2.5} />
                      </button>
                    </div>
                    <p className="text-[11px] font-mono text-[#64748B]">
                      Phím mũi tên · W A S D · hoặc nút bấm
                    </p>
                  </div>
                </div>

                {/* RIGHT: Polished Arcade HUD & Progress Panel */}
                <div className="w-full max-w-[360px] space-y-3.5 text-left">
                  {/* Compact Score & Best Score Chips */}
                  <div className="grid grid-cols-2 gap-2.5">
                    <div
                      className={`rounded-2xl border-2 p-3.5 flex flex-col gap-0.5 shadow-2xs ${
                        isDigital
                          ? 'dm-card-indigo bg-gradient-to-br from-[#EEF2FF] to-white border-[#A5B4FC]'
                          : 'dm-card-emerald bg-gradient-to-br from-[#ECFDF5] to-white border-[#6EE7B7]'
                      }`}
                    >
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#64748B]">
                        Điểm hiện tại
                      </span>
                      <span
                        className={`font-display text-3xl font-bold tabular-nums leading-none ${
                          isDigital ? 'text-[#4338CA]' : 'text-[#059669]'
                        }`}
                      >
                        {snakeScore}
                      </span>
                    </div>
                    <div className="dm-card-amber rounded-2xl border-2 p-3.5 flex flex-col gap-0.5 bg-gradient-to-br from-[#FEF3C7] to-white border-[#FCD34D] shadow-2xs">
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#B45309]">
                        <Trophy className="w-3 h-3" />
                        <span>Kỷ lục</span>
                      </span>
                      <span className="font-display text-3xl font-bold tabular-nums leading-none text-[#B45309]">
                        {snakeBestScore}
                      </span>
                    </div>
                  </div>

                  {isDigital ? (
                    <>
                      {/* Live Target Tool Card */}
                      <div className="rounded-2xl border-2 border-[#C7D2FE] bg-white/95 p-3.5 space-y-2.5 shadow-[0_8px_20px_rgba(79,70,229,0.08)]">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#4F46E5]">
                            Mục tiêu tiếp theo
                          </span>
                          <span className="font-mono text-[10px] font-semibold text-[#64748B]">
                            #{activeToolIdx + 1} / {TOOLS_USED.length}
                          </span>
                        </div>
                        <div className="flex items-center gap-3">
                          <div
                            className="w-11 h-11 rounded-xl border-2 flex items-center justify-center shrink-0 shadow-2xs animate-badge-float"
                            style={{
                              backgroundColor: currentTool.tileBg,
                              borderColor: currentTool.border,
                              color: currentTool.iconColor,
                            }}
                          >
                            <CurrentToolIcon className="w-5 h-5" strokeWidth={2.4} />
                          </div>
                          <div className="min-w-0">
                            <div className="font-display text-[15px] font-bold text-[#181C32] leading-tight truncate">
                              {currentTool.name}
                            </div>
                            <div className="text-[11.5px] text-[#64748B] truncate mt-0.5">
                              {currentTool.role}
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Collection Progress Grid (5 x 3) */}
                      <div className="rounded-2xl border border-[#DCE4F7] bg-white/92 p-3.5 space-y-3 shadow-2xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-xs font-bold text-[#181C32]">
                            Bộ sưu tập công cụ số
                          </span>
                          <span className="font-mono text-[11px] font-bold text-[#4F46E5] tabular-nums">
                            {collectedToolIdxs.length}/{TOOLS_USED.length}
                          </span>
                        </div>

                        <div className="h-2 w-full rounded-full bg-[#EEF2FF] overflow-hidden border border-[#DCE4F7]">
                          <div
                            className="h-full rounded-full transition-all duration-300 animate-gradient-bar"
                            style={{
                              width: `${progressPct}%`,
                              background:
                                'linear-gradient(90deg, #3B5BFD 0%, #8B5CF6 50%, #EC4899 100%)',
                            }}
                          />
                        </div>

                        {completedAll && (
                          <div className="rounded-xl bg-[#ECFDF5] border border-[#6EE7B7] px-3 py-1.5 text-[11.5px] font-bold text-[#047857] text-center">
                            Hoàn thành trọn bộ 15/15 công cụ số!
                          </div>
                        )}

                        <div className="grid grid-cols-5 gap-2">
                          {TOOLS_USED.map((tool, idx) => {
                            const Icon = tool.icon;
                            const collected = collectedToolIdxs.includes(idx);
                            const isTarget = idx === activeToolIdx;
                            return (
                              <div
                                key={tool.name}
                                title={`${tool.name} — ${tool.role}`}
                                className={`relative h-10 rounded-xl border flex items-center justify-center transition-all duration-200 ${
                                  collected
                                    ? 'scale-100 opacity-100 shadow-2xs'
                                    : isTarget
                                      ? 'scale-105 opacity-100 ring-2 ring-[#6366F1]/50 animate-pulse'
                                      : 'opacity-45 grayscale dark:opacity-35'
                                }`}
                                style={{
                                  backgroundColor:
                                    collected || isTarget
                                      ? tool.tileBg
                                      : resolvedTheme === 'dark'
                                        ? '#1E293B'
                                        : '#F1F5F9',
                                  borderColor:
                                    collected || isTarget
                                      ? tool.border
                                      : resolvedTheme === 'dark'
                                        ? '#334155'
                                        : '#CBD5E1',
                                  color:
                                    collected || isTarget
                                      ? tool.iconColor
                                      : resolvedTheme === 'dark'
                                        ? '#64748B'
                                        : '#94A3B8',
                                }}
                              >
                                <Icon className="w-4 h-4" strokeWidth={2.2} />
                                {collected && (
                                  <span
                                    aria-hidden="true"
                                    className="w-2 h-2 rounded-full bg-[#10B981] border border-white absolute -top-0.5 -right-0.5"
                                  />
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </>
                  ) : (
                    <div className="rounded-2xl border border-[#A7F3D0] bg-white/92 p-4 space-y-3 shadow-2xs">
                      <div className="font-display text-sm font-bold text-[#065F46]">
                        Chế độ cổ điển (Classic)
                      </div>
                      <p className="text-[12.5px] text-[#475569] leading-relaxed">
                        Điều khiển chú rắn xanh lá ăn thật nhiều ô màu hồng để lập kỷ lục mới. Bấm
                        nút bên dưới để chuyển sang theme <strong>Công nghệ số</strong> và mở khóa
                        bộ sưu tập 15 công cụ của học phần ạ!
                      </p>
                      <button
                        type="button"
                        onClick={() => {
                          playBeep(soundEnabled, 'open');
                          setSnakeTheme('digital');
                        }}
                        className="pixel-btn-primary w-full py-2.5 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Khám phá theme Công nghệ số</span>
                      </button>
                    </div>
                  )}

                  {/* Quick Restart Button */}
                  <button
                    type="button"
                    onClick={() => {
                      playBeep(soundEnabled, 'select');
                      resetSnake();
                    }}
                    className="pixel-btn-secondary w-full py-2 rounded-xl text-xs font-bold inline-flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Bắt đầu lượt mới</span>
                  </button>
                </div>
              </div>

              {/* Meaning & Reflection Card for the Công nghệ số Snake Theme */}
              {isDigital && (
                <div
                  id="snake-meaning-card"
                  className="dm-snake-meaning scroll-mt-24 relative overflow-hidden w-full max-w-[790px] text-left rounded-3xl border-2 border-[#C7D2FE] shadow-[0_14px_38px_rgba(79,70,229,0.12)] animate-stagger"
                  style={
                    {
                      background:
                        'radial-gradient(ellipse 65% 60% at 8% 12%, rgba(186, 230, 253, 0.62) 0%, transparent 65%), radial-gradient(ellipse 60% 60% at 92% 88%, rgba(251, 207, 232, 0.62) 0%, transparent 65%), radial-gradient(ellipse 48% 45% at 78% 18%, rgba(167, 243, 208, 0.5) 0%, transparent 68%), #FFFFFF',
                      '--i': 1,
                    } as CSSProperties
                  }
                >
                  {/* Animated Gradient Top Strip */}
                  <div
                    aria-hidden="true"
                    className="h-1.5 w-full animate-gradient-bar"
                    style={{
                      background:
                        'linear-gradient(90deg, #3B5BFD 0%, #8B5CF6 28%, #EC4899 56%, #10B981 80%, #3B5BFD 100%)',
                    }}
                  />

                  {/* Soft Drifting Ambient Orbs */}
                  <span
                    aria-hidden="true"
                    className="w-36 h-36 rounded-full bg-[#BAE6FD]/45 blur-2xl absolute -top-8 -left-8 animate-orb-drift pointer-events-none"
                  />
                  <span
                    aria-hidden="true"
                    className="w-40 h-40 rounded-full bg-[#FBCFE8]/45 blur-2xl absolute -bottom-10 -right-8 animate-orb-drift-slow pointer-events-none"
                  />

                  {/* Twinkling Sparkles */}
                  <Sparkles
                    aria-hidden="true"
                    className="w-4 h-4 text-[#EC4899] absolute top-6 right-7 animate-sparkle pointer-events-none"
                    style={{ animationDelay: '0.2s' }}
                  />
                  <Sparkles
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-[#3B5BFD] absolute bottom-8 left-7 animate-sparkle pointer-events-none"
                    style={{ animationDelay: '1.2s' }}
                  />

                  <div className="relative z-10 p-5 sm:p-6 space-y-5">
                    {/* Header Row */}
                    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-3.5 text-center sm:text-left">
                      <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#3B5BFD] via-[#7C3AED] to-[#EC4899] text-white border-2 border-[#181C32] shadow-[3px_3px_0_#181C32] flex items-center justify-center shrink-0 animate-badge-float">
                        <Sparkles className="w-5.5 h-5.5" strokeWidth={2.2} />
                      </span>
                      <div className="space-y-1.5 min-w-0">
                        <div className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#4F46E5]">
                          <span>Ý tưởng thiết kế · Học qua trải nghiệm</span>
                        </div>
                        <h3 className="font-display text-lg sm:text-[21px] font-bold y2k-gradient-text leading-snug">
                          Vì sao có trò chơi Rắn săn mồi &amp; theme Công nghệ số?
                        </h3>
                        <p className="text-[13px] sm:text-[13.5px] text-[#334155] leading-relaxed">
                          Trò chơi này không chỉ là góc thư giãn nhỏ trong Portfolio, mà là cách em
                          mô phỏng sinh động{' '}
                          <span className="font-bold text-[#312E81]">
                            quá trình tiếp nhận và tích lũy những gì em đã học
                          </span>{' '}
                          xuyên suốt học phần{' '}
                          <span className="font-bold text-[#4F46E5]">
                            VNU1001 QHF 1 (Nhóm 17)
                          </span>
                          .
                        </p>
                      </div>
                    </div>

                    {/* Visual Metaphor Flow Strip */}
                    <div className="rounded-2xl bg-white/85 backdrop-blur-xs border border-[#DCE4F7] px-3.5 py-2.5 flex flex-wrap items-center justify-center gap-2 sm:gap-3 text-[11.5px] font-semibold shadow-2xs">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#EEF2FF] text-[#4338CA] border border-[#C7D2FE]">
                        <Target className="w-3.5 h-3.5" />
                        <span>Ăn biểu tượng = Tiếp thu</span>
                      </span>
                      <ChevronRight
                        aria-hidden="true"
                        className="w-4 h-4 text-[#818CF8] animate-pulse hidden sm:inline"
                      />
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#FDF2F8] text-[#BE185D] border border-[#FBCFE8]">
                        <GraduationCap className="w-3.5 h-3.5" />
                        <span>Dài dần = Tích lũy</span>
                      </span>
                      <ChevronRight
                        aria-hidden="true"
                        className="w-4 h-4 text-[#F472B6] animate-pulse hidden sm:inline"
                      />
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]">
                        <Compass className="w-3.5 h-3.5" />
                        <span>Điều khiển khéo = Làm chủ AI</span>
                      </span>
                    </div>

                    {/* 3 Animated Interactive Pillar Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 items-stretch">
                      {[
                        {
                          step: '01',
                          tag: 'Học mới',
                          title: 'Mỗi biểu tượng là một bài học',
                          desc: 'Mỗi lần rắn ăn một biểu tượng công cụ số giống như một lần em làm quen, thử nghiệm và từng bước tiếp thu kiến thức mới.',
                          icon: Target,
                          bg: 'linear-gradient(155deg, #EEF2FF 0%, #FFFFFF 65%, #F0F9FF 100%)',
                          border: '#A5B4FC',
                          accent: 'linear-gradient(90deg, #3B5BFD 0%, #6366F1 100%)',
                          iconBg: '#FFFFFF',
                          iconColor: '#4338CA',
                          tagBg: '#E0E7FF',
                          tagColor: '#3730A3',
                        },
                        {
                          step: '02',
                          tag: 'Kết nối',
                          title: 'Thân rắn dài dần là hành trang',
                          desc: 'Từng công cụ không tách rời nhau mà nối tiếp, bổ trợ thành chuỗi năng lực số và kỹ năng học thuật ngày càng vững chắc hơn.',
                          icon: GraduationCap,
                          bg: 'linear-gradient(155deg, #FDF2F8 0%, #FFFFFF 65%, #F5F3FF 100%)',
                          border: '#F9A8D4',
                          accent: 'linear-gradient(90deg, #EC4899 0%, #8B5CF6 100%)',
                          iconBg: '#FFFFFF',
                          iconColor: '#DB2777',
                          tagBg: '#FCE7F3',
                          tagColor: '#9D174D',
                        },
                        {
                          step: '03',
                          tag: 'Kiểm chứng',
                          title: 'Điều khiển khéo là làm chủ AI',
                          desc: 'Càng đi xa càng cần quan sát và chọn hướng cẩn thận — cũng như khi dùng AI, em luôn cần kiểm chứng, tỉnh táo và giữ liêm chính học thuật.',
                          icon: Compass,
                          bg: 'linear-gradient(155deg, #ECFDF5 0%, #FFFFFF 65%, #F0FDFA 100%)',
                          border: '#6EE7B7',
                          accent: 'linear-gradient(90deg, #10B981 0%, #0EA5E9 100%)',
                          iconBg: '#FFFFFF',
                          iconColor: '#059669',
                          tagBg: '#D1FAE5',
                          tagColor: '#065F46',
                        },
                      ].map((pillar, pIdx) => {
                        const PillarIcon = pillar.icon;
                        return (
                          <div
                            key={pillar.step}
                            className={`group relative overflow-hidden rounded-2xl border-2 flex flex-col card-interactive animate-stagger ${
                              pIdx === 0
                                ? 'dm-card-indigo'
                                : pIdx === 1
                                  ? 'dm-card-pink'
                                  : 'dm-card-emerald'
                            }`}
                            style={
                              {
                                background: pillar.bg,
                                borderColor: pillar.border,
                                '--i': pIdx + 2,
                              } as CSSProperties
                            }
                          >
                            <div
                              aria-hidden="true"
                              className="h-1 w-full animate-gradient-bar"
                              style={{ background: pillar.accent }}
                            />
                            <div className="p-4 flex-1 flex flex-col gap-2.5">
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className="w-9 h-9 rounded-xl border flex items-center justify-center shrink-0 shadow-2xs transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6"
                                  style={{
                                    backgroundColor: pillar.iconBg,
                                    borderColor: pillar.border,
                                    color: pillar.iconColor,
                                  }}
                                >
                                  <PillarIcon className="w-[18px] h-[18px]" strokeWidth={2.2} />
                                </span>
                                <span
                                  className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-md tabular-nums"
                                  style={{
                                    backgroundColor: pillar.tagBg,
                                    color: pillar.tagColor,
                                  }}
                                >
                                  {pillar.step} · {pillar.tag}
                                </span>
                              </div>

                              <h4 className="font-display text-[13.5px] font-bold text-[#181C32] leading-snug">
                                {pillar.title}
                              </h4>
                              <p className="text-[12px] text-[#475569] leading-relaxed flex-1">
                                {pillar.desc}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Warm Closing Note */}
                    <div className="rounded-2xl bg-white/88 border border-dashed border-[#C7D2FE] px-4 py-3 flex items-start gap-2.5">
                      <span className="w-7 h-7 rounded-full bg-[#FDF2F8] border border-[#FBCFE8] text-[#DB2777] flex items-center justify-center shrink-0 mt-0.5 animate-glow-breathe">
                        <Heart className="w-3.5 h-3.5" strokeWidth={2.2} />
                      </span>
                      <p className="text-[12px] sm:text-[12.5px] text-[#475569] leading-relaxed">
                        Thay vì chỉ liệt kê công cụ bằng chữ, em mong góc nhỏ này mang lại cảm giác
                        nhẹ nhàng, gần gũi để thầy cô nhìn thấy hành trình học hỏi tích cực của em
                        qua học kỳ I ạ.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          );
        })() : showCover ? (
          /* WELCOME COVER SCREEN */
          <div
            className="dm-hero-cover rounded-b-3xl min-h-[580px] flex items-center justify-center p-6 sm:p-10 animate-lcd-boot relative overflow-hidden"
            style={{
              background:
                'radial-gradient(ellipse 65% 55% at 18% 20%, rgba(186, 230, 253, 0.55) 0%, transparent 70%), radial-gradient(ellipse 60% 55% at 85% 82%, rgba(251, 207, 232, 0.5) 0%, transparent 70%), radial-gradient(ellipse 50% 45% at 80% 18%, rgba(221, 214, 254, 0.45) 0%, transparent 70%), #FFFFFF',
            }}
          >
                {/* Soft Floating Pastel Ambient Orbs */}
                <span
                  aria-hidden="true"
                  className="w-44 h-44 rounded-full bg-[#BAE6FD]/45 blur-2xl absolute -top-10 -left-10 animate-orb-drift pointer-events-none"
                />
                <span
                  aria-hidden="true"
                  className="w-52 h-52 rounded-full bg-[#FBCFE8]/45 blur-2xl absolute -bottom-12 -right-8 animate-orb-drift-slow pointer-events-none"
                />
                <span
                  aria-hidden="true"
                  className="w-36 h-36 rounded-full bg-[#DDD6FE]/40 blur-2xl absolute top-1/3 right-[6%] animate-orb-drift pointer-events-none"
                />

                {/* Decorative twinkling Y2K sparkles */}
                <Sparkles
                  aria-hidden="true"
                  className="w-5 h-5 text-[#60A5FA] absolute top-10 left-[12%] animate-sparkle"
                  style={{ animationDelay: '0s' }}
                />
                <Sparkles
                  aria-hidden="true"
                  className="w-4 h-4 text-[#F472B6] absolute top-16 right-[14%] animate-sparkle"
                  style={{ animationDelay: '0.8s' }}
                />
                <Sparkles
                  aria-hidden="true"
                  className="w-5 h-5 text-[#A78BFA] absolute bottom-14 left-[18%] animate-sparkle"
                  style={{ animationDelay: '1.5s' }}
                />
                <Sparkles
                  aria-hidden="true"
                  className="w-4 h-4 text-[#34D399] absolute bottom-12 right-[16%] animate-sparkle"
                  style={{ animationDelay: '2.1s' }}
                />

                <div className="relative z-10 w-full max-w-[490px] rounded-3xl bg-white/92 backdrop-blur-md border border-[#DCE4F7] shadow-[0_14px_40px_rgba(79,70,229,0.08)] p-6 sm:p-8 text-center space-y-4">
                  {/* Official University Logos Lockup */}
                  <div
                    className="flex items-center justify-center gap-3.5 sm:gap-5 pb-3 border-b border-dashed border-[#E2E8F0] animate-stagger"
                    style={{ '--i': 0 } as CSSProperties}
                  >
                    <span className="inline-flex items-center rounded-xl dark:bg-white/95 dark:px-2.5 dark:py-1.5 dark:shadow-sm transition-colors">
                      <img
                        src="/assets/logos/vnu-transparent.png"
                        alt="Logo Đại học Quốc gia Hà Nội (VNU)"
                        className="h-9 sm:h-11 w-auto object-contain"
                      />
                    </span>
                    <span aria-hidden="true" className="h-8 w-px bg-[#CBD5E1] shrink-0" />
                    <img
                      src="/assets/logos/ulis-original.png"
                      alt="Logo Trường Đại học Ngoại ngữ (ULIS)"
                      className="h-10 sm:h-12 w-10 sm:w-12 rounded-lg object-cover shadow-xs"
                    />
                  </div>

                  <div className="space-y-0.5 animate-stagger" style={{ '--i': 1 } as CSSProperties}>
                    <div className="text-[11px] sm:text-xs font-medium tracking-wider text-[#475569] uppercase">
                      ĐẠI HỌC QUỐC GIA HÀ NỘI
                    </div>
                    <div className="text-xs sm:text-[13px] font-display font-bold tracking-wide text-[#233B77] uppercase">
                      TRƯỜNG ĐẠI HỌC NGOẠI NGỮ
                    </div>
                  </div>

                  <div className="animate-stagger" style={{ '--i': 2 } as CSSProperties}>
                    <PixelHandheldEmblem />
                  </div>

                  <div className="space-y-2 animate-stagger" style={{ '--i': 2 } as CSSProperties}>
                    <h1 className="font-display text-4xl sm:text-[42px] font-bold y2k-gradient-text leading-tight">
                      Digital Portfolio
                    </h1>
                    <p className="text-sm sm:text-[15px] text-[#4F46E5] font-medium">
                      {profile.courseName}
                    </p>
                  </div>

                  <div
                    className="rounded-2xl border border-[#DCE4F7] bg-[#F8FAFF]/90 p-4 text-left space-y-1.5 text-[13px] text-[#334155] animate-stagger"
                    style={{ '--i': 3 } as CSSProperties}
                  >
                    <div>
                      <span className="font-semibold text-[#181C32]">Sinh viên:</span>{' '}
                      {profile.fullName}{' '}
                      <span className="text-[#94A3B8]">·</span>{' '}
                      <span className="font-semibold text-[#181C32]">MSSV:</span>{' '}
                      {profile.studentId}
                    </div>
                    <div>
                      <span className="font-semibold text-[#181C32]">Chuyên ngành:</span>{' '}
                      {profile.major}
                    </div>
                    <div>
                      <span className="font-semibold text-[#181C32]">Lớp:</span>{' '}
                      {profile.className} <span className="text-[#94A3B8]">·</span>{' '}
                      {profile.semester}
                    </div>
                  </div>

                  <div className="animate-stagger" style={{ '--i': 4 } as CSSProperties}>
                    <button
                      type="button"
                      onClick={() => {
                        playBeep(soundEnabled, 'open');
                        onOpenPortfolio();
                      }}
                      className="pixel-btn-primary w-full py-3.5 rounded-xl text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer group"
                    >
                      <span>Lật mở Portfolio</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>

                  {/* Polite Desktop Viewing Recommendation */}
                  <div
                    className="rounded-xl border border-[#BFDBFE] bg-[#F0F9FF]/90 px-3.5 py-2.5 flex items-start gap-2.5 text-left animate-stagger"
                    style={{ '--i': 5 } as CSSProperties}
                  >
                    <span className="w-6 h-6 rounded-lg bg-white border border-[#BFDBFE] text-[#0284C7] flex items-center justify-center shrink-0 mt-0.5">
                      <Monitor className="w-3.5 h-3.5" strokeWidth={2.2} />
                    </span>
                    <p className="text-[11.5px] sm:text-[12px] text-[#0C4A6E] leading-relaxed">
                      Để có trải nghiệm theo dõi nội dung, bảng biểu và hình ảnh minh họa tốt
                      nhất, kính mời quý thầy cô mở Portfolio trên{' '}
                      <span className="font-semibold text-[#075985]">
                        máy tính (laptop hoặc PC)
                      </span>{' '}
                      ạ.
                    </p>
                  </div>
                </div>
              </div>
            ) : (
              /* TWO-COLUMN INNER PORTFOLIO LAYOUT */
              <div className="grid grid-cols-1 md:grid-cols-[258px_minmax(0,1fr)] min-h-[620px] relative">
                {/* Mobile collapsible TOC */}
                {mobileTocOpen && (
                  <div className="md:hidden bg-[#F2F6FF] border-b border-[#DCE4F7] p-4">
                    <SidebarToc
                      data={data}
                      activePage={activePage}
                      onNavigate={onNavigate}
                      onShowCover={onShowCover}
                      soundEnabled={soundEnabled}
                      onAfterSelect={() => setMobileTocOpen(false)}
                    />
                  </div>
                )}

                {/* Desktop Persistent Sticky Left TOC Sidebar */}
                <aside className="hidden md:block bg-[#F2F6FF] border-r border-[#DCE4F7] p-4 rounded-bl-3xl">
                  <div className="md:sticky md:top-20">
                    <SidebarToc
                      data={data}
                      activePage={activePage}
                      onNavigate={onNavigate}
                      onShowCover={onShowCover}
                      soundEnabled={soundEnabled}
                    />
                  </div>
                </aside>

                {/* Main White Content Pane */}
                <div className="lcd-screen rounded-b-3xl md:rounded-bl-none md:rounded-br-3xl p-5 sm:p-8">
                  <div
                    key={`${activePage}-${selectedProjectId || 'root'}`}
                    className="animate-lcd-boot"
                  >
                    {/* PAGE: LỜI MỞ ĐẦU (ABOUT) */}
                    {activePage === 'about' && (
                      <div className="space-y-5">
                        {/* VIBRANT PASTEL HERO BANNER */}
                        <section
                          className="dm-hero-about relative overflow-hidden rounded-3xl border-2 border-[#C7D2FE] p-6 sm:p-7 animate-stagger"
                          style={
                            {
                              background:
                                'radial-gradient(ellipse 68% 60% at 8% 12%, rgba(186, 230, 253, 0.72) 0%, transparent 65%), radial-gradient(ellipse 58% 58% at 95% 88%, rgba(251, 207, 232, 0.72) 0%, transparent 66%), radial-gradient(ellipse 46% 50% at 82% 16%, rgba(221, 214, 254, 0.65) 0%, transparent 68%), #FFFFFF',
                              boxShadow: '0 10px 28px rgba(79, 70, 229, 0.09)',
                              '--i': 0,
                            } as CSSProperties
                          }
                        >
                          <Sparkles
                            aria-hidden="true"
                            className="w-4 h-4 text-[#60A5FA] absolute top-5 right-[18%] animate-sparkle"
                            style={{ animationDelay: '0s' }}
                          />
                          <Sparkles
                            aria-hidden="true"
                            className="w-3.5 h-3.5 text-[#F472B6] absolute bottom-6 right-[32%] animate-sparkle"
                            style={{ animationDelay: '1.1s' }}
                          />

                          <div className="relative z-10 flex items-start justify-between gap-4">
                            <div className="space-y-2.5 min-w-0">
                              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#4F46E5] tracking-wide uppercase">
                                <Sparkles className="w-3.5 h-3.5 text-[#EC4899]" />
                                <span>Trang giới thiệu · {profile.semester}</span>
                              </div>

                              <h1 className="font-display text-3xl sm:text-[42px] font-bold y2k-gradient-text leading-tight">
                                Lời mở đầu
                              </h1>

                              <p className="text-[14px] sm:text-[14.5px] text-[#334155] leading-[1.7] max-w-[54ch]">
                                Kính chào thầy cô! Đây là hồ sơ tổng hợp{' '}
                                <span className="font-bold text-[#181C32]">
                                  {projects.length} báo cáo &amp; học liệu
                                </span>{' '}
                                mà em (<span className="font-semibold text-[#312E81]">{profile.fullName}</span>){' '}
                                đã thực hiện trong học phần{' '}
                                <span className="font-semibold text-[#181C32]">
                                  {profile.courseName}
                                </span>
                                , được em trình bày trực quan, sáng sủa và dễ theo dõi.
                              </p>
                            </div>

                            <div className="hidden sm:flex flex-col items-center gap-2 shrink-0 animate-badge-float">
                              <div className="rounded-2xl border border-[#DCE4F7] bg-white/92 backdrop-blur-xs px-3.5 py-2.5 flex flex-col items-center gap-2 shadow-[0_8px_20px_rgba(35,59,119,0.09)]">
                                <img
                                  src="/assets/logos/ulis-original.png"
                                  alt="Logo ULIS"
                                  className="h-12 w-12 rounded-lg object-cover shadow-2xs"
                                />
                                <span aria-hidden="true" className="w-full h-px bg-[#E2E8F0]" />
                                <span className="inline-flex items-center rounded-md dark:bg-white/95 dark:px-1.5 dark:py-0.5 dark:shadow-xs transition-colors">
                                  <img
                                    src="/assets/logos/vnu-transparent.png"
                                    alt="Logo VNU – ĐHQGHN"
                                    className="h-6.5 w-auto object-contain"
                                  />
                                </span>
                              </div>
                              <span className="font-mono text-[10px] font-semibold text-[#4F46E5] whitespace-nowrap text-center leading-tight">
                                VNU1001 QHF 1
                                <br />
                                (Nhóm 17)
                              </span>
                            </div>
                          </div>

                          {/* Hero Quick Highlights Strip */}
                          <div className="relative z-10 mt-5 pt-4 border-t border-white/80 flex flex-wrap items-center justify-between gap-4">
                            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#475569]">
                              <div className="flex items-baseline gap-1.5">
                                <span className="font-display text-xl font-bold text-[#3B5BFD] tabular-nums">
                                  {projects.length}
                                </span>
                                <span className="font-medium">Báo cáo &amp; học liệu</span>
                              </div>
                              <span aria-hidden="true" className="hidden sm:inline text-[#CBD5E1]">|</span>
                              <div className="flex items-baseline gap-1.5">
                                <span className="font-display text-xl font-bold text-[#DB2777] tabular-nums">
                                  15
                                </span>
                                <span className="font-medium">Công cụ số &amp; AI</span>
                              </div>
                              <span aria-hidden="true" className="hidden sm:inline text-[#CBD5E1]">|</span>
                              <div className="flex items-baseline gap-1.5">
                                <span className="font-display text-xl font-bold text-[#059669] tabular-nums">
                                  11
                                </span>
                                <span className="font-medium">Nguồn học thuật</span>
                              </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2.5">
                              <button
                                type="button"
                                onClick={() => {
                                  playBeep(soundEnabled, 'open');
                                  onNavigate('skills');
                                }}
                                className="pixel-btn-secondary px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer group"
                              >
                                <span>Kỹ năng</span>
                                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => {
                                  playBeep(soundEnabled, 'open');
                                  onNavigate('projects');
                                }}
                                className="pixel-btn-primary px-4 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer group"
                              >
                                <span>Xem {projects.length} bài tập</span>
                                <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                              </button>
                            </div>
                          </div>
                        </section>

                        {/* PROFILE BENTO CARD */}
                        <section
                          className="rounded-2xl border border-[#DCE4F7] bg-white overflow-hidden hover-lift animate-stagger flex flex-col sm:flex-row"
                          style={{ '--i': 1 } as CSSProperties}
                        >
                          <div
                            aria-hidden="true"
                            className="h-1.5 sm:h-auto sm:w-2 shrink-0"
                            style={{
                              background:
                                'linear-gradient(180deg, #3B5BFD 0%, #8B5CF6 50%, #EC4899 100%)',
                            }}
                          />
                          <div className="p-5 flex-1 space-y-5">
                            {/* Top Row: Portrait Frame + Bio */}
                            <div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start">
                              {/* Student Portrait Photo Frame (3:4 Polaroid / ID Style) */}
                              <div className="w-[164px] shrink-0 rounded-2xl bg-white border-2 border-[#C7D2FE] p-2 shadow-[0_8px_20px_rgba(79,70,229,0.08)] flex flex-col items-center gap-2 -rotate-1 hover:rotate-0 transition-transform duration-200">
                                <button
                                  type="button"
                                  onClick={() =>
                                    onOpenLightbox({
                                      src: STUDENT_PORTRAIT_URL,
                                      alt: `Ảnh chân dung ${profile.fullName}`,
                                      caption: `${profile.fullName} — MSSV ${profile.studentId} · Lớp 26C9`,
                                    })
                                  }
                                  className="w-full aspect-[3/4] rounded-xl overflow-hidden border border-[#C7D2FE] cursor-zoom-in focus:outline-none block bg-[#EFF6FF]"
                                  aria-label={`Phóng to ảnh chân dung ${profile.fullName}`}
                                >
                                  <img
                                    src={STUDENT_PORTRAIT_URL}
                                    alt={`Ảnh chân dung ${profile.fullName}`}
                                    className="w-full h-full object-cover object-center transition-transform duration-200 hover:scale-[1.03]"
                                  />
                                </button>
                                <div className="w-full text-center pb-0.5 space-y-0.5">
                                  <div className="font-display text-[11.5px] font-bold text-[#181C32] leading-tight">
                                    {profile.fullName}
                                  </div>
                                  <div className="font-mono text-[9.5px] font-semibold text-[#4F46E5] leading-none">
                                    MSSV {profile.studentId} · 26C9
                                  </div>
                                </div>
                              </div>

                              {/* Bio Content */}
                              <div className="flex-1 min-w-0 space-y-3 w-full">
                                <div className="flex items-center gap-2.5">
                                  <div className="w-8 h-8 rounded-xl bg-[#EEF2FF] text-[#4338CA] flex items-center justify-center shrink-0">
                                    <GraduationCap className="w-4 h-4" />
                                  </div>
                                  <div className="min-w-0">
                                    <h2 className="font-display text-lg font-bold text-[#181C32] leading-tight">
                                      Giới thiệu bản thân
                                    </h2>
                                    <div className="text-[11px] font-mono text-[#64748B] truncate">
                                      {profile.university}
                                    </div>
                                  </div>
                                </div>

                                <p className="text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.78]">
                                  {profile.bio}
                                </p>
                              </div>
                            </div>

                            {/* Bottom Row: Eye-catching Orientation & Interests Cards */}
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-3.5 pt-4 border-t border-dashed border-[#DCE4F7] items-stretch">
                              {/* Card 1: Định hướng chuyên môn */}
                              <div
                                className="dm-card-indigo rounded-2xl border border-[#C7D2FE] p-4 flex flex-col justify-between gap-3"
                                style={{
                                  background:
                                    'linear-gradient(150deg, #EEF2FF 0%, #F0F9FF 100%)',
                                }}
                              >
                                <div className="space-y-2">
                                  <div className="flex items-center gap-2">
                                    <span className="w-7 h-7 rounded-lg bg-white border border-[#C7D2FE] text-[#4338CA] flex items-center justify-center shrink-0 shadow-2xs">
                                      <Briefcase className="w-3.5 h-3.5" strokeWidth={2.2} />
                                    </span>
                                    <h3 className="font-display text-[13.5px] font-bold text-[#312E81]">
                                      Định hướng chuyên môn
                                    </h3>
                                  </div>
                                  <p className="text-[12.5px] text-[#334155] leading-relaxed">
                                    {profile.careerDirection}
                                  </p>
                                </div>

                                <div className="grid grid-cols-3 gap-2 pt-1">
                                  {[
                                    { label: 'Giảng dạy', icon: GraduationCap, color: '#3B5BFD' },
                                    { label: 'Biên – dịch', icon: Languages, color: '#0284C7' },
                                    { label: 'Học liệu số', icon: BookOpen, color: '#7C3AED' },
                                  ].map((focus) => {
                                    const FocusIcon = focus.icon;
                                    return (
                                      <div
                                        key={focus.label}
                                        className="rounded-xl bg-white/90 border border-[#DCE4F7] px-2 py-2 flex flex-col items-center text-center gap-1 shadow-2xs"
                                      >
                                        <FocusIcon
                                          className="w-3.5 h-3.5"
                                          style={{ color: focus.color }}
                                          strokeWidth={2.2}
                                        />
                                        <span className="text-[10.5px] font-semibold text-[#1E293B] leading-tight">
                                          {focus.label}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>

                              {/* Card 2: Lĩnh vực quan tâm */}
                              <div
                                className="dm-card-pink rounded-2xl border border-[#FBCFE8] p-4 space-y-2.5 flex flex-col justify-between"
                                style={{
                                  background:
                                    'linear-gradient(150deg, #FDF2F8 0%, #F5F3FF 100%)',
                                }}
                              >
                                <div className="flex items-center gap-2">
                                  <span className="w-7 h-7 rounded-lg bg-white border border-[#F9A8D4] text-[#DB2777] flex items-center justify-center shrink-0 shadow-2xs">
                                    <Heart className="w-3.5 h-3.5" strokeWidth={2.2} />
                                  </span>
                                  <h3 className="font-display text-[13.5px] font-bold text-[#831843]">
                                    Lĩnh vực quan tâm
                                  </h3>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 flex-1">
                                  {profile.interests.map((interest, iIdx) => {
                                    const styles = [
                                      { icon: Languages, bg: '#EEF2FF', color: '#4338CA', border: '#C7D2FE' },
                                      { icon: Brush, bg: '#FEF3C7', color: '#B45309', border: '#FDE68A' },
                                      { icon: BookOpen, bg: '#ECFDF5', color: '#047857', border: '#A7F3D0' },
                                      { icon: Palette, bg: '#FCE7F3', color: '#BE185D', border: '#FBCFE8' },
                                    ][iIdx % 4];
                                    const InterestIcon = styles.icon;
                                    return (
                                      <div
                                        key={interest}
                                        className="group rounded-xl bg-white/95 border px-2.5 py-2 flex items-center gap-2.5 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-xs"
                                        style={{ borderColor: styles.border }}
                                      >
                                        <span
                                          className="w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110"
                                          style={{
                                            backgroundColor: styles.bg,
                                            color: styles.color,
                                          }}
                                        >
                                          <InterestIcon className="w-3.5 h-3.5" strokeWidth={2.2} />
                                        </span>
                                        <span className="text-[11.5px] font-semibold text-[#1E293B] leading-snug">
                                          {interest}
                                        </span>
                                      </div>
                                    );
                                  })}
                                </div>
                              </div>
                            </div>
                          </div>
                        </section>

                        {/* TWO COLOR-CODED GOAL CARDS */}
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
                          <section
                            className="dm-card-sky rounded-2xl border border-[#BFDBFE] p-5 space-y-3.5 hover-lift animate-stagger"
                            style={
                              {
                                background:
                                  'linear-gradient(155deg, #F0F9FF 0%, #EEF2FF 100%)',
                                '--i': 2,
                              } as CSSProperties
                            }
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-xl bg-white border border-[#BFDBFE] text-[#2563EB] flex items-center justify-center shrink-0">
                                <Compass className="w-4 h-4" />
                              </div>
                              <h2 className="font-display text-lg font-bold text-[#1E3A8A]">
                                Mục tiêu học tập
                              </h2>
                            </div>
                            <ul className="space-y-2.5 text-[13px] sm:text-[13.5px] text-[#1E293B] leading-relaxed">
                              {profile.learningGoals.map((goal, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <span className="w-5 h-5 rounded-full bg-white border border-[#93C5FD] text-[#1D4ED8] font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                                    0{idx + 1}
                                  </span>
                                  <span>{goal}</span>
                                </li>
                              ))}
                            </ul>
                          </section>

                          <section
                            className="dm-card-pink rounded-2xl border border-[#FBCFE8] p-5 space-y-3.5 hover-lift animate-stagger"
                            style={
                              {
                                background:
                                  'linear-gradient(155deg, #FDF2F8 0%, #F5F3FF 100%)',
                                '--i': 3,
                              } as CSSProperties
                            }
                          >
                            <div className="flex items-center gap-2.5">
                              <div className="w-8 h-8 rounded-xl bg-white border border-[#FBCFE8] text-[#DB2777] flex items-center justify-center shrink-0">
                                <Target className="w-4 h-4" />
                              </div>
                              <h2 className="font-display text-lg font-bold text-[#831843]">
                                Mục tiêu của portfolio
                              </h2>
                            </div>
                            <ul className="space-y-2.5 text-[13px] sm:text-[13.5px] text-[#1E293B] leading-relaxed">
                              {profile.portfolioGoals.map((goal, idx) => (
                                <li key={idx} className="flex items-start gap-2.5">
                                  <span className="w-5 h-5 rounded-full bg-white border border-[#F9A8D4] text-[#BE185D] font-mono text-[10px] font-bold flex items-center justify-center shrink-0 mt-0.5 tabular-nums">
                                    0{idx + 1}
                                  </span>
                                  <span>{goal}</span>
                                </li>
                              ))}
                            </ul>
                          </section>
                        </div>

                        {/* QUICK INTERACTIVE STRIP: 7 REPORTS PREVIEW */}
                        <section
                          className="rounded-2xl border border-[#DCE4F7] bg-[#F8FAFF] p-4 sm:p-5 space-y-3 animate-stagger"
                          style={{ '--i': 4 } as CSSProperties}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <h2 className="font-display text-base font-bold text-[#181C32]">
                              Mở nhanh {projects.length} sản phẩm trong học kỳ
                            </h2>
                            <button
                              type="button"
                              onClick={() => {
                                playBeep(soundEnabled, 'open');
                                onNavigate('projects');
                              }}
                              className="text-xs font-semibold text-[#3B5BFD] hover:text-[#1D4ED8] inline-flex items-center gap-1 cursor-pointer shrink-0"
                            >
                              <span>Tất cả</span>
                              <ArrowRight className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-2.5">
                            {projects.map((p, idx) => {
                              const pal = CARTRIDGE_PALETTE[p.cartridgeColor];
                              return (
                                <button
                                  key={p.id}
                                  type="button"
                                  onClick={() => {
                                    playBeep(soundEnabled, 'open');
                                    onSelectProject(p.id);
                                  }}
                                  className="text-left rounded-xl p-2.5 border transition-all duration-150 hover:-translate-y-0.5 hover:shadow-sm cursor-pointer flex items-center gap-2.5 group animate-stagger"
                                  style={
                                    {
                                      backgroundColor: pal.stickerBg,
                                      borderColor: pal.border,
                                      '--i': Math.min(idx, 6),
                                    } as CSSProperties
                                  }
                                >
                                  <div className="shrink-0 transition-transform duration-200 group-hover:scale-110">
                                    <CartridgePixelIcon
                                      index={p.index}
                                      color={pal.hex}
                                      size={26}
                                    />
                                  </div>
                                  <div className="min-w-0">
                                    <div
                                      className="font-mono text-[10px] font-bold leading-none mb-0.5"
                                      style={{ color: pal.strongText }}
                                    >
                                      0{p.index}
                                    </div>
                                    <div className="text-[11.5px] font-semibold text-[#181C32] leading-tight truncate">
                                      {p.shortTitle}
                                    </div>
                                  </div>
                                </button>
                              );
                            })}
                          </div>
                        </section>
                      </div>
                    )}

                    {/* PAGE: KỸ NĂNG & CÔNG CỤ */}
                    {activePage === 'skills' && (
                      <SkillsOverview
                        data={data}
                        resolvedTheme={resolvedTheme}
                        onOpenProjects={() => {
                          playBeep(soundEnabled, 'open');
                          onNavigate('projects');
                        }}
                      />
                    )}

                    {/* PAGE: BÀI TẬP DỰ ÁN OVERVIEW GRID */}
                    {activePage === 'projects' && !selectedProject && (
                      <div className="space-y-5">
                        {/* VIBRANT PASTEL HERO BANNER */}
                        <section
                          className="dm-hero-projects relative overflow-hidden rounded-3xl border-2 border-[#DDD6FE] p-5 sm:p-6 animate-stagger"
                          style={
                            {
                              background:
                                'radial-gradient(ellipse 65% 60% at 8% 15%, rgba(221, 214, 254, 0.78) 0%, transparent 65%), radial-gradient(ellipse 60% 60% at 94% 85%, rgba(167, 243, 208, 0.6) 0%, transparent 66%), radial-gradient(ellipse 52% 46% at 80% 14%, rgba(186, 230, 253, 0.72) 0%, transparent 68%), #FFFFFF',
                              boxShadow: '0 10px 26px rgba(124, 58, 237, 0.08)',
                              '--i': 0,
                            } as CSSProperties
                          }
                        >
                          <Sparkles
                            aria-hidden="true"
                            className="w-4 h-4 text-[#7C3AED] absolute top-5 right-[18%] animate-sparkle"
                            style={{ animationDelay: '0.1s' }}
                          />
                          <Sparkles
                            aria-hidden="true"
                            className="w-3.5 h-3.5 text-[#0EA5E9] absolute bottom-5 right-[30%] animate-sparkle"
                            style={{ animationDelay: '1.2s' }}
                          />

                          <div className="relative z-10 flex flex-wrap items-center justify-between gap-4">
                            <div className="space-y-1.5 min-w-0">
                              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#6D28D9] tracking-wide uppercase">
                                <FolderKanban className="w-3.5 h-3.5" />
                                <span>Bộ sưu tập báo cáo · VNU1001 QHF 1 (Nhóm 17)</span>
                              </div>
                              <h1 className="font-display text-2xl sm:text-[34px] font-bold y2k-gradient-text leading-tight">
                                {projects.length} bài tập dự án
                              </h1>
                              <p className="text-[13.5px] text-[#475569] max-w-[54ch]">
                                Kính mời thầy cô chọn một băng báo cáo bên dưới để xem mục tiêu,
                                bảng phân tích, hình ảnh minh họa hoặc tải bản PDF gốc của từng bài.
                              </p>
                            </div>

                            <div className="flex items-center gap-4 text-xs text-[#475569] shrink-0 bg-white/75 backdrop-blur-xs border border-[#DCE4F7] rounded-2xl px-4 py-2.5">
                              <div className="text-center">
                                <div className="font-display text-xl font-bold text-[#6D28D9] leading-none tabular-nums">
                                  6
                                </div>
                                <div className="text-[10.5px] font-medium mt-0.5">Bài cốt lõi</div>
                              </div>
                              <span aria-hidden="true" className="h-7 w-px bg-[#DCE4F7]" />
                              <div className="text-center">
                                <div className="font-display text-xl font-bold text-[#4F46E5] leading-none tabular-nums">
                                  {Math.max(projects.length - 6, 0)}
                                </div>
                                <div className="text-[10.5px] font-medium mt-0.5">Bổ sung HSK 3</div>
                              </div>
                            </div>
                          </div>
                        </section>

                        {/* CARTRIDGE-STYLED REPORT CARDS */}
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
                          {projects.map((p, idx) => {
                            const pal = CARTRIDGE_PALETTE[p.cartridgeColor];
                            const isFeaturedLast =
                              idx === projects.length - 1 && projects.length % 2 === 1;
                            const hasOriginalPdf = p.externalLinks.some(
                              (l) => l.kind === 'PDF' && l.url.trim().length > 0
                            );

                            return (
                              <button
                                key={p.id}
                                type="button"
                                onClick={() => {
                                  playBeep(soundEnabled, 'open');
                                  onSelectProject(p.id);
                                }}
                                className={`group text-left rounded-2xl border-2 overflow-hidden flex flex-col bg-white transition-all duration-200 hover:-translate-y-1 hover:shadow-[4px_6px_0_rgba(24,28,50,0.12)] active:translate-y-0 cursor-pointer animate-stagger ${
                                  isFeaturedLast ? 'xl:col-span-2' : ''
                                }`}
                                style={
                                  {
                                    borderColor: pal.border,
                                    '--i': idx + 1,
                                  } as CSSProperties
                                }
                              >
                                {/* Cartridge Top Colored Strip */}
                                <div
                                  className="px-4 py-2 flex items-center justify-between gap-2 border-b"
                                  style={{
                                    background: pal.shell,
                                    borderColor: pal.border,
                                  }}
                                >
                                  <div className="flex items-center gap-2 min-w-0">
                                    <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-white/80 text-[#181C32] tabular-nums shrink-0">
                                      0{p.index}
                                    </span>
                                    <span
                                      className="font-mono text-[11px] font-bold truncate"
                                      style={{ color: pal.labelText }}
                                    >
                                      {p.code}
                                    </span>
                                  </div>
                                  <span
                                    className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold shrink-0"
                                    style={{ color: pal.labelText }}
                                  >
                                    <Calendar className="w-3 h-3 opacity-80" />
                                    {p.completedDate}
                                  </span>
                                </div>

                                {/* Main Card Body */}
                                <div
                                  className={`p-4 flex-1 flex gap-3.5 ${
                                    isFeaturedLast
                                      ? 'flex-col sm:flex-row sm:items-center'
                                      : 'flex-col'
                                  }`}
                                  style={{ backgroundColor: pal.stickerBg }}
                                >
                                  <div className="flex items-start gap-3.5 flex-1 min-w-0">
                                    <div
                                      className="w-14 h-14 rounded-2xl border-2 bg-white flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-6 shadow-xs"
                                      style={{ borderColor: pal.border }}
                                    >
                                      <CartridgePixelIcon
                                        index={p.index}
                                        color={pal.hex}
                                        size={34}
                                      />
                                    </div>

                                    <div className="min-w-0 space-y-1 flex-1">
                                      <h2 className="font-display text-[16.5px] font-bold text-[#181C32] leading-snug">
                                        {p.shortTitle}
                                      </h2>
                                      <p className="text-[12.5px] text-[#475569] leading-relaxed line-clamp-2">
                                        {p.subtitle}
                                      </p>
                                      {isFeaturedLast && (
                                        <p className="text-[12px] text-[#334155] leading-relaxed pt-1 line-clamp-2 hidden sm:block">
                                          {p.keyTakeaway}
                                        </p>
                                      )}
                                    </div>
                                  </div>

                                  {/* Footer Cue */}
                                  <div
                                    className={`flex items-center justify-between gap-2 text-[11.5px] ${
                                      isFeaturedLast
                                        ? 'sm:flex-col sm:items-end sm:justify-center sm:shrink-0 sm:pl-4 sm:border-l sm:border-dashed pt-2.5 sm:pt-0 border-t sm:border-t-0 border-dashed'
                                        : 'pt-2.5 border-t border-dashed mt-auto'
                                    }`}
                                    style={{ borderColor: pal.border }}
                                  >
                                    {hasOriginalPdf ? (
                                      <span
                                        className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold"
                                        style={{ color: pal.strongText }}
                                      >
                                        <FileText className="w-3 h-3" />
                                        <span>Có PDF gốc</span>
                                      </span>
                                    ) : (
                                      <span />
                                    )}
                                    <span
                                      className="inline-flex items-center gap-1 font-display font-bold"
                                      style={{ color: pal.strongText }}
                                    >
                                      <span>Mở báo cáo</span>
                                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-1" />
                                    </span>
                                  </div>
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* PAGE: INDIVIDUAL PROJECT REPORT */}
                    {activePage === 'projects' && selectedProject && (
                      <ProjectReportView
                        project={selectedProject}
                        totalProjects={projects.length}
                        prevProject={prevProject}
                        nextProject={nextProject}
                        soundEnabled={soundEnabled}
                        onBack={() => onSelectProject(null)}
                        onSelectProject={onSelectProject}
                        onOpenLightbox={onOpenLightbox}
                        onExportPdf={onExportPdf}
                      />
                    )}

                    {/* PAGE: TỔNG KẾT (REFLECTION) */}
                    {activePage === 'reflection' && (
                      <ReflectionOverview
                        data={data}
                        soundEnabled={soundEnabled}
                        onSelectProject={onSelectProject}
                        onOpenProjects={() => {
                          playBeep(soundEnabled, 'open');
                          onNavigate('projects');
                        }}
                        onOpenSnake={(theme) => {
                          resetSnake();
                          setSnakeTheme(theme);
                          setSnakeMode(true);
                        }}
                      />
                    )}
                  </div>
                </div>
              </div>
        )}
      </div>
    </div>
  );
}
