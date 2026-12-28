import type { EvidenceImage, ProjectReport } from '../types/portfolio';

export const CARTRIDGE_PALETTE: Record<
  ProjectReport['cartridgeColor'],
  {
    hex: string;
    strongText: string;
    shell: string;
    shellBorder: string;
    stickerBg: string;
    softBg: string;
    border: string;
    labelText: string;
  }
> = {
  lime: {
    hex: '#65A30D',
    strongText: '#3F6212',
    shell: 'linear-gradient(160deg, #D9F99D 0%, #A3E635 100%)',
    shellBorder: '#4D7C0F',
    stickerBg: '#F7FEE7',
    softBg: '#ECFCCB',
    border: '#A3E635',
    labelText: '#1A2E05',
  },
  cyan: {
    hex: '#0284C7',
    strongText: '#075985',
    shell: 'linear-gradient(160deg, #BAE6FD 0%, #38BDF8 100%)',
    shellBorder: '#0369A1',
    stickerBg: '#F0F9FF',
    softBg: '#E0F2FE',
    border: '#38BDF8',
    labelText: '#082F49',
  },
  coral: {
    hex: '#DB2777',
    strongText: '#9D174D',
    shell: 'linear-gradient(160deg, #FBCFE8 0%, #F472B6 100%)',
    shellBorder: '#BE185D',
    stickerBg: '#FDF2F8',
    softBg: '#FCE7F3',
    border: '#F472B6',
    labelText: '#500724',
  },
  amber: {
    hex: '#D97706',
    strongText: '#92400E',
    shell: 'linear-gradient(160deg, #FEF08A 0%, #FACC15 100%)',
    shellBorder: '#B45309',
    stickerBg: '#FEFCE8',
    softBg: '#FEF9C3',
    border: '#FACC15',
    labelText: '#451A03',
  },
  violet: {
    hex: '#7C3AED',
    strongText: '#5B21B6',
    shell: 'linear-gradient(160deg, #DDD6FE 0%, #A78BFA 100%)',
    shellBorder: '#6D28D9',
    stickerBg: '#F5F3FF',
    softBg: '#EDE9FE',
    border: '#A78BFA',
    labelText: '#2E1065',
  },
  emerald: {
    hex: '#059669',
    strongText: '#065F46',
    shell: 'linear-gradient(160deg, #A7F3D0 0%, #34D399 100%)',
    shellBorder: '#047857',
    stickerBg: '#ECFDF5',
    softBg: '#D1FAE5',
    border: '#34D399',
    labelText: '#022C22',
  },
  indigo: {
    hex: '#4F46E5',
    strongText: '#312E81',
    shell: 'linear-gradient(160deg, #C7D2FE 0%, #818CF8 100%)',
    shellBorder: '#3730A3',
    stickerBg: '#EEF2FF',
    softBg: '#E0E7FF',
    border: '#818CF8',
    labelText: '#1E1B4B',
  },
};

export const SHELL_THEMES = [
  {
    id: 'sky',
    name: 'Xanh trời',
    swatch: '#5EC8FF',
    bg: 'linear-gradient(155deg, #BAE6FD 0%, #7DD3FC 58%, #38BDF8 100%)',
    border: '#0284C7',
    btnA: '#F43F5E',
    btnB: '#FACC15',
  },
  {
    id: 'mint',
    name: 'Xanh bạc hà',
    swatch: '#6EE7B7',
    bg: 'linear-gradient(155deg, #D1FAE5 0%, #86EFAC 58%, #4ADE80 100%)',
    border: '#059669',
    btnA: '#EC4899',
    btnB: '#38BDF8',
  },
  {
    id: 'peach',
    name: 'Hồng đào',
    swatch: '#F9A8D4',
    bg: 'linear-gradient(155deg, #FCE7F3 0%, #F9A8D4 58%, #F472B6 100%)',
    border: '#DB2777',
    btnA: '#3B5BFD',
    btnB: '#FACC15',
  },
  {
    id: 'butter',
    name: 'Vàng bơ',
    swatch: '#FDE047',
    bg: 'linear-gradient(155deg, #FEF9C3 0%, #FDE047 58%, #FACC15 100%)',
    border: '#CA8A04',
    btnA: '#EC4899',
    btnB: '#38BDF8',
  },
] as const;

