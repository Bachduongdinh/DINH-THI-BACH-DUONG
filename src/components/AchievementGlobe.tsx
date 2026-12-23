import { PointerEvent, useEffect, useRef, useState } from 'react';
import { Language } from '../data/portfolioData';

interface AchievementGlobeProps {
  lang: Language;
  motionPaused?: boolean;
}

/**
 * Artistic rotating 3D dotted globe built from 200 ivory dots representing
 * international outreach. Dots converge from a scattered state into a sphere
 * with curved connection arcs. Pointer-draggable. Zero fake geo pins.
 */
export function AchievementGlobe({
  lang,
  motionPaused = false,
}: AchievementGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotRef = useRef({ y: 0, x: 0.24, dragging: false, lastX: 0, lastY: 0 });
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setInView(true);
      },
      { threshold: 0.25 }
    );
    io.observe(canvas);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const count = 200;
    const golden = Math.PI * (3 - Math.sqrt(5));
    const dots = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const radius = Math.sqrt(1 - y * y);
      const theta = golden * i;
      return {
        tx: Math.cos(theta) * radius,
        ty: y,
        tz: Math.sin(theta) * radius,
        sx: (Math.sin(i * 12.9898) * 1.9) % 1.8,
        sy: (Math.cos(i * 78.233) * 1.9) % 1.8,
        sz: (Math.sin(i * 39.425) * 1.9) % 1.8,
        size: 1.5 + (i % 3) * 0.45,
      };
    });

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const size = 280;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    let raf = 0;
    let morph = motionPaused ? 1 : 0;

    const render = () => {
      if (inView && morph < 1) {
        morph = Math.min(1, morph + 0.022);
      }
      const ease = 1 - Math.pow(1 - morph, 3);
      if (!rotRef.current.dragging && !motionPaused) {
        rotRef.current.y += 0.0045;
      }

      ctx.clearRect(0, 0, size, size);
      const cx = size / 2;
      const cy = size / 2;
      const R = 104;

      // Subtle globe halo ring
      ctx.beginPath();
      ctx.arc(cx, cy, R + 8, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(217, 170, 165, 0.22)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Subtle orbital arc
      ctx.beginPath();
      ctx.ellipse(cx, cy, R + 22, (R + 22) * 0.34, -0.35, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(245, 235, 221, 0.24)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const cosY = Math.cos(rotRef.current.y);
      const sinY = Math.sin(rotRef.current.y);
      const cosX = Math.cos(rotRef.current.x);
      const sinX = Math.sin(rotRef.current.x);

      const projected = dots.map((d) => {
        const px = d.sx + (d.tx - d.sx) * ease;
        const py = d.sy + (d.ty - d.sy) * ease;
        const pz = d.sz + (d.tz - d.sz) * ease;
        // Rotate Y then X
        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;
        return {
          x: cx + x1 * R,
          y: cy + y2 * R,
          z: z2,
          r: d.size,
        };
      });

      // Curved connection chords between a few front dots
      ctx.strokeStyle = 'rgba(217, 170, 165, 0.16)';
      ctx.lineWidth = 0.8;
      for (let i = 0; i < 16; i++) {
        const a = projected[(i * 11) % count];
        const b = projected[(i * 11 + 19) % count];
        if (a.z > -0.2 && b.z > -0.2) {
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.quadraticCurveTo(cx, cy - 12, b.x, b.y);
          ctx.stroke();
        }
      }

      projected
        .sort((a, b) => a.z - b.z)
        .forEach((p) => {
          const depth = (p.z + 1.2) / 2.2;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r * (0.65 + depth * 0.5), 0, Math.PI * 2);
          ctx.fillStyle =
            p.z > 0.35
              ? `rgba(255, 245, 232, ${0.42 + depth * 0.56})`
              : `rgba(217, 170, 165, ${0.18 + depth * 0.48})`;
          ctx.fill();
        });

      raf = requestAnimationFrame(render);
    };

    raf = requestAnimationFrame(render);
    return () => cancelAnimationFrame(raf);
  }, [inView, motionPaused]);

  const onDown = (e: PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    rotRef.current.dragging = true;
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
  };
  const onMove = (e: PointerEvent<HTMLCanvasElement>) => {
    if (!rotRef.current.dragging) return;
    const dx = e.clientX - rotRef.current.lastX;
    const dy = e.clientY - rotRef.current.lastY;
    rotRef.current.y += dx * 0.01;
    rotRef.current.x = Math.max(-1.0, Math.min(1.0, rotRef.current.x + dy * 0.008));
    rotRef.current.lastX = e.clientX;
    rotRef.current.lastY = e.clientY;
  };
  const onUp = () => {
    rotRef.current.dragging = false;
  };

  return (
    <div className="flex flex-col items-center">
      <canvas
        ref={canvasRef}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        data-cursor="Drag"
        role="img"
        aria-label={
          lang === 'en'
            ? 'Conceptual globe made of 200 ivory dots representing international candidate outreach'
            : 'Quả địa cầu nghệ thuật gồm 200 chấm ngà tượng trưng cho kết nối ứng viên quốc tế'
        }
        className="w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] cursor-grab active:cursor-grabbing touch-none"
      />
      <p className="text-[11px] text-[#D9AAA5] mt-1">
        {lang === 'en' ? 'Drag to rotate · 200 dots' : 'Kéo để xoay · 200 điểm sáng'}
      </p>
    </div>
  );
}
