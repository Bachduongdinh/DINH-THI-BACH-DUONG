import { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ACTION_POSES, DancerPose } from '../data/choreographyData';
import { Language } from '../data/portfolioData';
import { blendPoses, DanceChoreography, interpolatePose } from './DanceChoreography';

type DancerState =
  | 'scroll'
  | 'idle'
  | 'click'
  | 'pirouette'
  | 'freestyle';

type ClickMove = 'spin' | 'bodyWave' | 'jump' | 'grooveA' | 'bow' | 'wave';

interface DanceInteractionControllerProps {
  scrollProgress: number;
  onIvoryBand: boolean;
  lang: Language;
  isMusicPlaying: boolean;
  audioEnergy: number; // 0..1 from AnalyserNode
  motionPaused: boolean;
  visible: boolean;
}

const CLICK_MOVES: ClickMove[] = [
  'spin',
  'bodyWave',
  'jump',
  'grooveA',
  'bow',
  'wave',
];

function makePose(
  preset: keyof typeof ACTION_POSES,
  base: DancerPose
): DancerPose {
  return {
    ...ACTION_POSES[preset],
    t: base.t,
    chapter: base.chapter,
    label: base.label,
  };
}

/**
 * Interactive state machine around the articulated dancer companion:
 * - scroll choreography (scrubbed forward/backward)
 * - subtle idle breathing & balance sway
 * - cursor-following head & arm reach
 * - single-click random dance reaction
 * - circular cursor gesture near dancer -> full pirouette
 * - live music groove when audio plays
 * - secret triple-click (or keyboard 'F') -> 4s Hip-hop freestyle dance break!
 */