export function CartridgePixelIcon({
  index,
  color,
  size = 56,
}: {
  index: number;
  color: string;
  size?: number;
}) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      {index === 1 && (
        <>
          <rect x="2" y="3" width="5" height="2" fill={color} />
          <rect x="2" y="5" width="12" height="8" fill={color} />
          <rect x="3" y="6" width="10" height="6" fill="#FFFFFF" />
          <rect x="4" y="7" width="3" height="2" fill={color} />
          <rect x="4" y="10" width="8" height="1" fill={color} />
        </>
      )}
      {index === 2 && (
        <>
          <rect x="4" y="2" width="6" height="1" fill={color} />
          <rect x="3" y="3" width="1" height="1" fill={color} />
          <rect x="10" y="3" width="1" height="1" fill={color} />
          <rect x="2" y="4" width="1" height="4" fill={color} />
          <rect x="11" y="4" width="1" height="4" fill={color} />
          <rect x="3" y="8" width="1" height="1" fill={color} />
          <rect x="10" y="8" width="1" height="1" fill={color} />
          <rect x="4" y="9" width="6" height="1" fill={color} />
          <rect x="10" y="10" width="2" height="2" fill={color} />
          <rect x="12" y="12" width="2" height="2" fill={color} />
          <rect x="5" y="5" width="4" height="2" fill={color} opacity="0.45" />
        </>
      )}
      {index === 3 && (
        <>
          <rect x="2" y="3" width="12" height="8" fill={color} />
          <rect x="3" y="4" width="10" height="6" fill="#FFFFFF" />
          <rect x="4" y="11" width="2" height="2" fill={color} />
          <rect x="4" y="5" width="2" height="1" fill={color} />
          <rect x="6" y="6" width="2" height="1" fill={color} />
          <rect x="4" y="7" width="2" height="1" fill={color} />
          <rect x="9" y="7" width="3" height="1" fill={color} />
        </>
      )}
      {index === 4 && (
        <>
          <rect x="2" y="2" width="4" height="4" fill={color} />
          <rect x="10" y="2" width="4" height="4" fill={color} />
          <rect x="6" y="10" width="4" height="4" fill={color} />
          <rect x="6" y="4" width="4" height="1" fill={color} opacity="0.7" />
          <rect x="4" y="6" width="1" height="3" fill={color} opacity="0.7" />
          <rect x="11" y="6" width="1" height="3" fill={color} opacity="0.7" />
          <rect x="5" y="9" width="1" height="2" fill={color} opacity="0.7" />
          <rect x="10" y="9" width="1" height="2" fill={color} opacity="0.7" />
        </>
      )}
      {index === 5 && (
        <>
          <rect x="2" y="3" width="12" height="10" fill={color} />
          <rect x="3" y="4" width="10" height="8" fill="#FFFFFF" />
          <rect x="5" y="6" width="2" height="2" fill={color} />
          <rect x="9" y="6" width="2" height="2" fill={color} />
          <rect x="5" y="9" width="6" height="2" fill={color} />
          <rect x="7" y="1" width="2" height="2" fill={color} />
        </>
      )}
      {index === 6 && (
        <>
          <rect x="3" y="2" width="10" height="2" fill={color} />
          <rect x="2" y="4" width="12" height="5" fill={color} />
          <rect x="3" y="9" width="10" height="2" fill={color} />
          <rect x="5" y="11" width="6" height="2" fill={color} />
          <rect x="7" y="13" width="2" height="1" fill={color} />
          <rect x="7" y="5" width="2" height="4" fill="#FFFFFF" />
          <rect x="5" y="6" width="6" height="2" fill="#FFFFFF" />
        </>
      )}
      {index === 7 && (
        <>
          <rect x="2" y="3" width="6" height="10" fill={color} />
          <rect x="8" y="3" width="6" height="10" fill={color} opacity="0.85" />
          <rect x="3" y="4" width="4" height="8" fill="#FFFFFF" />
          <rect x="9" y="4" width="4" height="8" fill="#FFFFFF" />
          <rect x="4" y="6" width="2" height="1" fill={color} />
          <rect x="4" y="8" width="2" height="1" fill={color} />
          <rect x="10" y="6" width="2" height="1" fill={color} />
          <rect x="10" y="8" width="2" height="1" fill={color} />
          <rect x="7" y="2" width="2" height="12" fill={color} />
        </>
      )}
    </svg>
  );
}

