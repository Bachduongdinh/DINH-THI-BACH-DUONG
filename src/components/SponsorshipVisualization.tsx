import { MouseEvent, useState } from 'react';
import { Language } from '../data/portfolioData';

interface SponsorshipVisualizationProps {
  lang: Language;
}

/**
 * Concentric silk ribbons representing shared effort behind the HBDC team's
 * ~400M VND sponsorship result. Responds subtly to cursor position.
 */
export function SponsorshipVisualization({
  lang,
}: SponsorshipVisualizationProps) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setOffset({
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 18,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 14,
    });
  };

  return (
    <div
      onMouseMove={onMove}
      onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      className="relative w-full max-w-[300px] aspect-square mx-auto flex items-center justify-center"
      role="img"
      aria-label={
        lang === 'en'
          ? 'Concentric ribbons symbolizing collective sponsorship teamwork'
          : 'Các dải lụa đồng tâm tượng trưng cho sức mạnh tập thể huy động tài trợ'
      }
    >
      <svg viewBox="0 0 260 260" className="h-full w-full overflow-visible">
        {[1, 2, 3, 4, 5].map((ring) => {
          const r = 24 + ring * 20;
          const ox = offset.x * (ring * 0.22);
          const oy = offset.y * (ring * 0.22);
          return (
            <circle
              key={ring}
              cx={130 + ox}
              cy={130 + oy}
              r={r}
              fill="none"
              stroke={ring % 2 === 0 ? '#F5EBDD' : '#D9AAA5'}
              strokeOpacity={0.85 - ring * 0.12}
              strokeWidth={ring === 1 ? 2.4 : 1.5}
              strokeDasharray={ring === 3 ? '6 5' : undefined}
              style={{ transition: 'cx 260ms ease, cy 260ms ease' }}
            />
          );
        })}
        <text
          x="130"
          y="134"
          textAnchor="middle"
          fill="#FFF5E8"
          className="font-serif italic text-lg"
        >
          HBDC
        </text>
      </svg>
    </div>
  );
}
