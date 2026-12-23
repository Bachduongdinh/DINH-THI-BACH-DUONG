import { useEffect, useRef, useState } from 'react';

interface RibbonCursorProps {
  isOnIvory: boolean;
  disabled?: boolean;
}

/**
 * Refined desktop-only cursor circle with a silky trailing ribbon stroke and
 * contextual interaction labels driven by `data-cursor="..."`.
 * Automatically disables itself on touch devices and prefers-reduced-motion.
 */
export function RibbonCursor({ isOnIvory, disabled = false }: RibbonCursorProps) {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState('');
  const [pressed, setPressed] = useState(false);
  const dotRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const trailRef = useRef<SVGPathElement>(null);
  const pointsRef = useRef<{ x: number; y: number }[]>([]);
  const targetRef = useRef({ x: -100, y: -100 });
  const visibleRef = useRef(false);

  useEffect(() => {
    if (disabled) {
      setEnabled(false);
      return;
    }
    const fine = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduced) return;
    setEnabled(true);

    const pts = Array.from({ length: 12 }, () => ({ x: -100, y: -100 }));
    pointsRef.current = pts;

    const onMove = (e: MouseEvent) => {
      targetRef.current = { x: e.clientX, y: e.clientY };
      if (!visibleRef.current) {
        visibleRef.current = true;
        pts.forEach((p) => {
          p.x = e.clientX;
          p.y = e.clientY;
        });
      }
      const el = (e.target as HTMLElement | null)?.closest('[data-cursor]');
      setLabel(el?.getAttribute('data-cursor') ?? '');
    };

    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    const onLeave = () => {
      visibleRef.current = false;
      setLabel('');
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('mousedown', onDown);
    window.addEventListener('mouseup', onUp);
    document.addEventListener('mouseleave', onLeave);

    let raf = 0;
    const tick = () => {
      const head = pts[0];
      head.x += (targetRef.current.x - head.x) * 0.34;
      head.y += (targetRef.current.y - head.y) * 0.34;

      for (let i = 1; i < pts.length; i++) {
        pts[i].x += (pts[i - 1].x - pts[i].x) * 0.34;
        pts[i].y += (pts[i - 1].y - pts[i].y) * 0.34;
      }

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${head.x}px, ${head.y}px, 0) translate(-50%, -50%) scale(${pressed ? 0.78 : label ? 1.55 : 1})`;
        dotRef.current.style.opacity = visibleRef.current ? '1' : '0';
      }

      if (labelRef.current) {
        labelRef.current.style.transform = `translate3d(${head.x + 16}px, ${head.y - 16}px, 0)`;
        labelRef.current.style.opacity = visibleRef.current && label ? '1' : '0';
      }

      if (trailRef.current && visibleRef.current) {
        let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`;
        for (let i = 1; i < pts.length - 1; i++) {
          const mx = (pts[i].x + pts[i + 1].x) * 0.5;
          const my = (pts[i].y + pts[i + 1].y) * 0.5;
          d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`;
        }
        trailRef.current.setAttribute('d', d);
      }

      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mousedown', onDown);
      window.removeEventListener('mouseup', onUp);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, [disabled, label, pressed]);

  if (!enabled) return null;

  const stroke = isOnIvory ? '#800000' : '#D9AAA5';
  const dotBg = isOnIvory ? '#800000' : '#FFF5E8';

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-[70] overflow-hidden"
    >
      <svg className="h-full w-full" fill="none">
        <path
          ref={trailRef}
          stroke={stroke}
          strokeWidth="1.6"
          strokeOpacity="0.48"
          strokeLinecap="round"
        />
      </svg>

      <div
        ref={dotRef}
        className="fixed top-0 left-0 h-3 w-3 rounded-full transition-[background-color,border-color] duration-200"
        style={{
          backgroundColor: label ? 'transparent' : dotBg,
          border: label ? `1.5px solid ${dotBg}` : 'none',
          opacity: 0,
        }}
      />

      <div
        ref={labelRef}
        className="fixed top-0 left-0 rounded-full px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap transition-opacity duration-150 shadow-sm"
        style={{
          backgroundColor: isOnIvory ? '#800000' : '#FFF5E8',
          color: isOnIvory ? '#FFF5E8' : '#800000',
          opacity: 0,
        }}
      >
        {label}
      </div>
    </div>
  );
}
