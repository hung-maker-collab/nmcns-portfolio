import type { CSSProperties } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpenCheck,
  Calendar,
  CheckCircle2,
  Cpu,
  Download,
  ExternalLink,
  FileText,
  FolderTree,
  GitCompareArrows,
  Globe,
  Image as ImageIcon,
  Lightbulb,
  Link2,
  ListOrdered,
  Maximize2,
  Palette,
  PlayCircle,
  ShieldCheck,
  Sparkles,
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
  'text-list': { label: 'Tổng hợp phân tích', icon: BookOpenCheck },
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

function ScientificHighlightCard({
  section,
  sectionIndex,
  accentHex,
  softBg,
  stickerBg,
  borderColor,
  strongText,
}: {
  section: HighlightSection;
  sectionIndex: number;
  accentHex: string;
  softBg: string;
  stickerBg: string;
  borderColor: string;
  strongText: string;
}) {
  const meta = SECTION_META[section.type];
  const SectionIcon = meta.icon;
  const numLabel = `0${sectionIndex + 1}`;
  const anchorId = `report-sec-${sectionIndex + 1}`;

  return (
    <section
      id={anchorId}
      className="scroll-mt-24 rounded-2xl border bg-white overflow-hidden shadow-[0_6px_22px_rgba(24,28,50,0.04)] card-interactive animate-stagger"
      style={
        {
          borderColor: '#DCE4F7',
          '--i': Math.min(sectionIndex + 2, 8),
        } as CSSProperties
      }
    >
      {/* Top Color Accent Line */}
      <div
        aria-hidden="true"
        className="h-1 w-full animate-gradient-bar"
        style={{ backgroundImage: `linear-gradient(90deg, ${accentHex} 0%, ${borderColor} 50%, ${accentHex} 100%)` }}
      />

      {/* Scientific Section Header */}
      <div
        className="dm-section-head px-4 sm:px-6 py-4 border-b border-[#E2E8F0] flex items-start gap-3.5"
        style={{ backgroundColor: '#FAFCFF' }}
      >
        <div
          className="w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 shadow-2xs"
          style={{
            backgroundColor: stickerBg,
            borderColor,
            color: strongText,
          }}
        >
          <SectionIcon className="w-4.5 h-4.5" strokeWidth={2.2} />
        </div>
        <div className="min-w-0 flex-1 space-y-0.5">
          <div className="flex flex-wrap items-center gap-2 text-[10.5px] font-mono font-bold tracking-wide uppercase">
            <span style={{ color: strongText }}>Mục {numLabel}</span>
            <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
            <span className="text-[#64748B]">{meta.label}</span>
          </div>
          <h3 className="font-display text-lg sm:text-[19px] font-bold text-[#181C32] leading-snug">
            {section.title}
          </h3>
          {'caption' in section && section.caption && (
            <p className="text-[13px] text-[#525D7A] leading-relaxed pt-0.5 break-words">
              {section.caption}
            </p>
          )}
        </div>
      </div>

      {/* Section Content */}
      <div className="p-4 sm:p-6">
        {section.type === 'tree' && (
          <div className="space-y-4">
            <div className="rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] overflow-hidden">
              <div className="px-3.5 py-2 bg-[#EEF2FF]/70 border-b border-[#CBD5E1] flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FDA4AF]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#FDE68A]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#6EE7B7]" />
                </div>
                <span className="font-mono text-[10.5px] font-semibold text-[#475569]">
                  Cây thư mục chuẩn hóa
                </span>
              </div>
              <div className="p-4 overflow-x-auto lcd-scroll">
                <pre className="font-mono text-[12px] sm:text-[12.5px] text-[#0F172A] leading-[1.78] whitespace-pre">
                  {section.treeText}
                </pre>
              </div>
            </div>

            {section.notes.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {section.notes.map((note, idx) => (
                  <div
                    key={idx}
                    className={`rounded-xl border p-3.5 flex gap-3 items-start ${
                      idx === section.notes.length - 1 && section.notes.length % 2 === 1
                        ? 'md:col-span-2'
                        : ''
                    }`}
                    style={{
                      backgroundColor: stickerBg,
                      borderColor: '#E2E8F0',
                    }}
                  >
                    <span
                      className="w-6 h-6 rounded-lg font-mono text-[11px] font-bold flex items-center justify-center shrink-0 tabular-nums border bg-white"
                      style={{ color: strongText, borderColor }}
                    >
                      0{idx + 1}
                    </span>
                    <p className="text-[13px] text-[#334155] leading-relaxed">{note}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {section.type === 'table' && (
          <div className="space-y-2.5">
            <div className="overflow-x-auto lcd-scroll rounded-xl border border-[#CBD5E1] bg-white">
              <table className="w-full text-left border-collapse min-w-[520px]">
                <thead>
                  <tr
                    className="border-b-2"
                    style={{ backgroundColor: softBg, borderColor }}
                  >
                    {section.headers.map((head, hIdx) => (
                      <th
                        key={`${head}-${hIdx}`}
                        className="py-3 px-3.5 text-[11.5px] font-mono font-bold whitespace-nowrap align-bottom"
                        style={{ color: strongText }}
                      >
                        {head}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#E2E8F0]">
                  {section.rows.map((row, rIdx) => (
                    <tr
                      key={rIdx}
                      className="align-top odd:bg-white even:bg-[#F8FAFF]/80 hover:bg-[#EEF2FF]/50 transition-colors"
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`py-3 px-3.5 text-[13px] leading-[1.65] tabular-nums ${
                            cIdx === 0
                              ? 'font-semibold text-[#181C32] min-w-[130px]'
                              : 'text-[#334155]'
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
            <div className="flex items-center justify-end gap-2 text-[11px] font-mono text-[#64748B]">
              <span>
                {section.rows.length} dòng · {section.headers.length} cột
              </span>
            </div>
          </div>
        )}

        {section.type === 'prompt-compare' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
              {/* Before Card */}
              <div className="rounded-2xl border border-[#FDA4AF] bg-[#FFF1F2]/75 overflow-hidden flex flex-col">
                <div className="px-4 py-2.5 bg-[#FFE4E6] border-b border-[#FDA4AF] flex items-center gap-2">
                  <span aria-hidden="true" className="w-2.5 h-2.5 rounded-full bg-[#E11D48]" />
                  <span className="font-mono text-xs font-bold text-[#9F1239]">
                    {section.beforeLabel}
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-3 flex-1">
                  <pre className="font-mono text-[11.5px] sm:text-xs text-[#881337] whitespace-pre-wrap leading-[1.7] bg-white border border-[#FECDD3] rounded-xl p-3.5 shadow-2xs">
                    {section.beforePrompt}
                  </pre>
                  <div className="mt-auto pt-2 border-t border-dashed border-[#FDA4AF]">
                    <p className="text-[13px] text-[#4C0519] leading-relaxed">
                      {section.beforeOutput}
                    </p>
                  </div>
                </div>
              </div>

              {/* After Card */}
              <div
                className="rounded-2xl border overflow-hidden flex flex-col"
                style={{ backgroundColor: stickerBg, borderColor }}
              >
                <div
                  className="px-4 py-2.5 border-b flex items-center gap-2"
                  style={{ backgroundColor: softBg, borderColor }}
                >
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full"
                    style={{ backgroundColor: accentHex }}
                  />
                  <span
                    className="font-mono text-xs font-bold"
                    style={{ color: strongText }}
                  >
                    {section.afterLabel}
                  </span>
                </div>
                <div className="p-4 flex flex-col gap-3 flex-1">
                  <pre className="font-mono text-[11.5px] text-[#0F172A] whitespace-pre-wrap leading-[1.7] bg-white border border-[#CBD5E1] rounded-xl p-3.5 shadow-2xs">
                    {section.afterPrompt}
                  </pre>
                  <div
                    className="mt-auto pt-2 border-t border-dashed"
                    style={{ borderColor }}
                  >
                    <p className="text-[13px] text-[#1E293B] leading-relaxed">
                      {section.afterOutput}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Mechanism Insight Box */}
            <div className="rounded-xl border border-[#C7D2FE] bg-gradient-to-r from-[#EEF2FF] to-[#F8FAFF] p-4 flex items-start gap-3">
              <div className="w-8 h-8 rounded-lg bg-white border border-[#C7D2FE] text-[#4338CA] flex items-center justify-center shrink-0 mt-0.5 shadow-2xs">
                <Cpu className="w-4 h-4" />
              </div>
              <div className="space-y-1 min-w-0">
                <div className="text-xs font-mono font-bold text-[#3730A3] uppercase tracking-wide">
                  Phân tích cơ chế hoạt động của AI
                </div>
                <p className="text-[13.5px] text-[#334155] leading-[1.72]">
                  {section.insight}
                </p>
              </div>
            </div>
          </div>
        )}

        {section.type === 'steps' && (
          <div className="relative space-y-3">
            {/* Vertical Connecting Line on Desktop */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[23px] top-5 bottom-5 w-0.5 rounded-full"
              style={{ backgroundColor: softBg }}
            />
            {section.items.map((item, idx) => (
              <div
                key={`${item.step}-${idx}`}
                className="relative flex flex-col sm:flex-row gap-3 sm:gap-4 items-start"
              >
                <div
                  className="w-12 h-9 sm:w-12 sm:h-12 rounded-xl border-2 bg-white flex items-center justify-center font-mono text-[11px] font-bold tabular-nums shrink-0 z-10 shadow-2xs px-1 text-center leading-none"
                  style={{ borderColor, color: strongText }}
                >
                  {item.step}
                </div>
                <div className="flex-1 w-full rounded-xl border border-[#E2E8F0] bg-[#FAFCFF] hover:bg-white hover:border-[#C7D2FE] transition-colors p-4 flex flex-col lg:flex-row lg:items-start justify-between gap-2.5">
                  <div className="space-y-1 min-w-0 flex-1">
                    <div className="font-display text-[15px] font-bold text-[#181C32] leading-snug">
                      {item.title}
                    </div>
                    <p className="text-[13px] text-[#475569] leading-[1.68]">
                      {item.detail}
                    </p>
                  </div>
                  {item.tool && (
                    <span
                      className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg border shrink-0 self-start max-w-full"
                      style={{
                        backgroundColor: stickerBg,
                        borderColor,
                        color: strongText,
                      }}
                    >
                      <Wrench className="w-3 h-3 shrink-0" />
                      <span className="break-words">{item.tool}</span>
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {section.type === 'principles' && (
          <div className="grid grid-cols-1 gap-3.5">
            {section.items.map((item) => (
              <div
                key={item.number}
                className="rounded-2xl border border-[#DCE4F7] bg-[#FAFCFF] overflow-hidden grid grid-cols-1 xl:grid-cols-12"
              >
                <div
                  className="xl:col-span-4 p-4 flex flex-col justify-between gap-2 border-b xl:border-b-0 xl:border-r border-[#E2E8F0]"
                  style={{ backgroundColor: stickerBg }}
                >
                  <div className="space-y-1.5">
                    <span
                      className="inline-flex items-center font-mono text-[11px] font-bold tabular-nums px-2 py-0.5 rounded-md bg-white border"
                      style={{ color: strongText, borderColor }}
                    >
                      Nguyên tắc {item.number}
                    </span>
                    <div className="font-display text-[16px] font-bold text-[#181C32] leading-snug">
                      {item.title}
                    </div>
                  </div>
                  <div className="text-[11.5px] font-mono text-[#525D7A] leading-snug pt-1">
                    {item.policyLink}
                  </div>
                </div>

                <div className="xl:col-span-8 p-4 flex flex-col gap-3 justify-center bg-white">
                  <p className="text-[13.5px] text-[#1E293B] leading-[1.72]">
                    {item.rule}
                  </p>
                  <div className="rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] p-3 flex items-start gap-2.5">
                    <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0 mt-0.5" />
                    <p className="text-[13px] text-[#065F46] leading-relaxed">
                      <span className="font-mono text-[11px] font-bold uppercase mr-1.5">
                        Giải pháp:
                      </span>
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
                  className={`rounded-xl border border-[#DCE4F7] bg-[#FAFCFF] hover:bg-white transition-colors p-4 flex flex-col gap-2 border-l-4 ${
                    isLastOdd ? 'md:col-span-2' : ''
                  }`}
                  style={{ borderLeftColor: accentHex }}
                >
                  <div className="flex items-start gap-2.5">
                    <span
                      className="font-mono text-[10.5px] font-bold px-1.5 py-0.5 rounded bg-white border shrink-0 mt-0.5 tabular-nums"
                      style={{ color: strongText, borderColor }}
                    >
                      0{idx + 1}
                    </span>
                    <div
                      className="font-display text-[14.5px] font-bold leading-snug"
                      style={{ color: strongText }}
                    >
                      {item.heading}
                    </div>
                  </div>
                  <p className="text-[13px] sm:text-[13.5px] text-[#334155] leading-[1.72]">
                    {item.body}
                  </p>
                </div>
              );
            })}
          </div>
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
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              playBeep(soundEnabled, 'back');
              onBack();
            }}
            className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#475569] hover:text-[#181C32] bg-[#F8FAFF] hover:bg-[#EEF2FF] border border-[#DCE4F7] px-3 py-1.5 rounded-xl transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Danh sách bài tập</span>
          </button>
          <span className="hidden sm:inline font-mono text-[11px] font-semibold text-[#64748B] truncate tabular-nums">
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

      {/* Editorial Pastel Report Hero */}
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
        <Sparkles
          aria-hidden="true"
          className="w-4 h-4 absolute top-5 right-[18%] animate-sparkle opacity-65"
          style={{ color: pal.hex }}
        />

        <div className="relative z-10 flex items-start justify-between gap-5">
          <div className="space-y-2.5 min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] font-mono font-bold uppercase tracking-wide">
              <span
                className="px-2 py-0.5 rounded-md bg-white border tabular-nums"
                style={{ color: pal.strongText, borderColor: pal.border }}
              >
                {project.code}
              </span>
              <span style={{ color: pal.strongText }}>{project.chapterTitle}</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">·</span>
              <span className="inline-flex items-center gap-1 text-[#525D7A] font-semibold">
                <Calendar className="w-3 h-3" />
                {project.completedDate}
              </span>
            </div>

            <h1 className="font-display text-2xl sm:text-[31px] font-bold text-[#181C32] leading-[1.2]">
              {project.fullTitle}
            </h1>

            <p className="text-[14px] sm:text-[14.5px] text-[#475569] leading-relaxed max-w-[68ch]">
              {project.subtitle}
            </p>

            {/* Quick Report Structure Metrics */}
            <div className="pt-2.5 mt-2 border-t border-dashed flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11.5px] text-[#475569]" style={{ borderColor: pal.border }}>
              <span className="font-medium text-[#181C32]">{project.reportLabel}</span>
              <span aria-hidden="true" className="text-[#CBD5E1]">|</span>
              <span className="font-mono tabular-nums">
                <strong style={{ color: pal.strongText }}>{project.highlights.length}</strong> mục phân tích
              </span>
              {project.evidenceImages.length > 0 && (
                <>
                  <span aria-hidden="true" className="text-[#CBD5E1]">|</span>
                  <span className="font-mono tabular-nums">
                    <strong style={{ color: pal.strongText }}>{project.evidenceImages.length}</strong> hình minh họa
                  </span>
                </>
              )}
              {visibleLinks.length > 0 && (
                <>
                  <span aria-hidden="true" className="text-[#CBD5E1]">|</span>
                  <span className="font-mono tabular-nums">
                    <strong style={{ color: pal.strongText }}>{visibleLinks.length}</strong> tài liệu đính kèm
                  </span>
                </>
              )}
            </div>
          </div>

          <div
            className="hidden sm:flex flex-col items-center justify-center gap-1.5 w-24 h-24 rounded-2xl border-2 bg-white/95 shadow-xs shrink-0 animate-badge-float"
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
            className="rounded-2xl border bg-white p-5 space-y-2.5 shadow-[0_4px_16px_rgba(24,28,50,0.03)]"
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
            <p className="text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.78]">
              {project.objective}
            </p>
          </div>

          <div className="rounded-2xl border border-[#DCE4F7] bg-white p-5 space-y-2.5 shadow-[0_4px_16px_rgba(24,28,50,0.03)]">
            <div className="flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-xl bg-[#F1F5FF] border border-[#C7D2FE] text-[#4338CA] flex items-center justify-center shrink-0">
                <Workflow className="w-4 h-4" strokeWidth={2.2} />
              </span>
              <h2 className="font-display text-[17px] font-bold text-[#181C32]">
                Tóm tắt quá trình
              </h2>
            </div>
            <p className="text-[13.5px] sm:text-[14px] text-[#334155] leading-[1.78]">
              {project.processSummary}
            </p>
          </div>
        </div>

        {/* Key Takeaway Callout */}
        <div
          className="rounded-2xl border border-l-4 p-4 sm:p-5 flex items-start gap-3.5"
          style={{
            backgroundColor: pal.softBg,
            borderColor: pal.border,
            borderLeftColor: pal.hex,
          }}
        >
          <div className="w-9 h-9 rounded-xl bg-white border flex items-center justify-center shrink-0 mt-0.5 shadow-2xs" style={{ borderColor: pal.border, color: pal.hex }}>
            <Lightbulb className="w-4.5 h-4.5" strokeWidth={2.2} />
          </div>
          <div className="space-y-1 min-w-0">
            <div
              className="text-[11px] font-mono font-bold uppercase tracking-wide"
              style={{ color: pal.strongText }}
            >
              Điểm cốt lõi rút ra
            </div>
            <p className="text-[14px] font-semibold text-[#181C32] leading-[1.7]">
              {project.keyTakeaway}
            </p>
          </div>
        </div>
      </section>

      {/* Lightweight Scientific Section Index Strip */}
      <nav
        aria-label="Điều hướng nhanh các mục trong báo cáo"
        className="rounded-2xl border border-[#DCE4F7] bg-[#F8FAFF] px-4 py-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs"
      >
        <span className="font-mono font-bold text-[#525D7A] uppercase tracking-wide text-[10.5px] shrink-0">
          Cấu trúc bài:
        </span>
        {project.highlights.map((block, idx) => (
          <button
            key={`nav-${idx}`}
            type="button"
            onClick={() => scrollToSection(`report-sec-${idx + 1}`)}
            className="text-[#334155] hover:text-[#3B5BFD] font-medium inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <span className="font-mono font-bold tabular-nums" style={{ color: pal.strongText }}>
              0{idx + 1}.
            </span>
            <span className="truncate max-w-[200px] sm:max-w-[260px]">{block.title}</span>
          </button>
        ))}
        {project.evidenceImages.length > 0 && (
          <button
            type="button"
            onClick={() => scrollToSection('report-gallery')}
            className="text-[#334155] hover:text-[#3B5BFD] font-medium inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <span className="font-mono font-bold" style={{ color: pal.strongText }}>
              •
            </span>
            <span>Minh họa ({project.evidenceImages.length})</span>
          </button>
        )}
        {visibleLinks.length > 0 && (
          <button
            type="button"
            onClick={() => scrollToSection('report-links')}
            className="text-[#334155] hover:text-[#3B5BFD] font-medium inline-flex items-center gap-1 cursor-pointer transition-colors"
          >
            <span className="font-mono font-bold" style={{ color: pal.strongText }}>
              •
            </span>
            <span>Liên kết ({visibleLinks.length})</span>
          </button>
        )}
      </nav>

      {/* Main Scientific Analysis Sections */}
      <div className="space-y-5">
        {project.highlights.map((block, idx) => (
          <ScientificHighlightCard
            key={idx}
            section={block}
            sectionIndex={idx}
            accentHex={pal.hex}
            softBg={pal.softBg}
            stickerBg={pal.stickerBg}
            borderColor={pal.border}
            strongText={pal.strongText}
          />
        ))}
      </div>

      {/* Scientific Figure Gallery */}
      {project.evidenceImages.length > 0 && (
        <section
          id="report-gallery"
          className="scroll-mt-24 rounded-2xl border border-[#DCE4F7] bg-white overflow-hidden shadow-[0_6px_22px_rgba(24,28,50,0.04)]"
        >
          <div className="px-4 sm:px-6 py-4 bg-[#FAFCFF] border-b border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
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
                <div className="text-[10.5px] font-mono font-bold uppercase tracking-wide" style={{ color: pal.strongText }}>
                  Phụ lục hình ảnh
                </div>
                <h3 className="font-display text-lg font-bold text-[#181C32] leading-snug">
                  Minh họa báo cáo
                </h3>
              </div>
            </div>
            {realImageCount > 0 && (
              <span
                className="text-[11px] font-mono font-semibold px-2.5 py-1 rounded-lg border"
                style={{
                  backgroundColor: pal.softBg,
                  borderColor: pal.border,
                  color: pal.strongText,
                }}
              >
                {realImageCount} ảnh trích từ PDF gốc · Nhấn để phóng to
              </span>
            )}
          </div>

          <div className="p-4 sm:p-6">
            <div
              className={
                isSingleImage
                  ? 'max-w-[480px] mx-auto w-full'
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
                    className={`group rounded-2xl border border-[#CBD5E1] bg-white overflow-hidden shadow-2xs hover:shadow-md transition-shadow flex flex-col ${
                      isLastOdd ? 'xl:col-span-2 xl:max-w-[640px] xl:mx-auto xl:w-full' : ''
                    }`}
                  >
                    <div
                      className={`relative bg-[#F8FAFF] flex items-center justify-center ${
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
                              className="max-w-full max-h-full w-auto h-auto object-contain rounded-lg border border-[#E2E8F0] bg-white shadow-2xs transition-transform duration-200 group-hover:scale-[1.015]"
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
                    <figcaption className="p-3.5 text-[12.5px] leading-[1.6] text-[#475569] border-t border-[#E2E8F0] bg-white mt-auto">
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
          className="scroll-mt-24 rounded-2xl border border-[#DCE4F7] bg-white overflow-hidden shadow-[0_6px_22px_rgba(24,28,50,0.04)]"
        >
          <div className="px-4 sm:px-6 py-4 bg-[#FAFCFF] border-b border-[#E2E8F0] flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] text-[#4338CA] flex items-center justify-center shrink-0">
              <Link2 className="w-4.5 h-4.5" strokeWidth={2.2} />
            </div>
            <div>
              <div className="text-[10.5px] font-mono font-bold uppercase tracking-wide text-[#4338CA]">
                Tài liệu tham chiếu
              </div>
              <h3 className="font-display text-lg font-bold text-[#181C32] leading-snug">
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
                    className="group rounded-xl border border-[#DCE4F7] hover:border-[#3B5BFD] bg-[#FAFCFF] hover:bg-white p-3.5 flex items-center gap-3 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-xs"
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
                      <div className="flex items-center gap-2">
                        <span
                          className="dm-kind-chip font-mono text-[10px] font-bold px-1.5 py-0.5 rounded border leading-none"
                          style={{
                            backgroundColor: kindStyle.bg,
                            borderColor: kindStyle.border,
                            color: kindStyle.color,
                          }}
                        >
                          {link.kind}
                        </span>
                      </div>
                      <div className="text-[13px] font-semibold text-[#181C32] leading-snug truncate">
                        {link.label}
                      </div>
                      {link.note && (
                        <div className="text-[11.5px] text-[#64748B] truncate">
                          {link.note}
                        </div>
                      )}
                    </div>
                    <ExternalLink className="w-4 h-4 shrink-0 text-[#3B5BFD] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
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
        <p className="text-[13.5px] text-[#334155] leading-relaxed max-w-[62ch]">
          Để xem thêm chi tiết sản phẩm, thầy cô vui lòng xem ở mục{' '}
          <span className="font-semibold text-[#181C32]">Liên kết tài liệu</span> hoặc có
          thể tải bản gốc PDF. Em xin trân trọng cảm ơn thầy cô ạ.
        </p>
        {safeOriginalPdfUrl && (
          <a
            href={safeOriginalPdfUrl}
            download={pdfDownloadName}
            onClick={() => playBeep(soundEnabled, 'open')}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border-2 border-[#181C32] text-xs font-display font-bold text-[#181C32] shadow-[2px_2px_0_rgba(24,28,50,0.18)] hover:-translate-y-0.5 transition-transform whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" style={{ color: pal.hex }} />
            <span>Tải bản gốc</span>
          </a>
        )}
      </div>

      {/* Previous / Next Report Navigation Cards */}
      {(prevProject || nextProject) && (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2 border-t border-[#E2E8F0]">
          {prevProject ? (
            <button
              type="button"
              onClick={() => {
                playBeep(soundEnabled, 'select');
                onSelectProject(prevProject.id);
              }}
              className="group text-left rounded-2xl border border-[#DCE4F7] hover:border-[#3B5BFD] bg-[#F8FAFF] hover:bg-white p-3.5 flex items-center gap-3 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 text-[#64748B] group-hover:text-[#3B5BFD] group-hover:-translate-x-0.5 transition-transform shrink-0" />
              <div className="min-w-0">
                <div className="text-[10.5px] font-mono text-[#64748B] font-semibold">
                  Bài trước · 0{prevProject.index}
                </div>
                <div className="font-display text-[14px] font-bold text-[#181C32] truncate">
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
              className="group text-right rounded-2xl border border-[#DCE4F7] hover:border-[#3B5BFD] bg-[#F8FAFF] hover:bg-white p-3.5 flex items-center justify-end gap-3 transition-all cursor-pointer"
            >
              <div className="min-w-0">
                <div className="text-[10.5px] font-mono text-[#64748B] font-semibold">
                  Bài tiếp theo · 0{nextProject.index}
                </div>
                <div className="font-display text-[14px] font-bold text-[#181C32] truncate">
                  {nextProject.shortTitle}
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#64748B] group-hover:text-[#3B5BFD] group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>
          )}
        </div>
      )}
    </article>
  );
}
