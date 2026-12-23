import { useMemo, useState } from 'react';
import { RefreshCw } from 'lucide-react';
import { Language } from '../data/portfolioData';

type FormationType = 'circle' | 'v' | 'stage' | 'diagonal';

const FORMATIONS: { id: FormationType; label: { en: string; vi: string } }[] = [
  { id: 'v', label: { en: 'V Formation', vi: 'Đội hình chữ V' } },
  { id: 'circle', label: { en: 'Circle', vi: 'Vòng tròn' } },
  { id: 'stage', label: { en: 'Stage Lines', vi: 'Hàng sân khấu' } },
  { id: 'diagonal', label: { en: 'Diagonal Sweep', vi: 'Đường chéo' } },
];

function computePositions(type: FormationType): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = [];
  const cx = 160;
  const cy = 112;

  for (let i = 0; i < 50; i++) {
    if (type === 'circle') {
      const ring = i < 16 ? 0 : i < 34 ? 1 : 2;
      const idxInRing = ring === 0 ? i : ring === 1 ? i - 16 : i - 34;
      const totalInRing = ring === 0 ? 16 : ring === 1 ? 18 : 16;
      const r = ring === 0 ? 38 : ring === 1 ? 68 : 96;
      const ang = (idxInRing / totalInRing) * Math.PI * 2 - Math.PI / 2;
      pts.push({ x: cx + Math.cos(ang) * r * 1.25, y: cy + Math.sin(ang) * r * 0.78 });
    } else if (type === 'v') {
      const row = Math.floor(Math.sqrt(i * 1.4));
      const side = i % 2 === 0 ? 1 : -1;
      const step = Math.floor(i / 2) % 9;
      pts.push({
        x: cx + side * (16 + step * 14 + (row % 2) * 5),
        y: 34 + step * 15 + (i > 34 ? 22 : 0),
      });
    } else if (type === 'stage') {
      const col = i % 10;
      const row = Math.floor(i / 10);
      pts.push({
        x: 34 + col * 28 + (row % 2) * 6,
        y: 44 + row * 34,
      });
    } else {
      const lane = i % 5;
      const step = Math.floor(i / 5);
      pts.push({
        x: 34 + step * 24 + lane * 8,
        y: 186 - step * 12 - lane * 14 + (lane - 2) * 28 * 0.35,
      });
    }
  }
  return pts;
}

interface DanceFormationProps {
  lang: Language;
}

/**
 * 50 miniature human silhouettes arranged into switchable stage formations,
 * led by the featured maroon/ivory dancer at front center.
 */
export function DanceFormation({ lang }: DanceFormationProps) {
  const [formationIdx, setFormationIdx] = useState(0);
  const current = FORMATIONS[formationIdx];
  const positions = useMemo(() => computePositions(current.id), [current.id]);

  const cycle = () => setFormationIdx((prev) => (prev + 1) % FORMATIONS.length);

  return (
    <div className="flex flex-col items-center gap-4">
      <button
        type="button"
        onClick={cycle}
        data-cursor="Explore"
        className="relative w-full max-w-[340px] aspect-[16/11] bg-[#121010]/60 border border-[#F5EBDD]/18 cursor-pointer overflow-hidden"
        aria-label={`Change dance formation. Current: ${current.label[lang]}`}
      >
        <svg viewBox="0 0 320 220" className="h-full w-full">
          {/* Subtle stage lines */}
          <ellipse
            cx="160"
            cy="112"
            rx="132"
            ry="82"
            fill="none"
            stroke="#F5EBDD"
            strokeOpacity="0.1"
            strokeWidth="1"
          />

          {positions.map((p, i) => (
            <g
              key={i}
              style={{
                transform: `translate(${p.x.toFixed(1)}px, ${p.y.toFixed(1)}px)`,
                transition: `transform 720ms cubic-bezier(0.16, 1, 0.3, 1) ${Math.min(
                  260,
                  i * 5
                )}ms`,
              }}
            >
              <circle cx="0" cy="-7" r="2.7" fill="#D9AAA5" fillOpacity="0.88" />
              <path
                d="M -3.2 -3 L 3.2 -3 L 2.4 5 L -2.4 5 Z"
                fill="#F5EBDD"
                fillOpacity="0.72"
              />
            </g>
          ))}

          {/* Lead dancer highlight at front center */}
          <g style={{ transform: 'translate(160px, 28px)' }}>
            <circle cx="0" cy="-9" r="4.2" fill="#FFF5E8" />
            <path d="M -5 -4 L 5 -4 L 3.5 7 L -3.5 7 Z" fill="#FFF5E8" />
            <circle
              cx="0"
              cy="0"
              r="14"
              fill="none"
              stroke="#D9AAA5"
              strokeOpacity="0.5"
              strokeDasharray="2 3"
            />
          </g>
        </svg>
      </button>

      <div className="flex items-center gap-3">
        <span className="text-xs text-[#D9AAA5]">{current.label[lang]}</span>
        <button
          type="button"
          onClick={cycle}
          className="inline-flex items-center gap-1.5 rounded-full border border-[#F5EBDD]/35 px-3.5 py-1.5 text-xs font-medium text-[#FFF5E8] hover:bg-[#FFF5E8] hover:text-[#800000] transition-colors cursor-pointer"
        >
          <span>
            {lang === 'en' ? 'Change formation' : 'Đổi đội hình'}
          </span>
          <RefreshCw className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
