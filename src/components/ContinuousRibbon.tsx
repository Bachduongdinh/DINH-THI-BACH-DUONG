import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ContinuousRibbonProps {
  /** Stroke color adapts automatically to theme / surface */
  onProgress?: (progress: number) => void;
}

/**
 * Full-page continuous flowing silk ribbon drawn directly by scroll progress
 * using GSAP ScrollTrigger scrub so scrolling down draws it forward and
 * scrolling up retraces it smoothly.
 */
export function ContinuousRibbon({ onProgress }: ContinuousRibbonProps) {
  const pathRef = useRef<SVGPathElement>(null);
  const thinPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const mainPath = pathRef.current;
    const thinPath = thinPathRef.current;
    if (!mainPath || !thinPath) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    const mainLen = mainPath.getTotalLength();
    const thinLen = thinPath.getTotalLength();

    if (prefersReduced) {
      mainPath.style.strokeDasharray = `${mainLen}`;
      mainPath.style.strokeDashoffset = '0';
      thinPath.style.strokeDasharray = `${thinLen}`;
      thinPath.style.strokeDashoffset = '0';
      onProgress?.(0.5);
      return;
    }

    mainPath.style.strokeDasharray = `${mainLen}`;
    mainPath.style.strokeDashoffset = `${mainLen}`;
    thinPath.style.strokeDasharray = `${thinLen}`;
    thinPath.style.strokeDashoffset = `${thinLen}`;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.45,
        onUpdate: (self) => {
          const p = self.progress;
          mainPath.style.strokeDashoffset = `${mainLen * (1 - p)}`;
          thinPath.style.strokeDashoffset = `${thinLen * (1 - p)}`;
          onProgress?.(p);
        },
      });
    });

    return () => ctx.revert();
  }, [onProgress]);

  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-y-0 left-0 right-0 z-10 overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="h-full w-full opacity-35"
      >
        <path
          ref={pathRef}
          d="M1190 40 C1080 180 1320 260 1120 390 C920 520 1340 600 1140 730 C1020 808 1240 855 1170 895"
          fill="none"
          stroke="#D9AAA5"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <path
          ref={thinPathRef}
          d="M1198 40 C1090 185 1330 265 1128 395 C930 525 1346 604 1148 735 C1028 812 1248 858 1178 895"
          fill="none"
          stroke="#F5EBDD"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
}
