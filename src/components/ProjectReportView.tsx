import { useState, type CSSProperties, type ReactNode } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpenCheck,
  BookmarkCheck,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Cpu,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderTree,
  GitCompareArrows,
  Globe,
  Highlighter,
  Image as ImageIcon,
  Layers,
  Lightbulb,
  Link2,
  ListOrdered,
  Maximize2,
  MessageSquareQuote,
  Palette,
  PenTool,
  PlayCircle,
  ShieldCheck,
  Table2,
  Target,
  Workflow,
  Wrench,
} from 'lucide-react';
import type {
  ExternalLinkItem,
  HighlightSection,
  ProjectReport,
} from '../types/portfolio';
import { playBeep, sanitizeHttpUrl } from '../utils/storage';
import {
  CARTRIDGE_PALETTE,
  CartridgePixelIcon,
  SampleEvidenceGraphic,
} from './CartridgeArt';

interface ProjectReportViewProps {
  project: ProjectReport;
  totalProjects: number;
  prevProject: ProjectReport | null;
  nextProject: ProjectReport | null;
  soundEnabled: boolean;
  onBack: () => void;
  onSelectProject: (projectId: string) => void;
  onOpenLightbox: (img: { src: string; caption: string; alt: string }) => void;
  onExportPdf: () => void;
}

const SECTION_META: Record<
  HighlightSection['type'],
  { label: string; icon: typeof FolderTree }
> = {
  tree: { label: 'Sơ đồ cấu trúc', icon: FolderTree },
  table: { label: 'Bảng phân tích', icon: Table2 },
  'prompt-compare': { label: 'So sánh Prompt', icon: GitCompareArrows },
  steps: { label: 'Quy trình thực hiện', icon: ListOrdered },
  principles: { label: 'Nguyên tắc & giải pháp', icon: ShieldCheck },
  'text-list': { label: 'Tổng hợp chuyên sâu', icon: BookOpenCheck },
  'score-chart': { label: 'Biểu đồ đối chiếu', icon: BarChart3 },
  'prompt-matrix': { label: 'Thư viện Prompt', icon: Layers },
  'source-cards': { label: 'Danh mục tham khảo', icon: BookmarkCheck },
  'reading-artifact': { label: 'Học liệu tương tác', icon: PenTool },
};

function getLinkKindStyle(kind: ExternalLinkItem['kind']) {
  switch (kind) {
    case 'PDF':
      return { bg: '#FEE2E2', color: '#B91C1C', border: '#FECACA', icon: FileText };
    case 'Drive':
      return { bg: '#DBEAFE', color: '#1D4ED8', border: '#BFDBFE', icon: FolderTree };
    case 'Canva':
      return { bg: '#F3E8FF', color: '#7E22CE', border: '#E9D5FF', icon: Palette };
    case 'Video':
      return { bg: '#FCE7F3', color: '#BE185D', border: '#FBCFE8', icon: PlayCircle };
    case 'Notion':
      return { bg: '#F1F5F9', color: '#0F172A', border: '#CBD5E1', icon: BookOpenCheck };
    default:
      return { bg: '#ECFDF5', color: '#047857', border: '#A7F3D0', icon: Globe };
  }
}

function CopyButton({
  text,
  soundEnabled,
  label = 'Sao chép',
}: {
  text: string;
  soundEnabled: boolean;
  label?: string;
}) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    playBeep(soundEnabled, 'select');
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className="dm-copy-btn inline-flex items-center gap-1.5 text-[11px] font-semibold px-2.5 py-1 rounded-lg border border-[#CBD5E1] dark:border-slate-600 bg-white dark:bg-slate-800/90 text-[#334155] dark:text-slate-200 hover:border-[#3B5BFD] hover:text-[#3B5BFD] dark:hover:border-indigo-400 dark:hover:text-indigo-300 transition-colors cursor-pointer whitespace-nowrap shrink-0"
      aria-label={copied ? 'Đã sao chép' : label}
    >
      {copied ? (
        <>
          <Check className="w-3 h-3 text-[#059669] dark:text-emerald-400" />
          <span>Đã chép</span>
        </>
      ) : (
        <>
          <Copy className="w-3 h-3" />
          <span>{label}</span>
        </>
      )}
    </button>
  );
}

function highlightChineseToken(text: string, token?: string): ReactNode {
  if (!token || !text.includes(token)) return text;
  const parts = text.split(token);
  return parts.map((part, i) => (
    <span key={i}>
      {part}
      {i < parts.length - 1 && (
        <mark className="dm-token-mark bg-[#FEF08A]/90 dark:bg-amber-400/25 text-[#92400E] dark:text-amber-200 font-bold px-0.5 rounded">
          {token}
        </mark>
      )}
    </span>
  ));
}

function ScoreChartBlock({
  section,
  accentHex,
  strongText,
}: {
  section: Extract<HighlightSection, { type: 'score-chart' }>;
  accentHex: string;
  strongText: string;
}) {
  const seriesColors = [
    { bg: '#F43F5E', track: 'bg-[#FFE4E6] dark:bg-rose-950/50', text: 'text-[#BE123C] dark:text-rose-300' },
    { bg: '#F59E0B', track: 'bg-[#FEF3C7] dark:bg-amber-950/50', text: 'text-[#B45309] dark:text-amber-300' },
    { bg: accentHex, track: 'bg-[#EEF2FF] dark:bg-indigo-950/50', text: 'text-[#312E81] dark:text-indigo-200' },
  ];

  return (
    <div className="space-y-5">
      {/* Clean unboxed legend */}
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12px] text-[#475569] dark:text-slate-300">
        {section.seriesLabels.map((lbl, idx) => (
          <div key={lbl} className="inline-flex items-center gap-2 font-semibold">
            <span
              aria-hidden="true"
              className="w-3 h-3 rounded-xs shrink-0"
              style={{ backgroundColor: seriesColors[idx]?.bg || accentHex }}
            />
            <span>{lbl}</span>
          </div>
        ))}
        <span className="ml-auto font-mono text-[11px] text-[#64748B] dark:text-slate-400 tabular-nums">
          Thang điểm: 0 – {section.maxScore}
        </span>
      </div>

      <div className="space-y-4">
        {section.items.map((item) => {
          const delta =
            item.scores.length >= 2
              ? (item.scores[item.scores.length - 1] - item.scores[0]).toFixed(1)
              : null;
          return (
            <div
              key={item.label}
              className="rounded-xl border border-[#E2E8F0] dark:border-slate-700/80 bg-[#FAFCFF] dark:bg-slate-800/45 p-4 space-y-3"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h4 className="font-display text-[15px] font-bold text-[#181C32] dark:text-slate-100">
                  {item.label}
                </h4>
                {delta && (
                  <span
                    className="font-mono text-[12px] font-bold tabular-nums"
                    style={{ color: strongText }}
                  >
                    Cải thiện +{delta} điểm
                  </span>
                )}
              </div>

              <div className="space-y-2">
                {item.scores.map((score, sIdx) => {
                  const pct = Math.max(4, Math.min(100, (score / section.maxScore) * 100));
                  const style = seriesColors[sIdx] || seriesColors[2];
                  return (
                    <div
                      key={`${item.label}-${sIdx}`}
                      className="grid grid-cols-[72px_1fr_44px] sm:grid-cols-[88px_1fr_52px] items-center gap-3"
                    >
                      <span className="text-[12px] font-medium text-[#475569] dark:text-slate-300 truncate">
                        {section.seriesLabels[sIdx]}
                      </span>
                      <div className={`h-3 rounded-full overflow-hidden ${style.track}`}>
                        <div
                          className="h-full rounded-full transition-all duration-500 ease-out"
                          style={{ width: `${pct}%`, backgroundColor: style.bg }}
                        />
                      </div>
                      <span
                        className={`font-mono text-[12.5px] font-bold text-right tabular-nums ${style.text}`}
                      >
                        {score.toFixed(1)}
                      </span>
                    </div>
                  );
                })}
              </div>

              <p className="text-[12.5px] text-[#525D7A] dark:text-slate-400 leading-relaxed pt-1 border-t border-[#E2E8F0] dark:border-slate-700/70">
                {item.note}
              </p>
            </div>
          );
        })}
      </div>

      {section.summaryNote && (
        <div className="rounded-xl border border-[#C7D2FE] dark:border-indigo-500/30 bg-[#EEF2FF]/75 dark:bg-indigo-950/35 px-4 py-3 flex items-start gap-2.5 text-[13px] text-[#312E81] dark:text-indigo-200 leading-relaxed">
          <BarChart3 className="w-4 h-4 shrink-0 mt-0.5" />
          <p>{section.summaryNote}</p>
        </div>
      )}
    </div>
  );
}