export function SampleEvidenceGraphic({
  sampleType,
  color,
}: {
  sampleType: EvidenceImage['sampleType'];
  color: string;
}) {
  return (
    <div className="w-full h-full bg-[#F8FAFF] p-5 flex flex-col justify-between font-mono text-[11.5px] text-[#334155] select-none overflow-hidden">
      {sampleType === 'folder-tree' && (
        <div className="space-y-1.5 leading-relaxed">
          <div className="text-[11px] font-bold" style={{ color }}>
            Cấu trúc thư mục 4 tầng
          </div>
          <div className="text-[#0F172A] font-bold">VNU_2026_HocTap/</div>
          <div className="pl-3">├─ 00_QuyUoc_Chung/</div>
          <div className="pl-3">├─ 01_HK1_2026-2027/</div>
          <div className="pl-7 font-semibold" style={{ color }}>
            ├─ 01_BaiGiang/
          </div>
          <div className="pl-7 text-[#0F172A]">├─ 02_BaiTap_Nop/</div>
          <div className="pl-7">└─ 03_DuLieu_MinhChung/</div>
          <div className="pl-3">└─ 99_LuuTru_Archive/</div>
        </div>
      )}
      {sampleType === 'search-results' && (
        <div className="space-y-2.5">
          <div
            className="border-2 px-2.5 py-1.5 text-[10.5px] truncate bg-white text-[#0F172A]"
            style={{ borderColor: color }}
          >
            intitle:&quot;generative AI&quot; filetype:pdf site:edu -course
          </div>
          <div className="space-y-2">
            <div className="bg-white p-2.5 border border-[#CBD5E1]">
              <div style={{ color }} className="truncate font-bold">
                UNESCO Guidance for GenAI in Education
              </div>
              <div className="text-[10.5px] text-[#64748B]">unesco.org · PDF · CRAAP 24/25</div>
            </div>
            <div className="bg-white p-2.5 border border-[#CBD5E1]">
              <div className="text-[#0F172A] truncate font-bold">
                AI Index Report 2025 — Education Chapter
              </div>
              <div className="text-[10.5px] text-[#64748B]">hai.stanford.edu · PDF · CRAAP 24/25</div>
            </div>
          </div>
        </div>
      )}
      {sampleType === 'prompt-diff' && (
        <div className="grid grid-cols-2 gap-3 h-full">
          <div className="bg-[#FFF1F2] border-2 border-[#FB7185] p-2.5 flex flex-col gap-1.5">
            <div className="text-[#BE123C] text-[10.5px] font-bold">Prompt v1</div>
            <div className="text-[10.5px] text-[#881337] leading-snug">
              &quot;Giải thích an toàn thông tin và giúp tôi ôn tập.&quot;
            </div>
            <div className="mt-auto text-[10px] text-[#BE123C]">Kết quả chung chung</div>
          </div>
          <div
            className="bg-[#ECFDF5] border-2 p-2.5 flex flex-col gap-1.5"
            style={{ borderColor: color }}
          >
            <div style={{ color }} className="text-[10.5px] font-bold">
              Prompt v2 (RCTF)
            </div>
            <div className="text-[10.5px] text-[#064E3B] leading-snug">
              Vai trò + Bối cảnh 45p + Bảng so sánh + Không bịa số liệu
            </div>
            <div className="mt-auto text-[10px] font-semibold" style={{ color }}>
              Đúng trọng tâm
            </div>
          </div>
        </div>
      )}
      {sampleType === 'kanban-board' && (
        <div className="grid grid-cols-3 gap-2.5 h-full">
          {['Cần làm', 'Đang làm', 'Xong'].map((col, idx) => (
            <div key={col} className="bg-white border border-[#CBD5E1] p-2 space-y-2">
              <div
                className="text-[10px] font-bold pb-1 border-b border-[#E2E8F0]"
                style={{ color: idx === 2 ? color : '#475569' }}
              >
                {col}
              </div>
              <div className="h-5 bg-[#F1F5F9] border border-[#CBD5E1]" />
              {idx > 0 && <div className="h-5 bg-[#F1F5F9] border border-[#CBD5E1]" />}
              {idx === 2 && (
                <div
                  className="h-5 border-2"
                  style={{ backgroundColor: `${color}22`, borderColor: color }}
                />
              )}
            </div>
          ))}
        </div>
      )}
      {sampleType === 'ai-media' && (
        <div className="flex flex-col justify-between h-full">
          <div className="grid grid-cols-3 gap-2.5 flex-1">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="border-2 border-[#CBD5E1] bg-white flex flex-col items-center justify-center p-2.5"
              >
                <div
                  className="w-8 h-8 mb-2.5"
                  style={{ backgroundColor: n === 2 ? color : `${color}66` }}
                />
                <div className="w-full h-1.5 bg-[#CBD5E1] mb-1.5" />
                <div className="w-3/4 h-1.5 bg-[#E2E8F0]" />
              </div>
            ))}
          </div>
          <div className="text-[10.5px] pt-2 text-[#64748B]">
            Storyboard / Bộ ấn phẩm 3 khung đồng bộ
          </div>
        </div>
      )}
      {sampleType === 'ethics-policy' && (
        <div className="space-y-2">
          {[
            '01. Minh bạch nguồn hỗ trợ AI',
            '02. Kiểm chứng chéo >= 2 nguồn',
            '03. Bảo vệ dữ liệu riêng tư',
            '04. Tự tư duy trước khi hỏi',
          ].map((line) => (
            <div
              key={line}
              className="flex items-center justify-between px-2.5 py-1.5 border border-[#CBD5E1] bg-white"
            >
              <span className="truncate text-[10.5px] text-[#0F172A]">{line}</span>
              <span style={{ color }} className="text-[10.5px] font-bold ml-2">
                OK
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
