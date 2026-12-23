import { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Language } from '../data/portfolioData';

interface TicketItem {
  id: string;
  stub: string;
  title: { en: string; vi: string };
  role: { en: string; vi: string };
  detail: { en: string; vi: string };
}

const TICKETS: TicketItem[] = [
  {
    id: 'event-1',
    stub: 'ACT I · 2023–2024',
    title: { en: 'Major Event No. 01', vi: 'Sự kiện lớn số 01' },
    role: { en: 'CDT President · End-to-End', vi: 'Chủ tịch CDT · Trọn vòng đời' },
    detail: {
      en: 'Directed concept, planning, cross-functional coordination (performance, communications, design, finance, operations), and evaluation.',
      vi: 'Điều phối ý tưởng, lập kế hoạch, phối hợp 5 mảng chuyên môn và đánh giá sau sự kiện.',
    },
  },
  {
    id: 'event-2',
    stub: 'ACT II · 2023–2024',
    title: { en: 'Major Event No. 02', vi: 'Sự kiện lớn số 02' },
    role: { en: 'CDT President · End-to-End', vi: 'Chủ tịch CDT · Trọn vòng đời' },
    detail: {
      en: 'Managed resource allocation, rehearsal timelines, and team delivery alongside 50+ student members.',
      vi: 'Quản lý phân bổ nguồn lực, lịch tập luyện và thực thi sân khấu cùng hơn 50 thành viên.',
    },
  },
];

interface InteractiveTicketsProps {
  lang: Language;
}

/**
 * Two perforated vintage ivory theatre tickets with click-to-flip details.
 * Strictly uses verified CDT presidency scope (no fabricated event names).
 */
export function InteractiveTickets({ lang }: InteractiveTicketsProps) {
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggle = (id: string) =>
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
      {TICKETS.map((t, idx) => {
        const isFlipped = Boolean(flippedIds[t.id]);
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => toggle(t.id)}
            data-cursor="Flip"
            aria-label={`${t.title[lang]} — ${isFlipped ? 'show front' : 'show details'}`}
            className="text-left cursor-pointer group"
            style={{ perspective: '900px' }}
          >
            <div
              className="relative min-h-[168px] w-full transition-transform duration-500"
              style={{
                transformStyle: 'preserve-3d',
                transform: `rotateY(${isFlipped ? 180 : 0}deg) rotate(${
                  idx === 0 ? -1.5 : 1.5
                }deg)`,
              }}
            >
              {/* Front */}
              <div
                style={{ backfaceVisibility: 'hidden' }}
                className="absolute inset-0 bg-[#FFF5E8] ivory-texture text-[#800000] p-5 border-2 border-dashed border-[#800000]/35 flex flex-col justify-between shadow-lg"
              >
                <div className="flex items-center justify-between text-[10px] font-semibold tracking-wider text-[#5A3737]">
                  <span>{t.stub}</span>
                  <span>ADMIT ONE</span>
                </div>
                <div>
                  <p className="font-serif italic text-2xl leading-tight">
                    {t.title[lang]}
                  </p>
                  <p className="text-xs text-[#3C2B2B] mt-1">{t.role[lang]}</p>
                </div>
                <div className="flex items-center justify-between text-[10px] text-[#800000] pt-2 border-t border-[#800000]/20">
                  <span>CDT — CSP Dance Team</span>
                  <RefreshCw className="h-3 w-3" />
                </div>
              </div>

              {/* Back */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="absolute inset-0 bg-[#800000] text-[#FFF5E8] p-5 border-2 border-dashed border-[#F5EBDD]/40 flex flex-col justify-between shadow-lg"
              >
                <p className="text-[10px] uppercase tracking-wider text-[#D9AAA5]">
                  {t.stub}
                </p>
                <p className="text-xs leading-[1.65] text-[#F5EBDD]">
                  {t.detail[lang]}
                </p>
                <span className="text-[10px] text-[#D9AAA5] flex items-center gap-1.5">
                  <RefreshCw className="h-3 w-3" />
                  <span>{lang === 'en' ? 'Click to return' : 'Nhấn để lật lại'}</span>
                </span>
              </div>
            </div>
          </button>
        );
      })}
    </div>
  );
}