function PromptMatrixBlock({
  section,
  accentHex,
  strongText,
  borderColor,
  softBg,
  soundEnabled,
}: {
  section: Extract<HighlightSection, { type: 'prompt-matrix' }>;
  accentHex: string;
  strongText: string;
  borderColor: string;
  softBg: string;
  soundEnabled: boolean;
}) {
  const [activeGroupId, setActiveGroupId] = useState(section.groups[0]?.id ?? '');
  const activeGroup =
    section.groups.find((g) => g.id === activeGroupId) || section.groups[0];

  if (!activeGroup) return null;

  const getToneClasses = (tone: 'basic' | 'improved' | 'advanced') => {
    if (tone === 'basic') {
      return {
        wrap: 'border-[#FECDD3] dark:border-rose-500/35 bg-[#FFF1F2]/65 dark:bg-rose-950/25',
        head: 'bg-[#FFE4E6]/90 dark:bg-rose-950/55 border-[#FECDD3] dark:border-rose-500/35 text-[#9F1239] dark:text-rose-200',
        score: 'text-[#BE123C] dark:text-rose-300',
      };
    }
    if (tone === 'improved') {
      return {
        wrap: 'border-[#FDE68A] dark:border-amber-500/35 bg-[#FFFBEB]/65 dark:bg-amber-950/20',
        head: 'bg-[#FEF3C7]/90 dark:bg-amber-950/55 border-[#FDE68A] dark:border-amber-500/35 text-[#92400E] dark:text-amber-200',
        score: 'text-[#B45309] dark:text-amber-300',
      };
    }
    return {
      wrap: 'border-[#C7D2FE] dark:border-indigo-500/40 bg-[#F5F7FF]/80 dark:bg-indigo-950/25',
      head: 'bg-[#EEF2FF]/90 dark:bg-indigo-950/60 border-[#C7D2FE] dark:border-indigo-500/40',
      score: '',
    };
  };

  return (
    <div className="space-y-4">
      {section.groups.length > 1 && (
        <div
          className="inline-flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#F1F5FF] dark:bg-slate-800/80 border border-[#DCE4F7] dark:border-slate-700"
          role="tablist"
          aria-label={section.title}
        >
          {section.groups.map((group) => {
            const isActive = group.id === activeGroup.id;
            return (
              <button
                key={group.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  playBeep(soundEnabled, 'select');
                  setActiveGroupId(group.id);
                }}
                className={`px-3.5 py-2 text-[12.5px] font-semibold rounded-lg transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                  isActive
                    ? 'bg-white dark:bg-slate-900 text-[#181C32] dark:text-white shadow-xs border border-[#DCE4F7] dark:border-slate-600'
                    : 'text-[#525D7A] dark:text-slate-300 hover:text-[#181C32] dark:hover:text-white border border-transparent'
                }`}
              >
                {group.tabLabel}
              </button>
            );
          })}
        </div>
      )}

      {(activeGroup.contextTitle || activeGroup.contextBody) && (
        <div
          className="rounded-xl border px-4 py-3 space-y-0.5"
          style={{ backgroundColor: softBg, borderColor }}
        >
          {activeGroup.contextTitle && (
            <div className="text-[13.5px] font-bold text-[#181C32] dark:text-slate-100">
              {activeGroup.contextTitle}
            </div>
          )}
          {activeGroup.contextBody && (
            <p className="text-[12.5px] text-[#475569] dark:text-slate-300 leading-relaxed">
              {activeGroup.contextBody}
            </p>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 gap-3.5">
        {activeGroup.prompts.map((p) => {
          const tc = getToneClasses(p.tone);
          return (
            <div
              key={`${activeGroup.id}-${p.level}`}
              className={`rounded-2xl border overflow-hidden ${tc.wrap}`}
            >
              <div
                className={`px-4 py-2.5 border-b flex flex-wrap items-center justify-between gap-2 ${tc.head}`}
              >
                <div className="flex flex-wrap items-center gap-2 text-[12.5px] font-bold">
                  <span
                    className="w-2 h-2 rounded-sm shrink-0"
                    aria-hidden="true"
                    style={{
                      backgroundColor:
                        p.tone === 'basic'
                          ? '#E11D48'
                          : p.tone === 'improved'
                            ? '#D97706'
                            : accentHex,
                    }}
                  />
                  <span style={p.tone === 'advanced' ? { color: strongText } : undefined}>
                    {p.level}
                  </span>
                  {p.score && (
                    <>
                      <span aria-hidden="true" className="opacity-45">·</span>
                      <span
                        className={`font-mono tabular-nums ${tc.score}`}
                        style={p.tone === 'advanced' ? { color: strongText } : undefined}
                      >
                        {p.score}
                      </span>
                    </>
                  )}
                </div>
                <CopyButton
                  text={p.promptText.replace(/^“|”$/g, '')}
                  soundEnabled={soundEnabled}
                  label="Sao chép prompt"
                />
              </div>

              <div className="p-4 space-y-3">
                <pre className="font-mono text-[12px] text-[#0F172A] dark:text-slate-100 whitespace-pre-wrap leading-[1.72] bg-white dark:bg-slate-900/75 border border-[#E2E8F0] dark:border-slate-700 rounded-xl p-3.5">
                  {p.promptText}
                </pre>

                {p.outputExcerpt && (
                  <div className="flex items-start gap-2.5 text-[13px] text-[#334155] dark:text-slate-200 leading-[1.68]">
                    <MessageSquareQuote className="w-4 h-4 shrink-0 mt-0.5 text-[#64748B] dark:text-slate-400" />
                    <p>{p.outputExcerpt}</p>
                  </div>
                )}

                {p.techniqueNote && (
                  <div className="pt-2 border-t border-dashed border-[#CBD5E1] dark:border-slate-700 text-[12px] text-[#525D7A] dark:text-slate-300 leading-relaxed">
                    <span className="font-semibold" style={{ color: strongText }}>
                      Kỹ thuật trọng tâm:{' '}
                    </span>
                    {p.techniqueNote}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SourceCardsBlock({
  section,
  borderColor,
  strongText,
  stickerBg,
}: {
  section: Extract<HighlightSection, { type: 'source-cards' }>;
  borderColor: string;
  strongText: string;
  stickerBg: string;
}) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
      {section.items.map((src) => {
        const safeUrl = src.url ? sanitizeHttpUrl(src.url) : null;
        return (
          <div
            key={`${src.number}-${src.title}`}
            className="rounded-xl border border-[#DCE4F7] dark:border-slate-700/80 bg-[#FAFCFF] dark:bg-slate-800/45 hover:bg-white dark:hover:bg-slate-800/75 transition-colors p-4 flex flex-col gap-2"
          >
            {/* Unboxed editorial metadata line */}
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11.5px] text-[#525D7A] dark:text-slate-400">
              <span
                className="font-mono font-bold tabular-nums"
                style={{ color: strongText }}
              >
                [{src.number}]
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-medium text-[#181C32] dark:text-slate-200">{src.year}</span>
              <span aria-hidden="true">·</span>
              <span>{src.sourceType}</span>
              {src.credibility && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#047857] dark:text-emerald-300">
                    <CheckCircle2 className="w-3 h-3" />
                    {src.credibility}
                  </span>
                </>
              )}
            </div>

            <div className="font-display text-[14.5px] font-bold text-[#181C32] dark:text-slate-100 leading-snug">
              {src.title}
            </div>

            <div className="text-[12.5px] text-[#475569] dark:text-slate-300 leading-relaxed">
              <span>{src.authors}</span>
              {src.venue && (
                <span className="text-[#64748B] dark:text-slate-400"> · {src.venue}</span>
              )}
            </div>

            {safeUrl && (
              <div className="mt-auto pt-2 border-t border-[#E2E8F0] dark:border-slate-700/70">
                <a
                  href={safeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-[12px] font-mono font-semibold hover:underline break-all"
                  style={{ color: strongText }}
                >
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                  <span>{src.urlLabel || safeUrl}</span>
                </a>
              </div>
            )}
          </div>
        );
      })}
      {section.items.length > 0 && (
        <div
          className="md:col-span-2 rounded-xl border px-4 py-2.5 text-[12px] text-[#475569] dark:text-slate-300 flex items-center justify-between gap-2"
          style={{ backgroundColor: stickerBg, borderColor }}
        >
          <span>Tổng cộng {section.items.length} nguồn tài liệu được trích dẫn trực tiếp từ báo cáo gốc.</span>
          <span className="font-mono font-semibold tabular-nums shrink-0" style={{ color: strongText }}>
            100% đối chiếu
          </span>
        </div>
      )}
    </div>
  );
}

function ReadingArtifactBlock({
  section,
  accentHex,
  borderColor,
  strongText,
  softBg,
  soundEnabled,
}: {
  section: Extract<HighlightSection, { type: 'reading-artifact' }>;
  accentHex: string;
  borderColor: string;
  strongText: string;
  softBg: string;
  soundEnabled: boolean;
}) {
  const [highlightOn, setHighlightOn] = useState(true);
  const [showAnswers, setShowAnswers] = useState(false);

  return (
    <div className="space-y-5">
      {/* Original TCSOL Prompt */}
      {section.sourcePrompt && (
        <div className="rounded-xl border border-[#DCE4F7] dark:border-slate-700/80 bg-[#F8FAFF] dark:bg-slate-800/50 p-4 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-[12px] font-bold text-[#334155] dark:text-slate-200">
              Prompt gốc đã dùng để tạo trọn gói học liệu (TCSOL)
            </span>
            <CopyButton
              text={section.sourcePrompt.replace(/^“|”$/g, '')}
              soundEnabled={soundEnabled}
            />
          </div>
          <pre className="font-mono text-[11.5px] text-[#1E293B] dark:text-slate-200 whitespace-pre-wrap leading-[1.7] bg-white dark:bg-slate-900/70 border border-[#E2E8F0] dark:border-slate-700 rounded-lg p-3">
            {section.sourcePrompt}
          </pre>
        </div>
      )}

      {/* Authentic Chinese Reading Passage */}
      <div
        className="rounded-2xl border-2 overflow-hidden"
        style={{ borderColor, backgroundColor: softBg }}
      >
        <div className="px-4 sm:px-6 py-3.5 bg-white/85 dark:bg-slate-900/75 border-b flex flex-wrap items-center justify-between gap-3" style={{ borderColor }}>
          <div>
            <div className="text-[11px] font-semibold text-[#64748B] dark:text-slate-400">
              Bài đọc hiểu tiếng Trung · Trình độ HSK 3 (~250 chữ Hán)
            </div>
            <h4
              className="font-display text-xl font-bold mt-0.5"
              style={{ color: strongText }}
            >
              《{section.passageTitle}》
            </h4>
          </div>
          {section.highlightToken && (
            <button
              type="button"
              onClick={() => {
                playBeep(soundEnabled, 'select');
                setHighlightOn((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold px-3 py-1.5 rounded-lg border border-[#CBD5E1] dark:border-slate-600 bg-white dark:bg-slate-800 text-[#181C32] dark:text-slate-100 hover:border-[#3B5BFD] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Highlighter className="w-3.5 h-3.5" style={{ color: accentHex }} />
              <span>{highlightOn ? 'Ẩn đánh dấu “得”' : 'Đánh dấu “得”'}</span>
            </button>
          )}
        </div>

        <div className="p-5 sm:p-6 bg-white/95 dark:bg-slate-900/55 space-y-4">
          {section.passageParagraphs.map((para, i) => (
            <p
              key={i}
              className="text-[17px] sm:text-[18.5px] leading-[2.1] text-[#181C32] dark:text-slate-100 indent-8 tracking-wide"
            >
              {highlightOn ? highlightChineseToken(para, section.highlightToken) : para}
            </p>
          ))}
        </div>
      </div>

      {/* Interactive Practice Section */}
      {(section.vocabExercise || section.grammarExercise) && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-slate-700">
            <h4 className="font-display text-[16px] font-bold text-[#181C32] dark:text-slate-100">
              Hệ thống bài tập từ vựng &amp; ngữ pháp đặc thù cho người Việt
            </h4>
            <button
              type="button"
              onClick={() => {
                playBeep(soundEnabled, 'select');
                setShowAnswers((v) => !v);
              }}
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold px-3 py-1.5 rounded-lg border border-[#CBD5E1] dark:border-slate-600 bg-[#F8FAFF] dark:bg-slate-800 text-[#181C32] dark:text-slate-100 hover:border-[#3B5BFD] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {showAnswers ? (
                <>
                  <EyeOff className="w-3.5 h-3.5" />
                  <span>Ẩn đáp án</span>
                </>
              ) : (
                <>
                  <Eye className="w-3.5 h-3.5" />
                  <span>Xem đáp án gợi ý</span>
                </>
              )}
            </button>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
            {section.vocabExercise && (
              <div className="rounded-xl border border-[#DCE4F7] dark:border-slate-700/80 bg-[#FAFCFF] dark:bg-slate-800/45 p-4 space-y-3">
                <div className="space-y-1">
                  <div className="text-[12px] font-bold" style={{ color: strongText }}>
                    Phần A · Từ vựng theo ngữ cảnh
                  </div>
                  <p className="text-[13px] text-[#475569] dark:text-slate-300">
                    {section.vocabExercise.instruction}{' '}
                    <span className="font-semibold text-[#181C32] dark:text-slate-100">
                      {section.vocabExercise.wordBank.join(' / ')}
                    </span>
                  </p>
                </div>
                <ol className="space-y-2.5 text-[15px] text-[#181C32] dark:text-slate-100 leading-relaxed">
                  {section.vocabExercise.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="rounded-lg bg-white dark:bg-slate-900/65 border border-[#E2E8F0] dark:border-slate-700 px-3.5 py-2.5 space-y-1"
                    >
                      <div>
                        <span className="font-mono text-[12px] text-[#64748B] dark:text-slate-400 mr-2 tabular-nums">
                          {idx + 1}.
                        </span>
                        {item.sentence}
                      </div>
                      {showAnswers && (
                        <div className="text-[13px] font-semibold text-[#047857] dark:text-emerald-300 pl-5">
                          Đáp án: {item.answer}
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            )}

            {section.grammarExercise && (
              <div className="rounded-xl border border-[#DCE4F7] dark:border-slate-700/80 bg-[#FAFCFF] dark:bg-slate-800/45 p-4 space-y-3">
                <div className="space-y-1">
                  <div className="text-[12px] font-bold" style={{ color: strongText }}>
                    Phần B · Sửa lỗi bổ ngữ trạng thái “得”
                  </div>
                  <p className="text-[13px] text-[#475569] dark:text-slate-300">
                    {section.grammarExercise.instruction}
                  </p>
                </div>
                <ol className="space-y-2.5 text-[15px] text-[#181C32] dark:text-slate-100 leading-relaxed">
                  {section.grammarExercise.items.map((item, idx) => (
                    <li
                      key={idx}
                      className="rounded-lg bg-white dark:bg-slate-900/65 border border-[#E2E8F0] dark:border-slate-700 px-3.5 py-2.5 space-y-1"
                    >
                      <div>
                        <span className="font-mono text-[12px] text-[#64748B] dark:text-slate-400 mr-2 tabular-nums">
                          {idx + 1}.
                        </span>
                        {item.sentence}
                      </div>
                      {showAnswers && (
                        <div className="pl-5 space-y-0.5 text-[13px]">
                          <div className="font-semibold text-[#047857] dark:text-emerald-300">
                            → {item.correction}
                          </div>
                          <div className="text-[#525D7A] dark:text-slate-300 leading-snug">
                            {item.reason}
                          </div>
                        </div>
                      )}
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Speaking & Writing Tasks */}
      {(section.speakingTask || section.writingTask) && (
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
          {section.speakingTask && (
            <div className="rounded-xl border border-[#DCE4F7] dark:border-slate-700/80 bg-white dark:bg-slate-800/45 p-4 space-y-2.5">
              <div className="font-display text-[15px] font-bold text-[#181C32] dark:text-slate-100">
                {section.speakingTask.title}
              </div>
              <p className="text-[13px] text-[#475569] dark:text-slate-300 leading-relaxed">
                {section.speakingTask.context}
              </p>
              <p className="text-[13px] font-medium text-[#181C32] dark:text-slate-200 leading-relaxed">
                {section.speakingTask.task}
              </p>
              <div className="space-y-2 pt-1">
                {section.speakingTask.frames.map((f) => (
                  <div
                    key={f.role}
                    className="rounded-lg px-3 py-2 text-[13.5px] border border-[#E2E8F0] dark:border-slate-700 bg-[#F8FAFF] dark:bg-slate-900/60"
                  >
                    <span className="font-semibold mr-2" style={{ color: strongText }}>
                      {f.role}:
                    </span>
                    <span className="text-[#181C32] dark:text-slate-100">{f.frame}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {section.writingTask && (
            <div className="rounded-xl border border-[#DCE4F7] dark:border-slate-700/80 bg-white dark:bg-slate-800/45 p-4 space-y-2.5 flex flex-col">
              <div className="font-display text-[15px] font-bold text-[#181C32] dark:text-slate-100">
                {section.writingTask.title}
              </div>
              <p className="text-[13.5px] text-[#334155] dark:text-slate-300 leading-[1.75]">
                {section.writingTask.prompt}
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function ScientificHighlightCard({
  section,
  sectionIndex,
  accentHex,
  softBg,
  stickerBg,
  borderColor,
  strongText,
  soundEnabled,
}: {
  section: HighlightSection;
  sectionIndex: number;
  accentHex: string;
  softBg: string;
  stickerBg: string;
  borderColor: string;
  strongText: string;
  soundEnabled: boolean;
}) {
  const meta = SECTION_META[section.type];
  const SectionIcon = meta.icon;
  const numLabel = String(sectionIndex + 1).padStart(2, '0');
  const anchorId = `report-sec-${sectionIndex + 1}`;

  return (
    <section
      id={anchorId}
      className="scroll-mt-24 rounded-2xl border border-[#DCE4F7] dark:border-slate-700/80 bg-white dark:bg-[#111930] overflow-hidden shadow-[0_6px_22px_rgba(24,28,50,0.04)] animate-stagger"
      style={
        {
          '--i': Math.min(sectionIndex + 2, 8),
        } as CSSProperties
      }
    >
      {/* Top Color Accent Line */}
      <div
        aria-hidden="true"
        className="h-1 w-full"
        style={{
          backgroundImage: `linear-gradient(90deg, ${accentHex} 0%, ${borderColor} 55%, ${accentHex} 100%)`,
        }}
      />

      {/* Editorial Section Header */}
      <div
        className="dm-section-head px-4 sm:px-6 py-4 border-b border-[#E2E8F0] dark:border-slate-700/80 flex items-start gap-3.5"
        style={{ backgroundColor: '#FAFCFF' }}
      >
        <div
          className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
          style={{
            backgroundColor: stickerBg,
            borderColor,
            color: strongText,
          }}
        >
          <SectionIcon className="w-4.5 h-4.5" strokeWidth={2.2} />
        </div>
        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2 text-[11.5px] font-medium">
            <span className="font-mono font-bold tabular-nums" style={{ color: strongText }}>
              Mục {numLabel}
            </span>
            <span aria-hidden="true" className="text-[#CBD5E1] dark:text-slate-600">·</span>
            <span className="text-[#64748B] dark:text-slate-400">{meta.label}</span>
          </div>
          <h3 className="font-display text-lg sm:text-[19px] font-bold text-[#181C32] dark:text-slate-100 leading-snug text-balance">
            {section.title}
          </h3>
          {'caption' in section && section.caption && (
            <p className="text-[13px] text-[#525D7A] dark:text-slate-400 leading-relaxed pt-0.5 break-words">
              {section.caption}
            </p>
          )}
        </div>
      </div>

      {/* Section Body */}
      <div className="p-4 sm:p-6">
        {section.type === 'tree' && (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-[#F8FAFC] dark:bg-slate-900/75 overflow-hidden">
              <div className="px-3.5 py-2 bg-[#EEF2FF]/70 dark:bg-slate-800/90 border-b border-[#CBD5E1] dark:border-slate-700 flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-semibold text-[#475569] dark:text-slate-300">
                  Cây thư mục chuẩn hóa
                </span>
                <CopyButton text={section.treeText} soundEnabled={soundEnabled} />
              </div>
              <div className="p-4 overflow-x-auto lcd-scroll">
                <pre className="font-mono text-[12px] sm:text-[12.5px] text-[#0F172A] dark:text-slate-100 leading-[1.8] whitespace-pre">
                  {section.treeText}
                </pre>
              </div>
            </div>

            {section.notes.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {section.notes.map((note, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl border border-[#E2E8F0] dark:border-slate-700/80 p-3.5 flex gap-3 items-start ${
                      idx === section.notes.length - 1 && section.notes.length % 2 === 1
                        ? 'md:col-span-2'
                        : ''
                    }`}
                    style={{ backgroundColor: stickerBg }}
                  >
                    <span
                      className="w-6 h-6 rounded-lg font-mono text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums border bg-white dark:bg-slate-900"
                      style={{ color: strongText, borderColor }}
                    >
                      0{idx + 1}
                    </span>
                    <p className="text-[13px] text-[#334155] dark:text-slate-200 leading-relaxed">
                      {note}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {section.type === 'table' && (
          <div className="space-y-2.5">
            <div className="overflow-x-auto lcd-scroll rounded-xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-slate-900/50">
              <table className="w-full text-left border-collapse min-w-[540px]">
                <thead>
                  <tr
                    className="border-b-2"
                    style={{ backgroundColor: softBg, borderColor }}
                  >
                    {section.headers.map((head, hIdx) => (
                      <th
                        key={`${head}-${hIdx}`}
                        className="py-3 px-3.5 text-[12px] font-bold whitespace-nowrap align-bottom"
                        style={{ color: strongText }}
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0] dark:divide-slate-700/80">
                  {section.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="align-top odd:bg-white even:bg-[#F8FAFF]/80 dark:odd:bg-slate-900/35 dark:even:bg-slate-800/45 hover:bg-[#EEF2FF]/50 dark:hover:bg-slate-800/75 transition-colors"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-3 px-3.5 text-[13px] leading-[1.68] tabular-nums ${
                            cIdx === 0
                              ? 'font-semibold text-[#181C32] dark:text-slate-100 min-w-[130px]'
                              : 'text-[#334155] dark:text-slate-300'
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between gap-2 text-[11.5px] font-mono text-[#64748B] dark:text-slate-400 tabular-nums">
              <span className="sm:hidden">Vuốt ngang để xem đủ bảng</span>
              <span className="ml-auto">
                {section.rows.length} dòng · {section.headers.length} cột
              </span>
            </div>
          </div>
        )}

        {section.type === 'prompt-compare' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
              <div className="rounded-2xl border border-[#FDA4AF] dark:border-rose-500/40 bg-[#FFF1F2]/75 dark:bg-rose-950/25 overflow-hidden flex flex-col">
                <div className="px-4 py-2.5 bg-[#FFE4E6] dark:bg-rose-950/55 border-b border-[#FDA4AF] dark:border-rose-500/35 flex items-center justify-between gap-2">
                  <span className="font-mono text-xs font-bold text-[#9F1239] dark:text-rose-200">
                    {section.beforeLabel}
                  </span>
                  <CopyButton
                    text={section.beforePrompt.replace(/^“|”$/g, '')}
                    soundEnabled={soundEnabled}
                  />
                </div>
                <div className="p-4 flex flex-col gap-3 flex-1">
                  <pre className="font-mono text-[12px] text-[#881337] dark:text-rose-100 whitespace-pre-wrap leading-[1.7] bg-white dark:bg-slate-900/75 border border-[#FECDD3] dark:border-rose-500/35 rounded-xl p-3.5">
                    {section.beforePrompt}
                  </pre>
                  <div className="mt-auto pt-2 border-t border-dashed border-[#FDA4AF] dark:border-rose-500/40">
                    <p className="text-[13px] text-[#4C0519] dark:text-rose-200 leading-relaxed">
                      {section.beforeOutput}
                    </p>
                  </div>
                </div>
              </div>

              <div
                className="rounded-2xl border overflow-hidden flex flex-col"
                style={{ backgroundColor: stickerBg, borderColor }}
              >
                <div
                  className="px-4 py-2.5 border-b flex items-center justify-between gap-2"
                  style={{ backgroundColor: softBg, borderColor }}
                >
                  <span
                    className="font-mono text-xs font-bold"
                    style={{ color: strongText }}
                  >
                    {section.afterLabel}
                  </span>
                  <CopyButton
                    text={section.afterPrompt.replace(/^“|”$/g, '')}
                    soundEnabled={soundEnabled}
                  />
                </div>
                <div className="p-4 flex flex-col gap-3 flex-1">
                  <pre className="font-mono text-[12px] text-[#0F172A] dark:text-slate-100 whitespace-pre-wrap leading-[1.7] bg-white dark:bg-slate-900/75 border border-[#CBD5E1] dark:border-slate-700 rounded-xl p-3.5">
                    {section.afterPrompt}
                  </pre>
                  <div
                    className="mt-auto pt-2 border-t border-dashed"
                    style={{ borderColor }}
                  >
                    <p className="text-[13px] text-[#1E293B] dark:text-slate-200 leading-relaxed">
                      {section.afterOutput}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-xl border border-[#C7D2FE] dark:border-indigo-500/35 bg-[#EEF2FF]/75 dark:bg-indigo-950/35 p-4 flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-white dark:bg-slate-900 border border-[#C7D2FE] dark:border-indigo-500/40 text-[#4338CA] dark:text-indigo-300 flex items-center justify-center shrink-0 mt-0.5">
                <Cpu className="w-4 h-4" />
              </div>
              <div className="space-y-1 min-w-0">
                <div className="text-[12px] font-bold text-[#3730A3] dark:text-indigo-200">
                  Phân tích cơ chế hoạt động của AI
                </div>
                <p className="text-[13.5px] text-[#334155] dark:text-slate-200 leading-[1.72]">
                  {section.insight}
                </p>
              </div>
            </div>
          </div>
        )}

        {section.type === 'steps' && (
          <div className="relative space-y-2.5">
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[23px] top-5 bottom-5 w-0.5 rounded-full"
              style={{ backgroundColor: softBg }}
            />
            {section.items.map((item, idx) => (
              <div
                key={`${item.step}-${idx}`}
                className="relative flex flex-col sm:flex-row gap-2.5 sm:gap-4 items-start"
              >
                <div
                  className="min-w-[48px] h-8 sm:w-12 sm:h-11 rounded-xl border-2 bg-white dark:bg-slate-900 flex items-center justify-center font-mono text-[10.5px] font-bold tabular-nums shrink-0 z-10 px-2 sm:px-1 text-center leading-none"
                  style={{ borderColor, color: strongText }}
                >
                  {item.step.replace('Bước ', 'B')}
                </div>
                <div className="flex-1 w-full rounded-xl border border-[#E2E8F0] dark:border-slate-700/80 bg-[#FAFCFF] dark:bg-slate-800/45 hover:bg-white dark:hover:bg-slate-800/75 transition-colors p-3.5 sm:p-4 flex flex-col lg:flex-row lg:items-start justify-between gap-2">
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="font-display text-[15px] font-bold text-[#181C32] dark:text-slate-100 leading-snug">
                      {item.title}
                    </div>
                    <p className="text-[13px] text-[#475569] dark:text-slate-300 leading-[1.68]">
                      {item.detail}
                    </p>
                  </div>
                  {item.tool && (
                    <span className="inline-flex items-center gap-1.5 text-[11.5px] font-mono text-[#525D7A] dark:text-slate-300 shrink-0 lg:self-start pt-0.5">
                      <Wrench className="w-3 h-3 shrink-0" style={{ color: accentHex }} />
                      <span className="break-words">{item.tool}</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {section.type === 'principles' && (
          <div className="grid grid-cols-1 gap-3">
            {section.items.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-[#DCE4F7] dark:border-slate-700/80 bg-[#FAFCFF] dark:bg-slate-800/45 overflow-hidden grid grid-cols-1 xl:grid-cols-12"
              >
                <div
                  className="xl:col-span-4 p-4 flex flex-col justify-between gap-2 border-b xl:border-b-0 xl:border-r border-[#E2E8F0] dark:border-slate-700/80"
                  style={{ backgroundColor: stickerBg }}
                >
                  <div className="space-y-1">
                    <div
                      className="font-mono text-[11.5px] font-bold tabular-nums"
                      style={{ color: strongText }}
                    >
                      Nguyên tắc {item.number}
                    </div>
                    <div className="font-display text-[16px] font-bold text-[#181C32] dark:text-slate-100 leading-snug">
                      {item.title}
                    </div>
                  </div>
                  <div className="text-[12px] text-[#525D7A] dark:text-slate-400 leading-snug">
                    {item.policyLink}
                  </div>
                </div>

                <div className="xl:col-span-8 p-4 flex flex-col gap-3 justify-center bg-white dark:bg-slate-900/45">
                  <p className="text-[13.5px] text-[#1E293B] dark:text-slate-200 leading-[1.72]">
                    {item.rule}
                  </p>
                  <div className="rounded-xl bg-[#ECFDF5] dark:bg-emerald-950/35 border border-[#A7F3D0] dark:border-emerald-500/35 p-3 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-[13px] text-[#065F46] dark:text-emerald-200 leading-relaxed">
                      <span className="font-bold mr-1">Giải pháp:</span>
                      {item.solution}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {section.type === 'text-list' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 items-stretch">
            {section.items.map((item, idx) => {
              const isLastOdd =
                idx === section.items.length - 1 && section.items.length % 2 === 1;
              return (
                <div
                  key={`${item.heading}-${idx}`}
                  className={`rounded-xl border border-[#DCE4F7] dark:border-slate-700/80 bg-[#FAFCFF] dark:bg-slate-800/45 hover:bg-white dark:hover:bg-slate-800/70 transition-colors p-4 flex flex-col gap-2 ${
                    isLastOdd ? 'md:col-span-2' : ''
                  }`}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded-md border bg-white dark:bg-slate-900 shrink-0 mt-0.5 tabular-nums"
                      style={{ color: strongText, borderColor }}
                    >
                      0{idx + 1}
                    </span>
                    <div
                      className="font-display text-[15px] font-bold leading-snug"
                      style={{ color: strongText }}
                    >
                      {item.heading}
                    </div>
                  </div>
                  <p className="text-[13px] sm:text-[13.5px] text-[#334155] dark:text-slate-300 leading-[1.72]">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
        )}

        {section.type === 'score-chart' && (
          <ScoreChartBlock
            section={section}
            accentHex={accentHex}
            strongText={strongText}
          />
        )}

        {section.type === 'prompt-matrix' && (
          <PromptMatrixBlock
            section={section}
            accentHex={accentHex}
            strongText={strongText}
            borderColor={borderColor}
            softBg={softBg}
            soundEnabled={soundEnabled}
          />
        )}

        {section.type === 'source-cards' && (
          <SourceCardsBlock
            section={section}
            borderColor={borderColor}
            strongText={strongText}
            stickerBg={stickerBg}
          />
        )}

        {section.type === 'reading-artifact' && (
          <ReadingArtifactBlock
            section={section}
            accentHex={accentHex}
            borderColor={borderColor}
            strongText={strongText}
            softBg={softBg}
            soundEnabled={soundEnabled}
          />
        )}
      </div>
    </section>
  );
}

export function ProjectReportView({
  project,
  totalProjects,
  prevProject,
  nextProject,
  soundEnabled,
  onBack,
  onSelectProject,
  onOpenLightbox,
  onExportPdf,
}: ProjectReportViewProps) {
  const pal = CARTRIDGE_PALETTE[project.cartridgeColor];
  const visibleLinks = project.externalLinks.filter((l) => l.url.trim().length > 0);
  const originalPdfLink = visibleLinks.find((l) => l.kind === 'PDF');
  const safeOriginalPdfUrl = originalPdfLink ? sanitizeHttpUrl(originalPdfLink.url) : null;
  const pdfDownloadName = `Bao-cao-${project.index}-${project.id}.pdf`;
  const realImageCount = project.evidenceImages.filter((i) => i.dataUrl).length;
  const isSingleImage = project.evidenceImages.length === 1;

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <article className="space-y-6">
      {/* Compact Report Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#E2E8F0] dark:border-slate-700/80">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              playBeep(soundEnabled, 'back');
              onBack();
            }}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#475569] dark:text-slate-200 hover:text-[#181C32] dark:hover:text-white bg-[#F8FAFF] dark:bg-slate-800/75 hover:bg-[#EEF2FF] dark:hover:bg-slate-800 border border-[#DCE4F7] dark:border-slate-700 px-3 py-1.5 rounded-xl transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Danh sách bài tập</span>
          </button>
          <span className="hidden sm:inline font-mono text-[11.5px] font-semibold text-[#64748B] dark:text-slate-400 truncate tabular-nums">
            Báo cáo 0{project.index} / 0{totalProjects}
          </span>
        </div>

        {safeOriginalPdfUrl ? (
          <a
            href={safeOriginalPdfUrl}
            download={pdfDownloadName}
            onClick={() => playBeep(soundEnabled, 'open')}
            className="pixel-btn-primary px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Tải PDF báo cáo gốc</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={() => {
              playBeep(soundEnabled, 'open');
              onExportPdf();
            }}
            className="pixel-btn-primary px-3.5 py-2 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Tải PDF báo cáo</span>
          </button>
        )}
      </div>

      {/* Editorial Report Hero */}
      <header
        className="dm-report-hero relative overflow-hidden rounded-3xl border-2 p-5 sm:p-7 animate-stagger"
        style={
          {
            borderColor: pal.border,
            background: `radial-gradient(ellipse 68% 65% at 10% 10%, ${pal.softBg} 0%, transparent 65%), radial-gradient(ellipse 55% 60% at 96% 90%, ${pal.softBg} 0%, transparent 68%), var(--report-hero-base, #FFFFFF)`,
            boxShadow: '0 10px 26px rgba(24, 28, 50, 0.06)',
            '--i': 0,
          } as CSSProperties
        }
      >
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-1.5"
          style={{
            backgroundImage: `linear-gradient(90deg, ${pal.hex} 0%, ${pal.border} 50%, ${pal.hex} 100%)`,
          }}
        />

        <div className="relative z-10 flex items-start justify-between gap-5 pt-1">
          <div className="space-y-2.5 min-w-0 flex-1">
            {/* Unboxed editorial metadata row */}
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[12px] font-medium">
              <span className="font-mono font-bold tabular-nums" style={{ color: pal.strongText }}>
                {project.code}
              </span>
              <span aria-hidden="true" className="text-[#CBD5E1] dark:text-slate-600">·</span>
              <span style={{ color: pal.strongText }}>{project.chapterTitle}</span>
              <span aria-hidden="true" className="text-[#CBD5E1] dark:text-slate-600">·</span>
              <span className="inline-flex items-center gap-1 text-[#525D7A] dark:text-slate-300">
                <Calendar className="w-3.5 h-3.5" />
                {project.completedDate}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-[32px] font-bold text-[#181C32] dark:text-white leading-[1.18] text-balance">
              {project.fullTitle}
            </h1>

            <p className="text-[14px] sm:text-[15px] text-[#475569] dark:text-slate-300 leading-relaxed max-w-[68ch]">
              {project.subtitle}
            </p>

            {/* Quick Report Summary Metrics */}
            <div
              className="pt-3 mt-2 border-t border-dashed flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12px] text-[#475569] dark:text-slate-300"
              style={{ borderColor: pal.border }}
            >
              <span className="font-semibold text-[#181C32] dark:text-slate-100">
                {project.reportLabel}
              </span>
              <span aria-hidden="true" className="text-[#CBD5E1] dark:text-slate-600">·</span>
              <span className="font-mono tabular-nums">
                <strong style={{ color: pal.strongText }}>{project.highlights.length}</strong> mục phân tích chi tiết
              </span>
              {project.evidenceImages.length > 0 && (
                <>
                  <span aria-hidden="true" className="text-[#CBD5E1] dark:text-slate-600">·</span>
                  <span className="font-mono tabular-nums">
                    <strong style={{ color: pal.strongText }}>{project.evidenceImages.length}</strong> hình minh họa
                  </span>
                </>
              )}
              {visibleLinks.length > 0 && (
                <>
                  <span aria-hidden="true" className="text-[#CBD5E1] dark:text-slate-600">·</span>
                  <span className="font-mono tabular-nums">
                    <strong style={{ color: pal.strongText }}>{visibleLinks.length}</strong> tài liệu đính kèm
                  </span>
                </>
              )}
            </div>
          </div>

          <div
            className="hidden sm:flex flex-col items-center justify-center gap-1.5 w-24 h-24 rounded-2xl border-2 bg-white/95 dark:bg-slate-900/90 shadow-xs shrink-0 animate-badge-float"
            style={{ borderColor: pal.border }}
          >
            <CartridgePixelIcon index={project.index} color={pal.hex} size={46} />
            <span
              className="font-mono text-[10px] font-bold leading-none tabular-nums"
              style={{ color: pal.strongText }}
            >
              BÀI 0{project.index}
            </span>
          </div>
        </div>
      </header>

      {/* Executive Overview: Objective + Process + Key Takeaway */}
      <section className="space-y-4 animate-stagger" style={{ '--i': 1 } as CSSProperties}>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
          <div
            className="rounded-2xl border bg-white dark:bg-[#111930] p-5 space-y-2.5 shadow-[0_4px_16px_rgba(24,28,50,0.03)]"
            style={{ borderColor: pal.border }}
          >
            <div className="flex items-center gap-2.5">
              <span
                className="w-8 h-8 rounded-xl flex items-center justify-center shrink-0 border"
                style={{
                  backgroundColor: pal.stickerBg,
                  borderColor: pal.border,
                  color: pal.strongText,
                }}
              >
                <Target className="w-4 h-4" strokeWidth={2.2} />
              </span>
              <h2
                className="font-display text-[17px] font-bold"
                style={{ color: pal.strongText }}
              >
                Mục tiêu bài tập
              </h2>
            </div>
            <p className="text-[13.5px] sm:text-[14px] text-[#334155] dark:text-slate-300 leading-[1.78]">
              {project.objective}
            </p>
          </div>

          <div className="rounded-2xl border border-[#DCE4F7] dark:border-slate-700/80 bg-white dark:bg-[#111930] p-5 space-y-2.5 shadow-[0_4px_16px_rgba(24,28,50,0.03)]">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#F1F5FF] dark:bg-indigo-950/60 border border-[#C7D2FE] dark:border-indigo-500/40 text-[#4338CA] dark:text-indigo-300 flex items-center justify-center shrink-0">
                <Workflow className="w-4 h-4" strokeWidth={2.2} />
              </span>
              <h2 className="font-display text-[17px] font-bold text-[#181C32] dark:text-slate-100">
                Tóm tắt quá trình
              </h2>
            </div>
            <p className="text-[13.5px] sm:text-[14px] text-[#334155] dark:text-slate-300 leading-[1.78]">
              {project.processSummary}
            </p>
          </div>
        </div>

        {/* Key Takeaway Callout (clean hairline border, no border-l-4 cliché) */}
        <div
          className="rounded-2xl border-2 p-4 sm:p-5 flex items-start gap-3.5"
          style={{
            backgroundColor: pal.softBg,
            borderColor: pal.border,
          }}
        >
          <div
            className="w-9 h-9 rounded-xl bg-white dark:bg-slate-900 border flex items-center justify-center shrink-0 mt-0.5"
            style={{ borderColor: pal.border, color: pal.hex }}
          >
            <Lightbulb className="w-4.5 h-4.5" strokeWidth={2.2} />
          </div>
          <div className="space-y-1 min-w-0">
            <div
              className="text-[12px] font-bold"
              style={{ color: pal.strongText }}
            >
              Điểm cốt lõi rút ra
            </div>
            <p className="text-[14px] font-semibold text-[#181C32] dark:text-slate-100 leading-[1.72]">
              {project.keyTakeaway}
            </p>
          </div>
        </div>
      </section>

      {/* Clean Quick-Jump Table of Contents */}
      <nav
        aria-label="Điều hướng nhanh các mục trong báo cáo"
        className="rounded-2xl border border-[#DCE4F7] dark:border-slate-700/80 bg-[#F8FAFF] dark:bg-[#111930] px-4 py-3.5 space-y-2.5"
      >
        <div className="text-[12px] font-bold text-[#525D7A] dark:text-slate-400">
          Mục lục nội dung báo cáo ({project.highlights.length} mục chính)
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-2 text-[12.5px]">
          {project.highlights.map((block, idx) => (
            <button
              key={`nav-${idx}`}
              type="button"
              onClick={() => scrollToSection(`report-sec-${idx + 1}`)}
              className="text-left text-[#334155] dark:text-slate-300 hover:text-[#3B5BFD] dark:hover:text-indigo-300 font-medium inline-flex items-baseline gap-1.5 cursor-pointer transition-colors min-w-0"
            >
              <span
                className="font-mono font-bold tabular-nums shrink-0"
                style={{ color: pal.strongText }}
              >
                {String(idx + 1).padStart(2, '0')}.
              </span>
              <span className="truncate">{block.title}</span>
            </button>
          ))}
          {project.evidenceImages.length > 0 && (
            <button
              type="button"
              onClick={() => scrollToSection('report-gallery')}
              className="text-left text-[#334155] dark:text-slate-300 hover:text-[#3B5BFD] dark:hover:text-indigo-300 font-medium inline-flex items-baseline gap-1.5 cursor-pointer transition-colors"
            >
              <span className="font-mono font-bold shrink-0" style={{ color: pal.strongText }}>
                +
              </span>
              <span className="truncate">Minh họa từ PDF gốc ({project.evidenceImages.length})</span>
            </button>
          )}
          {visibleLinks.length > 0 && (
            <button
              type="button"
              onClick={() => scrollToSection('report-links')}
              className="text-left text-[#334155] dark:text-slate-300 hover:text-[#3B5BFD] dark:hover:text-indigo-300 font-medium inline-flex items-baseline gap-1.5 cursor-pointer transition-colors"
            >
              <span className="font-mono font-bold shrink-0" style={{ color: pal.strongText }}>
                +
              </span>
              <span className="truncate">Liên kết tài liệu gốc ({visibleLinks.length})</span>
            </button>
          )}
        </div>
      </nav>

      {/* Main Rich Analysis Sections */}
      <div className="space-y-5">
        {project.highlights.map((block, idx) => (
          <ScientificHighlightCard
            key={`${project.id}-sec-${idx}`}
            section={block}
            sectionIndex={idx}
            accentHex={pal.hex}
            softBg={pal.softBg}
            stickerBg={pal.stickerBg}
            borderColor={pal.border}
            strongText={pal.strongText}
            soundEnabled={soundEnabled}
          />
        ))}
      </div>

      {/* Scientific Figure Gallery */}
      {project.evidenceImages.length > 0 && (
        <section
          id="report-gallery"
          className="scroll-mt-24 rounded-2xl border border-[#DCE4F7] dark:border-slate-700/80 bg-white dark:bg-[#111930] overflow-hidden shadow-[0_6px_22px_rgba(24,28,50,0.04)]"
        >
          <div className="dm-section-head px-4 sm:px-6 py-4 bg-[#FAFCFF] border-b border-[#E2E8F0] dark:border-slate-700/80 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                style={{
                  backgroundColor: pal.stickerBg,
                  borderColor: pal.border,
                  color: pal.strongText,
                }}
              >
                <ImageIcon className="w-4.5 h-4.5" strokeWidth={2.2} />
              </div>
              <div>
                <div className="text-[11.5px] font-bold" style={{ color: pal.strongText }}>
                  Phụ lục hình ảnh
                </div>
                <h3 className="font-display text-lg font-bold text-[#181C32] dark:text-slate-100 leading-snug">
                  Minh họa báo cáo
                </h3>
              </div>
            </div>
            {realImageCount > 0 && (
              <span className="text-[12px] text-[#525D7A] dark:text-slate-300 font-medium tabular-nums">
                {realImageCount} ảnh trích từ PDF gốc · Nhấn để phóng to
              </span>
            )}
          </div>

          <div className="p-4 sm:p-6">
            <div
              className={
                isSingleImage
                  ? 'max-w-[520px] mx-auto w-full'
                  : 'grid grid-cols-1 xl:grid-cols-2 gap-4'
              }
            >
              {project.evidenceImages.map((img, idx) => {
                const isLastOdd =
                  !isSingleImage &&
                  idx === project.evidenceImages.length - 1 &&
                  project.evidenceImages.length % 2 === 1;
                return (
                  <figure
                    key={img.id}
                    className={`group rounded-2xl border border-[#CBD5E1] dark:border-slate-700 bg-white dark:bg-slate-900/60 overflow-hidden shadow-2xs hover:shadow-md transition-shadow flex flex-col ${
                      isLastOdd ? 'xl:col-span-2 xl:max-w-[660px] xl:mx-auto xl:w-full' : ''
                    }`}
                  >
                    <div
                      className={`relative bg-[#F8FAFF] dark:bg-slate-800/60 flex items-center justify-center ${
                        isSingleImage
                          ? 'h-[420px] sm:h-[520px] p-3'
                          : 'h-[300px] sm:h-[340px] p-2.5'
                      }`}
                    >
                      {img.dataUrl ? (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              onOpenLightbox({
                                src: img.dataUrl!,
                                caption: img.caption,
                                alt: img.alt,
                              })
                            }
                            className="w-full h-full flex items-center justify-center cursor-zoom-in focus:outline-none"
                            aria-label={`Phóng to: ${img.alt}`}
                          >
                            <img
                              src={img.dataUrl}
                              alt={img.alt}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg border border-[#E2E8F0] dark:border-slate-700 bg-white shadow-2xs transition-transform duration-200 group-hover:scale-[1.015]"
                            />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              onOpenLightbox({
                                src: img.dataUrl!,
                                caption: img.caption,
                                alt: img.alt,
                              })
                            }
                            className="absolute bottom-3 right-3 bg-white/95 hover:bg-white border border-[#181C32] text-[#181C32] px-2.5 py-1 text-[11px] font-mono font-semibold inline-flex items-center gap-1 cursor-pointer rounded-lg shadow-xs"
                          >
                            <Maximize2 className="w-3 h-3" />
                            Phóng to
                          </button>
                        </>
                      ) : (
                        <SampleEvidenceGraphic
                          sampleType={img.sampleType || 'folder-tree'}
                          color={pal.hex}
                        />
                      )}
                    </div>
                    <figcaption className="p-3.5 text-[12.5px] leading-[1.6] text-[#475569] dark:text-slate-300 border-t border-[#E2E8F0] dark:border-slate-700 bg-white dark:bg-slate-900/75 mt-auto">
                      <span
                        className="font-mono font-bold mr-1.5"
                        style={{ color: pal.strongText }}
                      >
                        Hình {idx + 1}.
                      </span>
                      {img.caption}
                    </figcaption>
                  </figure>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Document Links Section */}
      {visibleLinks.length > 0 && (
        <section
          id="report-links"
          className="scroll-mt-24 rounded-2xl border border-[#DCE4F7] dark:border-slate-700/80 bg-white dark:bg-[#111930] overflow-hidden shadow-[0_6px_22px_rgba(24,28,50,0.04)]"
        >
          <div className="dm-section-head px-4 sm:px-6 py-4 bg-[#FAFCFF] border-b border-[#E2E8F0] dark:border-slate-700/80 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] dark:bg-indigo-950/60 border border-[#C7D2FE] dark:border-indigo-500/40 text-[#4338CA] dark:text-indigo-300 flex items-center justify-center shrink-0">
              <Link2 className="w-4.5 h-4.5" strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-[11.5px] font-bold text-[#4338CA] dark:text-indigo-300">
                Tài liệu tham chiếu
              </div>
              <h3 className="font-display text-lg font-bold text-[#181C32] dark:text-slate-100 leading-snug">
                Liên kết tài liệu
              </h3>
            </div>
          </div>

          <div className="p-4 sm:p-6">
            <div
              className={`grid gap-3 ${
                visibleLinks.length > 1 ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
              }`}
            >
              {visibleLinks.map((link) => {
                const safeHref = sanitizeHttpUrl(link.url);
                if (!safeHref) return null;
                const kindStyle = getLinkKindStyle(link.kind);
                const KindIcon = kindStyle.icon;
                return (
                  <a
                    key={link.id}
                    href={safeHref}
                    target="_blank"
                    rel="noreferrer"
                    className="group rounded-xl border border-[#DCE4F7] dark:border-slate-700 hover:border-[#3B5BFD] dark:hover:border-indigo-400 bg-[#FAFCFF] dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 p-3.5 flex items-center gap-3 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-xs"
                  >
                    <span
                      className="dm-kind-chip w-10 h-10 rounded-xl border flex items-center justify-center shrink-0"
                      style={{
                        backgroundColor: kindStyle.bg,
                        borderColor: kindStyle.border,
                        color: kindStyle.color,
                      }}
                    >
                      <KindIcon className="w-4.5 h-4.5" />
                    </span>
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <div className="text-[11px] font-mono font-semibold text-[#64748B] dark:text-slate-400">
                        {link.kind}
                      </div>
                      <div className="text-[13.5px] font-semibold text-[#181C32] dark:text-slate-100 leading-snug truncate">
                        {link.label}
                      </div>
                      {link.note && (
                        <div className="text-[11.5px] text-[#64748B] dark:text-slate-400 truncate">
                          {link.note}
                        </div>
                      )}
                    </div>
                    <ExternalLink className="w-4 h-4 shrink-0 text-[#3B5BFD] dark:text-indigo-300 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Closing Polite Note to Instructors */}
      <div
        className="rounded-2xl border p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4"
        style={{
          backgroundColor: pal.stickerBg,
          borderColor: pal.border,
        }}
      >
        <p className="text-[13.5px] text-[#334155] dark:text-slate-200 leading-relaxed max-w-[62ch]">
          Để xem thêm chi tiết sản phẩm, thầy cô vui lòng xem ở mục{' '}
          <span className="font-semibold text-[#181C32] dark:text-white">Liên kết tài liệu</span>{' '}
          hoặc có thể tải bản gốc PDF. Em xin trân trọng cảm ơn thầy cô ạ.
        </p>
        {safeOriginalPdfUrl && (
          <a
            href={safeOriginalPdfUrl}
            download={pdfDownloadName}
            onClick={() => playBeep(soundEnabled, 'open')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 border-2 border-[#181C32] dark:border-slate-300 text-xs font-display font-bold text-[#181C32] dark:text-slate-100 shadow-[2px_2px_0_rgba(24,28,50,0.18)] hover:-translate-y-0.5 transition-transform whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" style={{ color: pal.hex }} />
            <span>Tải bản gốc</span>
          </a>
        )}
      </div>

      {/* Previous / Next Report Navigation Cards */}
      {(prevProject || nextProject) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-[#E2E8F0] dark:border-slate-700/80">
          {prevProject ? (
            <button
              type="button"
              onClick={() => {
                playBeep(soundEnabled, 'select');
                onSelectProject(prevProject.id);
              }}
              className="group text-left rounded-2xl border border-[#DCE4F7] dark:border-slate-700 hover:border-[#3B5BFD] dark:hover:border-indigo-400 bg-[#F8FAFF] dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 p-3.5 flex items-center gap-3 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#64748B] dark:text-slate-400 group-hover:text-[#3B5BFD] dark:group-hover:text-indigo-300 group-hover:-translate-x-0.5 transition-transform shrink-0" />
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-[#64748B] dark:text-slate-400 font-semibold">
                  Bài trước · 0{prevProject.index}
                </div>
                <div className="font-display text-[14px] font-bold text-[#181C32] dark:text-slate-100 truncate">
                  {prevProject.shortTitle}
                </div>
              </div>
            </button>
          ) : (
            <div className="hidden sm:block" />
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => {
                playBeep(soundEnabled, 'select');
                onSelectProject(nextProject.id);
              }}
              className="group text-right rounded-2xl border border-[#DCE4F7] dark:border-slate-700 hover:border-[#3B5BFD] dark:hover:border-indigo-400 bg-[#F8FAFF] dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 p-3.5 flex items-center justify-end gap-3 transition-all cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-[11px] font-mono text-[#64748B] dark:text-slate-400 font-semibold">
                  Bài tiếp theo · 0{nextProject.index}
                </div>
                <div className="font-display text-[14px] font-bold text-[#181C32] dark:text-slate-100 truncate">
                  {nextProject.shortTitle}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#64748B] dark:text-slate-400 group-hover:text-[#3B5BFD] dark:group-hover:text-indigo-300 group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>
          )}
        </div>
      )}
    </article>
  );
}
