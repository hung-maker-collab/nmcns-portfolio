import type { PortfolioData } from '../types/portfolio';
import { formatBytes } from '../utils/storage';
import { CARTRIDGE_PALETTE, CartridgePixelIcon } from './CartridgeArt';
import { AI_DISCLOSURE, SHIFT_ITEMS } from './ReflectionOverview';
import { RADAR_AXES, THINKING_BARS, TOOLS_USED } from './SkillsOverview';

const CATEGORY_LABEL: Record<(typeof TOOLS_USED)[number]['category'], string> = {
  system: 'Hệ thống',
  research: 'Học thuật',
  ai: 'AI & thiết kế',
  collab: 'Hợp tác nhóm',
};

export function PrintDocument({
  data,
  projectId,
  mode = 'print',
}: {
  data: PortfolioData;
  projectId?: string | null;
  mode?: 'print' | 'capture';
}) {
  const { profile, projects, reflection } = data;
  const activeProject = projectId ? projects.find((p) => p.id === projectId) : null;
  const projectsToPrint = activeProject ? [activeProject] : projects;

  const wrapperClass =
    mode === 'capture'
      ? 'block w-[794px] text-[#181C32] bg-white font-sans px-6 py-4'
      : 'hidden print-only text-[#181C32] bg-white font-sans';

  return (
    <div className={wrapperClass}>
      {/* PART I: COVER, ABOUT & TABLE OF CONTENTS (full portfolio only) */}
      {!activeProject && (
        <>
          <section data-pdf-section="cover" className="space-y-5">
            {/* Official Header with VNU & ULIS Logos */}
            <div data-pdf-block className="rounded-2xl border-2 border-[#C7D2FE] bg-[#F5F8FF] p-5">
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#DCE4F7]">
                <div className="space-y-0.5">
                  <div className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#4F46E5]">
                    Digital Portfolio · {profile.semester}
                  </div>
                  <div className="text-[11px] font-semibold text-[#334155]">
                    {profile.courseName}
                  </div>
                  <div className="text-[10px] tracking-wide text-[#475569] uppercase pt-0.5">
                    ĐẠI HỌC QUỐC GIA HÀ NỘI
                    <div className="font-bold text-[#233B77]">TRƯỜNG ĐẠI HỌC NGOẠI NGỮ</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 shrink-0 bg-white border border-[#DCE4F7] rounded-xl px-3 py-2">
                  <img
                    src="/assets/logos/vnu-transparent.png"
                    alt="Logo VNU"
                    loading="eager"
                    className="h-7 w-auto object-contain"
                  />
                  <span className="h-6 w-px bg-[#CBD5E1]" />
                  <img
                    src="/assets/logos/ulis-original.png"
                    alt="Logo ULIS"
                    loading="eager"
                    className="h-8 w-8 rounded-md object-cover"
                  />
                </div>
              </div>

              <div className="pt-4 flex items-center gap-5">
                <div className="w-[104px] shrink-0 rounded-xl bg-white border border-[#C7D2FE] p-1.5">
                  <div className="w-full aspect-[3/4] rounded-lg overflow-hidden">
                    <img
                      src="/assets/portrait-student.jpg"
                      alt={`Ảnh chân dung ${profile.fullName}`}
                      loading="eager"
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                </div>
                <div className="space-y-1.5 min-w-0">
                  <div className="text-[11px] font-mono text-[#4F46E5] font-semibold">
                    Hồ sơ học tập cá nhân
                  </div>
                  <h1 className="font-display text-3xl font-bold text-[#181C32] leading-tight">
                    {profile.fullName}
                  </h1>
                  <div className="text-xs text-[#334155] font-mono tabular-nums space-y-0.5">
                    <div>
                      <strong>MSSV:</strong> {profile.studentId} · <strong>Lớp:</strong>{' '}
                      {profile.className}
                    </div>
                    <div>
                      <strong>Ngành:</strong> {profile.major}
                    </div>
                    <div>
                      <strong>Email:</strong> {profile.email}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* I. Lời mở đầu */}
            <div data-pdf-block className="space-y-3">
              <h2 className="font-display text-lg font-bold text-[#312E81] border-b border-[#C7D2FE] pb-1">
                I. Lời mở đầu &amp; giới thiệu bản thân
              </h2>
              <p className="text-[12.5px] leading-[1.68] text-[#1E293B]">{profile.bio}</p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-xl border border-[#C7D2FE] bg-[#EEF2FF] p-3 space-y-1 print-avoid-break">
                  <div className="font-display text-xs font-bold text-[#312E81] uppercase">
                    Định hướng chuyên môn
                  </div>
                  <p className="text-[11.5px] text-[#334155] leading-relaxed">
                    {profile.careerDirection}
                  </p>
                </div>
                <div className="rounded-xl border border-[#FBCFE8] bg-[#FDF2F8] p-3 space-y-1 print-avoid-break">
                  <div className="font-display text-xs font-bold text-[#831843] uppercase">
                    Lĩnh vực quan tâm
                  </div>
                  <ul className="text-[11.5px] text-[#334155] list-disc pl-4 space-y-0.5">
                    {profile.interests.map((it) => (
                      <li key={it}>{it}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-[#BFDBFE] bg-[#F0F9FF] p-3 space-y-1.5 print-avoid-break">
                  <h3 className="font-display text-xs font-bold text-[#1E3A8A] uppercase">
                    Mục tiêu học tập
                  </h3>
                  <ol className="list-decimal pl-4 space-y-1 text-[11.5px] text-[#1E293B] leading-snug">
                    {profile.learningGoals.map((g, i) => (
                      <li key={i}>{g}</li>
                    ))}
                  </ol>
                </div>
                <div className="rounded-xl border border-[#FBCFE8] bg-[#FDF2F8] p-3 space-y-1.5 print-avoid-break">
                  <h3 className="font-display text-xs font-bold text-[#831843] uppercase">
                    Mục tiêu của portfolio
                  </h3>
                  <ol className="list-decimal pl-4 space-y-1 text-[11.5px] text-[#1E293B] leading-snug">
                    {profile.portfolioGoals.map((g, i) => (
                      <li key={i}>{g}</li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>

            {/* Table of Contents */}
            <div data-pdf-block className="rounded-xl border border-[#DCE4F7] bg-[#FAFCFF] p-4 space-y-2 print-avoid-break">
              <h3 className="font-display text-sm font-bold text-[#181C32] uppercase">
                Mục lục toàn bộ Portfolio
              </h3>
              <div className="text-[11.5px] text-[#334155] space-y-1">
                <div>
                  <strong className="text-[#3B5BFD]">I.</strong> Lời mở đầu &amp; giới thiệu bản
                  thân
                </div>
                <div>
                  <strong className="text-[#DB2777]">II.</strong> Kỹ năng &amp; công cụ số đã sử
                  dụng ({TOOLS_USED.length} công cụ)
                </div>
                <div>
                  <strong className="text-[#7C3AED]">III.</strong> Trọn bộ {projects.length} báo
                  cáo &amp; học liệu thực hành:
                  <ol className="list-decimal pl-6 mt-1 space-y-0.5 text-[11px]">
                    {projects.map((p) => (
                      <li key={p.id}>
                        <strong>{p.code}</strong> — {p.fullTitle}{' '}
                        <span className="text-[#64748B]">({p.completedDate})</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div>
                  <strong className="text-[#059669]">IV.</strong> Tổng kết học kỳ — Em đã học
                  được gì?
                </div>
              </div>
            </div>
          </section>

          {/* PART II: SKILLS & TOOLS */}
          <section data-pdf-section="skills" className="print-page-break space-y-4">
            <div data-pdf-block className="border-b-2 border-[#DB2777] pb-2">
              <div className="text-[10px] font-mono font-bold uppercase text-[#DB2777]">
                II. Tổng quan năng lực · VNU1001 QHF 1 (Nhóm 17)
              </div>
              <h2 className="font-display text-2xl font-bold text-[#181C32] mt-0.5">
                Kỹ năng &amp; công cụ phát triển qua các bài tập
              </h2>
            </div>

            {/* 4 Key Stats */}
            <div data-pdf-block className="grid grid-cols-4 gap-2.5 text-center">
              {[
                { value: projects.length, label: 'Báo cáo & học liệu', bg: '#EEF2FF', border: '#A5B4FC', color: '#3730A3' },
                { value: TOOLS_USED.length, label: 'Công cụ số & AI', bg: '#FDF2F8', border: '#F9A8D4', color: '#9D174D' },
                { value: 11, label: 'Nguồn học thuật', bg: '#F0F9FF', border: '#7DD3FC', color: '#075985' },
                { value: 9, label: 'Prompt thử nghiệm', bg: '#ECFDF5', border: '#6EE7B7', color: '#065F46' },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border p-2.5"
                  style={{ backgroundColor: s.bg, borderColor: s.border }}
                >
                  <div className="font-display text-xl font-bold tabular-nums" style={{ color: s.color }}>
                    {s.value}
                  </div>
                  <div className="text-[10.5px] font-semibold text-[#334155]">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Digital Competency 6 Axes + Thinking Bars */}
            <div data-pdf-block className="grid grid-cols-2 gap-4">
              <div className="rounded-xl border border-[#DCE4F7] bg-[#FAFCFF] p-3.5 space-y-2.5 print-avoid-break">
                <h3 className="font-display text-sm font-bold text-[#312E81]">
                  Năng lực số (6 trục kỹ năng)
                </h3>
                <div className="space-y-2">
                  {RADAR_AXES.map((axis) => (
                    <div key={axis.label.join(' ')} className="space-y-0.5">
                      <div className="flex justify-between text-[11px] font-semibold text-[#1E293B]">
                        <span>{axis.label.join(' ')}</span>
                        <span className="font-mono text-[#4F46E5] tabular-nums">
                          {Math.round(axis.score * 100)}%
                        </span>
                      </div>
                      <div className="h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[#4F46E5]"
                          style={{ width: `${Math.round(axis.score * 100)}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-xl border border-[#DCE4F7] bg-[#FAFCFF] p-3.5 space-y-2.5 print-avoid-break">
                <h3 className="font-display text-sm font-bold text-[#9D174D]">
                  Năng lực học thuật và tư duy
                </h3>
                <div className="space-y-2.5">
                  {THINKING_BARS.map((bar) => (
                    <div key={bar.label} className="space-y-0.5">
                      <div className="flex justify-between text-[11px] font-bold text-[#181C32]">
                        <span>{bar.label}</span>
                        <span className="font-mono tabular-nums" style={{ color: bar.textColor }}>
                          {bar.percent}%
                        </span>
                      </div>
                      <div className="text-[10px] text-[#64748B] leading-tight">{bar.desc}</div>
                      <div className="h-2 rounded-full bg-[#E2E8F0] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{ width: `${bar.percent}%`, background: bar.gradient }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* All 15 Tools Grid */}
            <div data-pdf-block className="space-y-2 print-avoid-break">
              <h3 className="font-display text-sm font-bold text-[#181C32]">
                Hệ sinh thái {TOOLS_USED.length} công cụ đã sử dụng
              </h3>
              <div className="grid grid-cols-3 gap-2">
                {TOOLS_USED.map((tool) => (
                  <div
                    key={tool.name}
                    className="rounded-lg border px-2.5 py-2 flex flex-col gap-0.5"
                    style={{ backgroundColor: tool.tileBg, borderColor: tool.border }}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className="text-[11px] font-bold text-[#181C32]">{tool.name}</span>
                      <span className="text-[8.5px] font-mono text-[#475569]">
                        {CATEGORY_LABEL[tool.category]}
                      </span>
                    </div>
                    <span className="text-[10px] text-[#475569]">{tool.role}</span>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      )}

      {/* PART III: ALL 7 PROJECT REPORTS (verbatim content) */}
      {projectsToPrint.map((project) => {
        const pal = CARTRIDGE_PALETTE[project.cartridgeColor];
        return (
          <section
            key={project.id}
            data-pdf-section={`project-${project.id}`}
            className={`${activeProject ? '' : 'print-page-break '}space-y-3.5`}
          >
            {/* Report Header */}
            <div
              data-pdf-block
              className="rounded-2xl border-2 p-4 flex items-center justify-between gap-4 print-avoid-break"
              style={{ backgroundColor: pal.stickerBg, borderColor: pal.border }}
            >
              <div className="space-y-1 min-w-0">
                <div
                  className="text-[10px] font-mono font-bold uppercase tracking-wide"
                  style={{ color: pal.strongText }}
                >
                  {activeProject
                    ? `${profile.fullName} · ${profile.studentId} · ${project.code} · ${project.chapterTitle}`
                    : `III. Báo cáo 0${project.index}/${projects.length} · ${project.code} · ${project.chapterTitle} · ${project.completedDate}`}
                </div>
                <h2 className="font-display text-xl font-bold text-[#181C32] leading-snug">
                  {project.fullTitle}
                </h2>
                <p className="text-[11.5px] text-[#475569]">{project.subtitle}</p>
              </div>
              <div
                className="w-12 h-12 rounded-xl border bg-white flex items-center justify-center shrink-0"
                style={{ borderColor: pal.border }}
              >
                <CartridgePixelIcon index={project.index} color={pal.hex} size={30} />
              </div>
            </div>

            {/* Objective & Process */}
            <div data-pdf-block className="grid grid-cols-2 gap-3 print-avoid-break">
              <div className="rounded-xl border border-[#DCE4F7] bg-white p-3 space-y-1">
                <h3
                  className="font-display text-xs font-bold uppercase"
                  style={{ color: pal.strongText }}
                >
                  Mục tiêu bài tập
                </h3>
                <p className="text-[11.5px] leading-relaxed text-[#1E293B]">
                  {project.objective}
                </p>
              </div>
              <div className="rounded-xl border border-[#DCE4F7] bg-white p-3 space-y-1">
                <h3 className="font-display text-xs font-bold uppercase text-[#181C32]">
                  Tóm tắt quá trình thực hiện
                </h3>
                <p className="text-[11.5px] leading-relaxed text-[#1E293B]">
                  {project.processSummary}
                </p>
              </div>
            </div>

            {/* Key Takeaway */}
            <div
              data-pdf-block
              className="rounded-xl border border-l-4 p-3 print-avoid-break"
              style={{
                backgroundColor: pal.softBg,
                borderColor: pal.border,
                borderLeftColor: pal.hex,
              }}
            >
              <div
                className="text-[9.5px] font-mono font-bold uppercase mb-0.5"
                style={{ color: pal.strongText }}
              >
                Điểm cốt lõi rút ra
              </div>
              <p className="text-[12px] text-[#181C32] font-semibold leading-snug">
                {project.keyTakeaway}
              </p>
            </div>

            {/* All Highlight Sections (100% verbatim including notes, captions, policyLink) */}
            {project.highlights.map((block, idx) => (
              <div
                key={idx}
                data-pdf-block
                className="rounded-xl border border-[#DCE4F7] bg-white overflow-hidden print-avoid-break"
              >
                <div
                  className="px-3 py-2 border-b border-[#E2E8F0]"
                  style={{ backgroundColor: pal.stickerBg }}
                >
                  <div
                    className="text-[9.5px] font-mono font-bold uppercase"
                    style={{ color: pal.strongText }}
                  >
                    Mục 0{idx + 1}
                  </div>
                  <h3 className="font-display text-[13px] font-bold text-[#181C32]">
                    {block.title}
                  </h3>
                  {'caption' in block && block.caption && (
                    <p className="text-[10.5px] text-[#525D7A] mt-0.5">{block.caption}</p>
                  )}
                </div>

                <div className="p-3 space-y-2">
                  {block.type === 'tree' && (
                    <>
                      <pre className="font-mono text-[9.5px] leading-snug bg-[#F8FAFC] border border-[#CBD5E1] rounded-lg p-2.5 whitespace-pre-wrap">
                        {block.treeText}
                      </pre>
                      {block.notes.length > 0 && (
                        <ol className="list-decimal pl-4 space-y-1 text-[10.5px] text-[#334155]">
                          {block.notes.map((n, ni) => (
                            <li key={ni}>{n}</li>
                          ))}
                        </ol>
                      )}
                    </>
                  )}

                  {block.type === 'table' && (
                    <table className="w-full text-[10.5px] border-collapse border border-[#CBD5E1]">
                      <thead>
                        <tr style={{ backgroundColor: pal.softBg }}>
                          {block.headers.map((h, hIdx) => (
                            <th
                              key={`${h}-${hIdx}`}
                              className="border border-[#CBD5E1] p-1.5 text-left font-bold"
                              style={{ color: pal.strongText }}
                            >
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {block.rows.map((r, ri) => (
                          <tr key={ri} className="even:bg-[#F8FAFF]">
                            {r.map((c, ci) => (
                              <td
                                key={ci}
                                className={`border border-[#CBD5E1] p-1.5 align-top leading-snug ${
                                  ci === 0 ? 'font-semibold text-[#181C32]' : 'text-[#334155]'
                                }`}
                              >
                                {c}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  )}

                  {block.type === 'prompt-compare' && (
                    <div className="space-y-2 text-[10.5px]">
                      <div className="rounded-lg border border-[#FDA4AF] bg-[#FFF1F2] p-2.5 space-y-1">
                        <strong className="text-[#9F1239]">{block.beforeLabel}:</strong>
                        <pre className="whitespace-pre-wrap font-mono text-[9.5px] bg-white border border-[#FECDD3] rounded p-1.5">
                          {block.beforePrompt}
                        </pre>
                        <div className="text-[#4C0519]">{block.beforeOutput}</div>
                      </div>
                      <div
                        className="rounded-lg border p-2.5 space-y-1"
                        style={{ backgroundColor: pal.stickerBg, borderColor: pal.border }}
                      >
                        <strong style={{ color: pal.strongText }}>{block.afterLabel}:</strong>
                        <pre className="whitespace-pre-wrap font-mono text-[9.5px] bg-white border border-[#CBD5E1] rounded p-1.5">
                          {block.afterPrompt}
                        </pre>
                        <div className="text-[#1E293B]">{block.afterOutput}</div>
                      </div>
                      <div className="rounded-lg bg-[#EEF2FF] border border-[#C7D2FE] p-2 text-[#1E293B]">
                        <strong className="text-[#3730A3]">Phân tích cơ chế AI:</strong>{' '}
                        {block.insight}
                      </div>
                    </div>
                  )}

                  {block.type === 'steps' && (
                    <ol className="space-y-1.5 text-[10.5px]">
                      {block.items.map((it) => (
                        <li
                          key={it.step}
                          className="rounded-lg border border-[#E2E8F0] bg-[#FAFCFF] p-2"
                        >
                          <div className="font-bold text-[#181C32]">
                            <span className="font-mono mr-1.5" style={{ color: pal.strongText }}>
                              [{it.step}]
                            </span>
                            {it.title}{' '}
                            {it.tool && (
                              <span className="font-mono font-normal text-[#64748B]">
                                — {it.tool}
                              </span>
                            )}
                          </div>
                          <div className="text-[#334155] mt-0.5 leading-snug">{it.detail}</div>
                        </li>
                      ))}
                    </ol>
                  )}

                  {block.type === 'principles' && (
                    <div className="space-y-1.5 text-[10.5px]">
                      {block.items.map((it) => (
                        <div
                          key={it.number}
                          className="rounded-lg border border-[#E2E8F0] bg-[#FAFCFF] p-2 space-y-1"
                        >
                          <div className="font-bold text-[#181C32]">
                            Nguyên tắc {it.number}: {it.title}
                            {it.policyLink && (
                              <span className="font-mono font-normal text-[#64748B] ml-1.5">
                                ({it.policyLink})
                              </span>
                            )}
                          </div>
                          <div className="text-[#334155] leading-snug">{it.rule}</div>
                          <div className="text-[#065F46] bg-[#ECFDF5] border border-[#A7F3D0] rounded px-2 py-1">
                            <strong>Giải pháp:</strong> {it.solution}
                          </div>
                        </div>
                      ))}
                    </div>
                  )}

                  {block.type === 'text-list' && (
                    <div className="grid grid-cols-2 gap-2 text-[10.5px]">
                      {block.items.map((it, ii) => (
                        <div
                          key={`${it.heading}-${ii}`}
                          className={`rounded-lg border border-[#E2E8F0] bg-[#FAFCFF] p-2 space-y-0.5 ${
                            ii === block.items.length - 1 && block.items.length % 2 === 1
                              ? 'col-span-2'
                              : ''
                          }`}
                        >
                          <div className="font-bold" style={{ color: pal.strongText }}>
                            {it.heading}
                          </div>
                          <div className="text-[#334155] leading-snug">{it.body}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {block.type === 'score-chart' && (
                    <div className="space-y-2 text-[10px]">
                      <div className="flex items-center gap-3 font-semibold text-[#475569]">
                        {block.seriesLabels.map((lbl, sIdx) => (
                          <span key={lbl} className="inline-flex items-center gap-1">
                            <span
                              className="inline-block w-2.5 h-2.5 rounded-xs"
                              style={{
                                backgroundColor:
                                  sIdx === 0 ? '#F43F5E' : sIdx === 1 ? '#F59E0B' : pal.hex,
                              }}
                            />
                            {lbl}
                          </span>
                        ))}
                      </div>
                      {block.items.map((it) => (
                        <div key={it.label} className="rounded-lg border border-[#E2E8F0] bg-[#FAFCFF] p-2 space-y-1">
                          <div className="font-bold text-[#181C32]">{it.label}</div>
                          <div className="space-y-1">
                            {it.scores.map((sc, sIdx) => (
                              <div key={sIdx} className="flex items-center gap-2">
                                <span className="w-16 text-[#475569]">{block.seriesLabels[sIdx]}</span>
                                <div className="flex-1 h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                                  <div
                                    className="h-full rounded-full"
                                    style={{
                                      width: `${Math.min(100, (sc / block.maxScore) * 100)}%`,
                                      backgroundColor:
                                        sIdx === 0 ? '#F43F5E' : sIdx === 1 ? '#F59E0B' : pal.hex,
                                    }}
                                  />
                                </div>
                                <span className="w-7 text-right font-mono font-bold tabular-nums">
                                  {sc.toFixed(1)}
                                </span>
                              </div>
                            ))}
                          </div>
                          <div className="text-[#475569] leading-snug">{it.note}</div>
                        </div>
                      ))}
                      {block.summaryNote && (
                        <div className="rounded-lg bg-[#EEF2FF] border border-[#C7D2FE] p-2 text-[#312E81]">
                          {block.summaryNote}
                        </div>
                      )}
                    </div>
                  )}

                  {block.type === 'prompt-matrix' && (
                    <div className="space-y-2.5 text-[10px]">
                      {block.groups.map((grp) => (
                        <div key={grp.id} className="space-y-1.5">
                          <div className="font-bold text-[#181C32] border-b border-[#E2E8F0] pb-0.5">
                            {grp.tabLabel}
                            {grp.contextTitle ? ` — ${grp.contextTitle}` : ''}
                          </div>
                          {grp.prompts.map((p) => (
                            <div
                              key={`${grp.id}-${p.level}`}
                              className="rounded-lg border border-[#DCE4F7] bg-[#FAFCFF] p-2 space-y-1"
                            >
                              <div className="font-bold" style={{ color: pal.strongText }}>
                                {p.level}
                                {p.score ? ` · ${p.score}` : ''}
                              </div>
                              <pre className="whitespace-pre-wrap font-mono text-[9px] bg-white border border-[#E2E8F0] rounded p-1.5 leading-snug">
                                {p.promptText}
                              </pre>
                              {p.outputExcerpt && (
                                <div className="text-[#334155] leading-snug">{p.outputExcerpt}</div>
                              )}
                              {p.techniqueNote && (
                                <div className="text-[#525D7A] italic leading-snug">
                                  Kỹ thuật: {p.techniqueNote}
                                </div>
                              )}
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  )}

                  {block.type === 'source-cards' && (
                    <div className="grid grid-cols-2 gap-1.5 text-[9.5px]">
                      {block.items.map((src) => (
                        <div
                          key={`${src.number}-${src.title}`}
                          className="rounded-lg border border-[#E2E8F0] bg-[#FAFCFF] p-2 space-y-0.5"
                        >
                          <div className="font-mono font-bold" style={{ color: pal.strongText }}>
                            [{src.number}] · {src.year} · {src.sourceType}
                            {src.credibility ? ` · ${src.credibility}` : ''}
                          </div>
                          <div className="font-bold text-[#181C32] leading-snug">{src.title}</div>
                          <div className="text-[#475569] leading-snug">
                            {src.authors}
                            {src.venue ? ` · ${src.venue}` : ''}
                          </div>
                          {src.url && (
                            <div className="font-mono text-[#3B5BFD] break-all">{src.url}</div>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  {block.type === 'reading-artifact' && (
                    <div className="space-y-2 text-[10px]">
                      {block.sourcePrompt && (
                        <div className="rounded-lg border border-[#DCE4F7] bg-[#F8FAFF] p-2">
                          <div className="font-bold text-[#181C32] mb-0.5">Prompt TCSOL gốc:</div>
                          <pre className="whitespace-pre-wrap font-mono text-[8.5px] leading-snug">
                            {block.sourcePrompt}
                          </pre>
                        </div>
                      )}
                      <div
                        className="rounded-lg border p-2.5 space-y-1"
                        style={{ backgroundColor: pal.stickerBg, borderColor: pal.border }}
                      >
                        <div className="font-bold text-[12px]" style={{ color: pal.strongText }}>
                          《{block.passageTitle}》
                        </div>
                        {block.passageParagraphs.map((para, pi) => (
                          <p key={pi} className="text-[11px] leading-[1.85] text-[#181C32] indent-6">
                            {para}
                          </p>
                        ))}
                      </div>
                      {block.vocabExercise && (
                        <div className="rounded-lg border border-[#E2E8F0] bg-[#FAFCFF] p-2 space-y-1">
                          <div className="font-bold text-[#181C32]">
                            Từ vựng ({block.vocabExercise.wordBank.join(' / ')}):
                          </div>
                          {block.vocabExercise.items.map((it, vi) => (
                            <div key={vi} className="text-[#334155]">
                              {vi + 1}. {it.sentence} <strong>({it.answer})</strong>
                            </div>
                          ))}
                        </div>
                      )}
                      {block.grammarExercise && (
                        <div className="rounded-lg border border-[#E2E8F0] bg-[#FAFCFF] p-2 space-y-1">
                          <div className="font-bold text-[#181C32]">Sửa lỗi bổ ngữ trạng thái “得”:</div>
                          {block.grammarExercise.items.map((it, gi) => (
                            <div key={gi} className="text-[#334155]">
                              {gi + 1}. {it.sentence} → <strong>{it.correction}</strong>{' '}
                              <span className="text-[#525D7A]">({it.reason})</span>
                            </div>
                          ))}
                        </div>
                      )}
                      {block.speakingTask && (
                        <div className="rounded-lg border border-[#E2E8F0] bg-white p-2 space-y-0.5">
                          <div className="font-bold text-[#181C32]">{block.speakingTask.title}</div>
                          <div className="text-[#334155]">{block.speakingTask.context}</div>
                          {block.speakingTask.frames.map((f) => (
                            <div key={f.role} className="text-[#181C32]">
                              <strong>{f.role}:</strong> {f.frame}
                            </div>
                          ))}
                        </div>
                      )}
                      {block.writingTask && (
                        <div className="rounded-lg border border-[#E2E8F0] bg-white p-2 space-y-0.5">
                          <div className="font-bold text-[#181C32]">{block.writingTask.title}</div>
                          <div className="text-[#334155]">{block.writingTask.prompt}</div>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            ))}

            {/* All Evidence Images */}
            {project.evidenceImages.some((i) => i.dataUrl) && (
              <div data-pdf-block className="space-y-2 pt-1">
                <h3 className="font-display text-xs font-bold uppercase text-[#181C32]">
                  Phụ lục hình ảnh minh họa
                </h3>
                <div className="grid grid-cols-2 gap-2.5">
                  {project.evidenceImages
                    .filter((i) => i.dataUrl)
                    .map((img, imgIdx) => (
                      <figure
                        key={img.id}
                        className="rounded-xl border border-[#CBD5E1] p-1.5 bg-white print-avoid-break"
                      >
                        <img
                          src={img.dataUrl}
                          alt={img.alt}
                          loading="eager"
                          className="w-full max-h-56 object-contain bg-[#F8FAFF] rounded-lg"
                        />
                        <figcaption className="text-[9.5px] text-[#475569] mt-1 leading-snug px-1">
                          <strong style={{ color: pal.strongText }}>Hình {imgIdx + 1}.</strong>{' '}
                          {img.caption}
                        </figcaption>
                      </figure>
                    ))}
                </div>
              </div>
            )}

            {/* Attached Files & Links */}
            {(project.reportFiles.length > 0 ||
              project.externalLinks.some((l) => l.url.trim().length > 0)) && (
              <div data-pdf-block className="rounded-xl border border-[#DCE4F7] bg-[#F8FAFF] p-3 text-[10.5px] space-y-1 print-avoid-break">
                <div className="font-display font-bold text-[#181C32] uppercase text-[10.5px]">
                  Liên kết &amp; tài liệu đính kèm
                </div>
                {project.reportFiles.map((f) => (
                  <div key={f.id}>
                    • File: {f.name} ({formatBytes(f.size)})
                  </div>
                ))}
                {project.externalLinks
                  .filter((l) => l.url.trim().length > 0)
                  .map((l) => (
                    <div key={l.id} className="break-all">
                      • <strong>[{l.kind}]</strong> {l.label}:{' '}
                      <span className="font-mono text-[#3B5BFD]">{l.url}</span>
                      {l.note ? ` (${l.note})` : ''}
                    </div>
                  ))}
              </div>
            )}

            <p data-pdf-block className="text-[10.5px] text-[#475569] italic pt-1">
              Để xem thêm chi tiết sản phẩm, thầy cô vui lòng xem ở mục Liên kết tài liệu hoặc tải
              bản gốc PDF. Em xin trân trọng cảm ơn thầy cô ạ.
            </p>
          </section>
        );
      })}

      {/* PART IV: REFLECTION (full portfolio only) */}
      {!activeProject && (
        <section data-pdf-section="reflection" className="print-page-break space-y-4">
          <div data-pdf-block className="rounded-2xl border-2 border-[#A7F3D0] bg-[#ECFDF5] p-4">
            <div className="text-[10px] font-mono font-bold uppercase text-[#059669]">
              IV. Tổng kết học kỳ · {profile.semester}
            </div>
            <h2 className="font-display text-2xl font-bold text-[#181C32] mt-0.5">
              Em đã học được gì?
            </h2>
            <p className="text-[12.5px] font-semibold text-[#065F46] mt-1">
              {reflection.heroTitle}
            </p>
            <p className="text-[11.5px] leading-relaxed text-[#334155] mt-1">
              {reflection.experience}
            </p>
          </div>

          <div data-pdf-block className="space-y-2 print-avoid-break">
            <h3 className="font-display text-sm font-bold text-[#181C32] uppercase">
              1. {reflection.skillsLearned.length} bài học cốt lõi qua từng báo cáo
            </h3>
            <table className="w-full text-[10.5px] border-collapse border border-[#CBD5E1]">
              <thead>
                <tr className="bg-[#EEF2FF]">
                  <th className="border border-[#CBD5E1] p-1.5 text-left text-[#312E81]">
                    Bài / Chương
                  </th>
                  <th className="border border-[#CBD5E1] p-1.5 text-left text-[#312E81]">
                    Kỹ năng cốt lõi
                  </th>
                  <th className="border border-[#CBD5E1] p-1.5 text-left text-[#312E81]">
                    Ứng dụng &amp; rút ra
                  </th>
                </tr>
              </thead>
              <tbody>
                {reflection.skillsLearned.map((s, i) => (
                  <tr key={i} className="even:bg-[#F8FAFF]">
                    <td className="border border-[#CBD5E1] p-1.5 whitespace-nowrap font-mono font-semibold align-top">
                      {s.chapter}
                    </td>
                    <td className="border border-[#CBD5E1] p-1.5 font-bold text-[#181C32] align-top">
                      {s.skill}
                    </td>
                    <td className="border border-[#CBD5E1] p-1.5 text-[#334155] align-top">
                      <div>{s.application}</div>
                      {projects[i] && (
                        <div className="text-[#475569] italic mt-0.5">
                          Rút ra: {projects[i].keyTakeaway}
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Before / After Shift */}
          <div data-pdf-block className="space-y-2 print-avoid-break">
            <h3 className="font-display text-sm font-bold text-[#181C32] uppercase">
              2. Sự chuyển biến trước và sau học phần
            </h3>
            <div className="grid grid-cols-2 gap-3 text-[11px]">
              <div className="rounded-xl border border-[#FDA4AF] bg-[#FFF1F2] p-3 space-y-1.5">
                <div className="font-mono font-bold uppercase text-[#BE123C] text-[10px]">
                  Trước học phần
                </div>
                <ol className="list-decimal pl-4 space-y-1 text-[#475569]">
                  {SHIFT_ITEMS.map((item, i) => (
                    <li key={i}>{item.before}</li>
                  ))}
                </ol>
              </div>
              <div className="rounded-xl border border-[#6EE7B7] bg-[#ECFDF5] p-3 space-y-1.5">
                <div className="font-mono font-bold uppercase text-[#047857] text-[10px]">
                  Sau học phần {profile.className}
                </div>
                <ol className="list-decimal pl-4 space-y-1 text-[#064E3B] font-medium">
                  {SHIFT_ITEMS.map((item, i) => (
                    <li key={i}>{item.after}</li>
                  ))}
                </ol>
              </div>
            </div>
            <p className="text-[11px] text-[#334155] bg-[#F8FAFF] border border-[#DCE4F7] rounded-lg p-2.5 leading-relaxed">
              {reflection.growthAnalysis}
            </p>
          </div>

          <div data-pdf-block className="grid grid-cols-2 gap-3 print-avoid-break">
            <div className="rounded-xl border border-[#6EE7B7] bg-[#ECFDF5] p-3 space-y-1">
              <h3 className="font-display text-xs font-bold uppercase text-[#065F46]">
                3. Điểm em tâm đắc nhất
              </h3>
              <p className="text-[11.5px] leading-relaxed text-[#064E3B]">
                {reflection.proudestMoment}
              </p>
            </div>
            <div className="rounded-xl border border-[#7DD3FC] bg-[#F0F9FF] p-3 space-y-1">
              <h3 className="font-display text-xs font-bold uppercase text-[#075985]">
                4. Thách thức &amp; bài học lớn
              </h3>
              <p className="text-[11.5px] leading-relaxed text-[#0C4A6E]">
                {reflection.challenges}
              </p>
            </div>
          </div>

          <div data-pdf-block className="space-y-2 print-avoid-break">
            <h3 className="font-display text-sm font-bold text-[#181C32] uppercase">
              5. Kế hoạch áp dụng trong thời gian tới
            </h3>
            <div className="grid grid-cols-3 gap-2.5 text-[11px]">
              {reflection.futurePlan.map((step, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-[#C7D2FE] bg-[#F5F3FF] p-2.5 space-y-1"
                >
                  <div className="font-mono text-[10px] font-bold text-[#5B21B6]">
                    Bước 0{i + 1}
                  </div>
                  <p className="text-[#1E293B] leading-snug">{step}</p>
                </div>
              ))}
            </div>
          </div>

          <div data-pdf-block className="rounded-xl border-2 border-[#C7D2FE] bg-[#EEF2FF] p-3.5 space-y-1.5 print-avoid-break">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="text-[9.5px] font-mono font-bold uppercase text-[#4F46E5]">
                  Cam kết liêm chính sử dụng AI
                </div>
                <h3 className="font-display text-sm font-bold text-[#181C32]">
                  {AI_DISCLOSURE.title}
                </h3>
              </div>
              <div className="rounded-lg bg-white border border-[#C7D2FE] px-2.5 py-1 text-center shrink-0">
                <div className="font-display text-base font-bold text-[#4338CA] leading-none tabular-nums">
                  &gt;80%
                </div>
                <div className="text-[8.5px] font-semibold text-[#475569]">Đóng góp cá nhân</div>
              </div>
            </div>
            <p className="text-[11px] leading-relaxed text-[#1E293B]">
              {AI_DISCLOSURE.body}
            </p>
          </div>

          <div data-pdf-block className="rounded-xl border-2 border-[#A7F3D0] bg-[#ECFDF5] p-4 text-center space-y-1 print-avoid-break">
            <p className="text-[12px] font-bold text-[#065F46]">
              Em xin chân thành cảm ơn thầy cô đã dành thời gian xem Portfolio của em.
            </p>
            <p className="text-[11px] text-[#047857]">
              Kính chúc thầy cô luôn mạnh khỏe và công tác tốt ạ!
            </p>
          </div>
        </section>
      )}
    </div>
  );
}
