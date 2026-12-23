import { useEffect, useRef, useState } from 'react';
import { RotateCcw, SkipForward } from 'lucide-react';
import { ACTION_POSES, DancerPose } from '../data/choreographyData';
import { Language } from '../data/portfolioData';
import { blendPoses, DanceChoreography, interpolatePose } from './DanceChoreography';

interface EncorePerformanceProps {
  lang: Language;
  active: boolean;
  onFinish: () => void;
  audioEnergy: number;
}

function preset(
  key: keyof typeof ACTION_POSES,
  base: DancerPose
): DancerPose {
  return {
    ...ACTION_POSES[key],
    t: base.t,
    chapter: 'ENCORE',
    label: base.label,
  };
}

/**
 * 7-second Encore performance combining Hip-hop grooves, body wave, spin,
 * leap, confident freeze, ivory celebration stars, and return bow.
 * Keeps the email accessible outside and never hijacks scroll.
 */
export function EncorePerformance({
  lang,
  active,
  onFinish,
  audioEnergy,
}: EncorePerformanceProps) {
  const [pose, setPose] = useState<DancerPose>(() => interpolatePose(1));
  const [ribbonPhase, setRibbonPhase] = useState(0);
  const [showMessage, setShowMessage] = useState(false);
  const [done, setDone] = useState(false);
  const startRef = useRef(0);

  useEffect(() => {
    if (!active) {
      setDone(false);
      setShowMessage(false);
      setPose(interpolatePose(1));
      return;
    }

    startRef.current = performance.now();
    let raf = 0;
    const duration = 7000;

    const tick = (now: number) => {
      const p = Math.min(1, (now - startRef.current) / duration);
      const base = interpolatePose(1);
      const beatBoost = 1 + audioEnergy * 0.14;
      setRibbonPhase(p * 3.2);

      let next: DancerPose;
      if (p < 0.14) {
        next = blendPoses(base, preset('grooveA', base), p / 0.14);
      } else if (p < 0.3) {
        next = blendPoses(
          preset('grooveA', base),
          preset('bodyWave', base),
          (p - 0.14) / 0.16
        );
      } else if (p < 0.45) {
        next = blendPoses(
          preset('bodyWave', base),
          preset('grooveB', base),
          (p - 0.3) / 0.15
        );
      } else if (p < 0.6) {
        const sp = (p - 0.45) / 0.15;
        next = preset('spin', base);
        next.spinScale = 0.36 + Math.abs(Math.cos(sp * Math.PI * 4)) * 0.64;
        next.skirtFlow = Math.sin(sp * Math.PI * 2) * 0.96;
      } else if (p < 0.74) {
        const jp = (p - 0.6) / 0.14;
        next = preset('jump', base);
        next.lift = Math.sin(jp * Math.PI) * 58 * beatBoost;
      } else if (p < 0.85) {
        next = preset('freeze', base);
        if (!showMessage) setShowMessage(true);
      } else if (p < 0.93) {
        const wp = (p - 0.85) / 0.08;
        next = preset('wave', base);
        next.handWave = Math.sin(wp * Math.PI * 4) * 34;
      } else {
        next = blendPoses(preset('wave', base), preset('bow', base), (p - 0.93) / 0.07);
      }

      setPose(next);

      if (p >= 1) {
        setDone(true);
        setShowMessage(true);
        return;
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, audioEnergy]);

  if (!active) {
    return (
      <div className="w-48 sm:w-56">
        <DanceChoreography
          progress={1.0}
          mode="ambient"
          color="#F5EBDD"
          ribbonColor="#D9AAA5"
          spotlight
          lang={lang}
        />
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="w-56 sm:w-64">
        <DanceChoreography
          progress={1.0}
          poseOverride={pose}
          ribbonPhase={ribbonPhase}
          mode="ambient"
          color="#F5EBDD"
          ribbonColor="#D9AAA5"
          spotlight
          celebrate={!done}
          lang={lang}
        />
      </div>

      {showMessage && (
        <p className="font-serif italic text-xl text-[#FFF5E8]">
          {lang === 'en'
            ? 'One more dance, just for you.'
            : 'Thêm một điệu nhảy nữa, dành riêng cho bạn.'}
        </p>
      )}

      <div className="flex items-center gap-3">
        {done ? (
          <button
            type="button"
            onClick={onFinish}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F5EBDD]/40 px-4 py-1.5 text-xs text-[#FFF5E8] hover:bg-[#FFF5E8] hover:text-[#800000] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{lang === 'en' ? 'Close curtains' : 'Khép màn'}</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onFinish}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#F5EBDD]/30 px-4 py-1.5 text-xs text-[#D9AAA5] hover:text-[#FFF5E8] transition-colors cursor-pointer"
          >
            <SkipForward className="h-3 w-3" />
            <span>{lang === 'en' ? 'Skip encore' : 'Bỏ qua'}</span>
          </button>
        )}
      </div>
    </div>
  );
}