export function DanceInteractionController({
  scrollProgress,
  onIvoryBand,
  lang,
  isMusicPlaying,
  audioEnergy,
  motionPaused,
  visible,
}: DanceInteractionControllerProps) {
  const containerRef = useRef<HTMLButtonElement>(null);
  const [state, setState] = useState<DancerState>('scroll');
  const [activePose, setActivePose] = useState<DancerPose | undefined>(undefined);
  const [ribbonPhase, setRibbonPhase] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [flipX, setFlipX] = useState(false);

  const clickTimesRef = useRef<number[]>([]);
  const actionStartRef = useRef(0);
  const actionDurationRef = useRef(0);
  const currentClickMoveRef = useRef<ClickMove>('wave');
  const lastCooldownRef = useRef(0);
  const cursorOffsetRef = useRef({ dx: 0, dy: 0, active: false });
  const circleAngleAccRef = useRef(0);
  const lastCircleAngleRef = useRef<number | null>(null);
  const lastCircleTriggerRef = useRef(0);

  const triggerToast = useCallback((msg: string, ms = 3600) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, ms);
  }, []);

  const triggerFreestyle = useCallback(() => {
    const now = performance.now();
    if (now - lastCooldownRef.current < 1800) return;
    lastCooldownRef.current = now;
    actionStartRef.current = now;
    actionDurationRef.current = 4600;
    setState('freestyle');
    triggerToast(
      lang === 'en'
        ? 'Oh, you found my little dance break!'
        : 'Ồ, bạn tìm thấy màn nhảy bí mật rồi!',
      4600
    );
  }, [lang, triggerToast]);

  const handleInteract = useCallback(() => {
    const now = performance.now();
    // Track rapid taps within 1.5s for secret triple-click dance break
    clickTimesRef.current = [
      ...clickTimesRef.current.filter((t) => now - t < 1500),
      now,
    ];
    if (clickTimesRef.current.length >= 3) {
      clickTimesRef.current = [];
      triggerFreestyle();
      return;
    }

    if (state === 'freestyle' || state === 'pirouette') return;

    const pick =
      CLICK_MOVES[Math.floor(Math.random() * CLICK_MOVES.length)];
    currentClickMoveRef.current = pick;
    actionStartRef.current = now;
    actionDurationRef.current = 1250;
    setState('click');
  }, [state, triggerFreestyle]);

  // Pointer proximity tracking + circular cursor gesture detection
  useEffect(() => {
    if (motionPaused) return;
    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    if (isCoarse) return;

    const onMove = (e: MouseEvent) => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width * 0.5;
      const cy = rect.top + rect.height * 0.45;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.hypot(dx, dy);

      if (dist < 260) {
        cursorOffsetRef.current = {
          dx: Math.max(-1, Math.min(1, dx / 220)),
          dy: Math.max(-1, Math.min(1, dy / 220)),
          active: true,
        };
        setFlipX(dx < -55 && state === 'scroll');

        // Accumulate angle around dancer center to detect intentional circle gesture
        const ang = Math.atan2(dy, dx);
        if (lastCircleAngleRef.current !== null && dist > 26 && dist < 210) {
          let delta = ang - lastCircleAngleRef.current;
          while (delta > Math.PI) delta -= Math.PI * 2;
          while (delta < -Math.PI) delta += Math.PI * 2;
          if (Math.abs(delta) < 0.7) {
            circleAngleAccRef.current += delta;
          }
          const now = performance.now();
          if (
            Math.abs(circleAngleAccRef.current) > Math.PI * 1.85 &&
            now - lastCircleTriggerRef.current > 2400 &&
            state !== 'freestyle'
          ) {
            circleAngleAccRef.current = 0;
            lastCircleTriggerRef.current = now;
            actionStartRef.current = now;
            actionDurationRef.current = 1500;
            setState('pirouette');
          }
        }
        lastCircleAngleRef.current = ang;
      } else {
        cursorOffsetRef.current.active = false;
        lastCircleAngleRef.current = null;
        circleAngleAccRef.current *= 0.85;
        setFlipX(false);
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [motionPaused, state]);

  // Main animation loop blending scroll, idle, cursor look, music groove, click, pirouette, freestyle
  useEffect(() => {
    if (!visible) return;
    if (motionPaused) {
      setActivePose(interpolatePose(scrollProgress));
      setRibbonPhase(scrollProgress);
      return;
    }

    let raf = 0;
    const loop = (now: number) => {
      if (document.hidden) {
        raf = requestAnimationFrame(loop);
        return;
      }

      const sec = now / 1000;
      const base = interpolatePose(scrollProgress);
      setRibbonPhase(scrollProgress + sec * 0.08);

      if (state === 'freestyle') {
        const elapsed = now - actionStartRef.current;
        const p = Math.min(1, elapsed / actionDurationRef.current);
        let pose: DancerPose;
        if (p < 0.16) {
          pose = blendPoses(base, makePose('grooveA', base), p / 0.16);
        } else if (p < 0.34) {
          pose = blendPoses(
            makePose('grooveA', base),
            makePose('bodyWave', base),
            (p - 0.16) / 0.18
          );
        } else if (p < 0.5) {
          pose = blendPoses(
            makePose('bodyWave', base),
            makePose('grooveB', base),
            (p - 0.34) / 0.16
          );
        } else if (p < 0.66) {
          const sp = (p - 0.5) / 0.16;
          pose = makePose('spin', base);
          pose.spinScale = 0.4 + Math.abs(Math.cos(sp * Math.PI * 2)) * 0.6;
        } else if (p < 0.8) {
          pose = makePose('freeze', base);
        } else if (p < 0.92) {
          const wp = (p - 0.8) / 0.12;
          pose = makePose('wave', base);
          pose.handWave = Math.sin(wp * Math.PI * 4) * 32;
        } else {
          pose = blendPoses(makePose('wave', base), base, (p - 0.92) / 0.08);
        }
        setActivePose(pose);

        if (p >= 1) {
          setState('scroll');
        }
      } else if (state === 'pirouette') {
        const elapsed = now - actionStartRef.current;
        const p = Math.min(1, elapsed / actionDurationRef.current);
        const target = makePose('spin', base);
        target.spinScale = 0.36 + Math.abs(Math.cos(p * Math.PI * 4)) * 0.64;
        target.skirtFlow = Math.sin(p * Math.PI * 2) * 0.95;
        const blendInOut = p < 0.15 ? p / 0.15 : p > 0.82 ? (1 - p) / 0.18 : 1;
        setActivePose(blendPoses(base, target, blendInOut));
        if (p >= 1) setState('scroll');
      } else if (state === 'click') {
        const elapsed = now - actionStartRef.current;
        const p = Math.min(1, elapsed / actionDurationRef.current);
        const target = makePose(currentClickMoveRef.current, base);
        if (currentClickMoveRef.current === 'wave') {
          target.handWave = Math.sin(p * Math.PI * 6) * 30;
        } else if (currentClickMoveRef.current === 'spin') {
          target.spinScale = 0.38 + Math.abs(Math.cos(p * Math.PI * 2)) * 0.62;
        } else if (currentClickMoveRef.current === 'jump') {
          target.lift = Math.sin(p * Math.PI) * 52;
        }
        const env = p < 0.25 ? p / 0.25 : p > 0.7 ? (1 - p) / 0.3 : 1;
        setActivePose(blendPoses(base, target, env));
        if (p >= 1) setState('scroll');
      } else {
        // Gentle idle breathing + cursor following + live music groove!
        const breathe = Math.sin(sec * 2.1) * 2.2;
        const sway = Math.sin(sec * 1.15) * 1.8;
        const grooveBoost = isMusicPlaying ? 0.55 + audioEnergy * 1.65 : 0;
        const beatWave = isMusicPlaying
          ? Math.sin((sec * 105 * Math.PI) / 30) * grooveBoost
          : 0;
        const cursorLook = cursorOffsetRef.current.active
          ? cursorOffsetRef.current
          : { dx: 0, dy: 0 };

        setActivePose({
          ...base,
          spine: base.spine + sway + beatWave * 4.5,
          chest: base.chest - breathe * 0.6 - beatWave * 5.2,
          head: base.head + cursorLook.dy * 12 + beatWave * 3.5,
          rShoulder:
            base.rShoulder +
            cursorLook.dx * 14 +
            breathe * 2.2 +
            beatWave * 8,
          lShoulder: base.lShoulder - breathe * 1.8 - beatWave * 7,
          lKnee: Math.max(0, base.lKnee + Math.max(0, beatWave) * 11),
          rKnee: Math.max(0, base.rKnee + Math.max(0, beatWave) * 11),
          skirtFlow: base.skirtFlow + Math.sin(sec * 1.7) * 0.08 + beatWave * 0.14,
          handWave: Math.sin(sec * 2.4) * 5 + (isMusicPlaying ? beatWave * 10 : 0),
        });
      }

      raf = requestAnimationFrame(loop);
    };

    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [audioEnergy, isMusicPlaying, motionPaused, scrollProgress, state, visible]);

  if (!visible) return null;

  return (
    <div className="no-print fixed bottom-3 right-3 sm:right-6 lg:right-20 z-25 flex flex-col items-end pointer-events-none">
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            className="mb-2 max-w-[220px] rounded-xl bg-[#FFF5E8] text-[#800000] px-3.5 py-2 shadow-lg border border-[#800000]/20 text-right"
          >
            <p className="font-serif italic text-sm leading-snug">{toast}</p>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        ref={containerRef}
        type="button"
        onClick={handleInteract}
        onKeyDown={(e) => {
          if (e.key === 'f' || e.key === 'F') {
            e.preventDefault();
            triggerFreestyle();
          }
        }}
        data-cursor="Dance with me"
        aria-label={
          lang === 'en'
            ? 'Interactive dancer — click to dance, click 3 times or press F for a secret freestyle'
            : 'Vũ công tương tác — nhấn để nhảy, nhấn 3 lần hoặc bấm F cho màn nhảy bí mật'
        }
        title={
          lang === 'en'
            ? 'Click to dance · Triple-click for a surprise'
            : 'Nhấn để nhảy · Nhấn 3 lần để mở bất ngờ'
        }
        className="pointer-events-auto cursor-pointer w-24 sm:w-28 lg:w-36 focus-visible:outline-2 focus-visible:outline-[#D9AAA5] rounded-full bg-transparent"
      >
        <DanceChoreography
          progress={scrollProgress}
          poseOverride={activePose}
          ribbonPhase={ribbonPhase}
          mode="ambient"
          color={onIvoryBand ? '#800000' : '#F5EBDD'}
          ribbonColor={onIvoryBand ? '#800000' : '#D9AAA5'}
          spotlight={state === 'freestyle' || state === 'pirouette'}
          celebrate={state === 'freestyle'}
          flipX={flipX}
          lang={lang}
        />
      </button>
    </div>
  );
}
