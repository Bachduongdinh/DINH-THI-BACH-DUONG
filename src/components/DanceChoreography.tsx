import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Pause, Play, RotateCcw } from 'lucide-react';
import { CHOREOGRAPHY_POSES, DancerPose } from '../data/choreographyData';
import { Language } from '../data/portfolioData';

export { CHOREOGRAPHY_POSES };
export type { DancerPose };

interface Vec2 {
  x: number;
  y: number;
}

interface SolvedRig {
  pelvis: Vec2;
  waist: Vec2;
  neckBase: Vec2;
  headCenter: Vec2;
  hairBun: Vec2;
  lShoulder: Vec2;
  lElbow: Vec2;
  lHand: Vec2;
  lFingers: Vec2;
  rShoulder: Vec2;
  rElbow: Vec2;
  rHand: Vec2;
  rFingers: Vec2;
  lHip: Vec2;
  lKnee: Vec2;
  lAnkle: Vec2;
  lToe: Vec2;
  rHip: Vec2;
  rKnee: Vec2;
  rAnkle: Vec2;
  rToe: Vec2;
  skirtFlow: number;
  spinScale: number;
  groundY: number;
}

const LEN = {
  spine: 26,
  chest: 28,
  neck: 10,
  headR: 11.2,
  upperArm: 31,
  forearm: 29,
  hand: 11,
  thigh: 46,
  calf: 44,
  foot: 17,
} as const;

const GROUND_Y = 232;
const CENTER_X = 150;

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

function easeInOutCubic(x: number): number {
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

/** Blend two DancerPose objects cleanly for state machine transitions */
export function blendPoses(a: DancerPose, b: DancerPose, alpha: number): DancerPose {
  const k = Math.max(0, Math.min(1, alpha));
  return {
    t: lerp(a.t, b.t, k),
    chapter: k < 0.5 ? a.chapter : b.chapter,
    label: k < 0.5 ? a.label : b.label,
    style: k < 0.5 ? a.style : b.style,
    airborne: (a.lift ?? 0) > 4 || (b.lift ?? 0) > 4,
    lift: lerp(a.lift ?? 0, b.lift ?? 0, k),
    pelvisX: lerp(a.pelvisX, b.pelvisX, k),
    pelvisTilt: lerp(a.pelvisTilt, b.pelvisTilt, k),
    spine: lerp(a.spine, b.spine, k),
    chest: lerp(a.chest, b.chest, k),
    head: lerp(a.head, b.head, k),
    lShoulder: lerp(a.lShoulder, b.lShoulder, k),
    lElbow: lerp(a.lElbow, b.lElbow, k),
    rShoulder: lerp(a.rShoulder, b.rShoulder, k),
    rElbow: lerp(a.rElbow, b.rElbow, k),
    lHip: lerp(a.lHip, b.lHip, k),
    lKnee: lerp(a.lKnee, b.lKnee, k),
    lAnkle: lerp(a.lAnkle, b.lAnkle, k),
    rHip: lerp(a.rHip, b.rHip, k),
    rKnee: lerp(a.rKnee, b.rKnee, k),
    rAnkle: lerp(a.rAnkle, b.rAnkle, k),
    skirtFlow: lerp(a.skirtFlow, b.skirtFlow, k),
    spinScale: lerp(a.spinScale ?? 1, b.spinScale ?? 1, k),
    handWave: lerp(a.handWave ?? 0, b.handWave ?? 0, k),
  };
}

/** Smoothly interpolate across the 22 choreographed key poses at progress 0..1 */
export function interpolatePose(progress: number): DancerPose {
  const clamped = Math.max(0, Math.min(1, progress));
  let i = 0;
  while (
    i < CHOREOGRAPHY_POSES.length - 2 &&
    CHOREOGRAPHY_POSES[i + 1].t < clamped
  ) {
    i += 1;
  }
  const a = CHOREOGRAPHY_POSES[i];
  const b = CHOREOGRAPHY_POSES[i + 1];
  const span = Math.max(0.0001, b.t - a.t);
  const raw = Math.max(0, Math.min(1, (clamped - a.t) / span));
  const alpha =
    b.style === 'hiphop'
      ? Math.pow(easeInOutCubic(raw), 0.85)
      : easeInOutCubic(raw);
  return blendPoses(a, b, alpha);
}

function stepUp(origin: Vec2, angleDeg: number, length: number): Vec2 {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: origin.x + Math.sin(rad) * length,
    y: origin.y - Math.cos(rad) * length,
  };
}

function stepDown(origin: Vec2, angleDeg: number, length: number): Vec2 {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: origin.x + Math.sin(rad) * length,
    y: origin.y + Math.cos(rad) * length,
  };
}

function solveRig(pose: DancerPose): SolvedRig {
  const spin = pose.spinScale ?? 1;
  const origin: Vec2 = { x: CENTER_X + pose.pelvisX, y: 138 };

  const spineWorld = pose.pelvisTilt + pose.spine;
  const chestWorld = spineWorld + pose.chest;
  const headWorld = chestWorld + pose.head;

  const waist = stepUp(origin, spineWorld, LEN.spine);
  const neckBase = stepUp(waist, chestWorld, LEN.chest);
  const headCenter = stepUp(neckBase, headWorld, LEN.neck + LEN.headR * 0.72);
  const hairBun = stepUp(headCenter, headWorld - 115, LEN.headR + 3.5);

  const shHalf = 6.5 * Math.max(0.42, spin);
  const lShoulder = {
    x: neckBase.x - Math.cos((chestWorld * Math.PI) / 180) * shHalf,
    y: neckBase.y - Math.sin((chestWorld * Math.PI) / 180) * 3,
  };
  const rShoulder = {
    x: neckBase.x + Math.cos((chestWorld * Math.PI) / 180) * shHalf,
    y: neckBase.y + Math.sin((chestWorld * Math.PI) / 180) * 3,
  };

  // Arms
  const lUpper = chestWorld + pose.lShoulder;
  const lFore = lUpper + pose.lElbow;
  const lElbow = stepDown(lShoulder, lUpper, LEN.upperArm);
  const lHand = stepDown(lElbow, lFore, LEN.forearm);
  const lFingers = stepDown(lHand, lFore + 6, LEN.hand);

  const rUpper = chestWorld + pose.rShoulder;
  const rFore = rUpper + pose.rElbow;
  const rElbow = stepDown(rShoulder, rUpper, LEN.upperArm);
  const rHand = stepDown(rElbow, rFore, LEN.forearm);
  const rFingers = stepDown(rHand, rFore - 8 + (pose.handWave ?? 0), LEN.hand);

  // Legs
  const hipHalf = 4 * Math.max(0.5, spin);
  const lHip = { x: origin.x - hipHalf, y: origin.y + 2 };
  const rHip = { x: origin.x + hipHalf, y: origin.y + 2 };

  const lThigh = pose.pelvisTilt + pose.lHip;
  const lCalf = lThigh - pose.lKnee;
  const lKnee = stepDown(lHip, lThigh, LEN.thigh);
  const lAnkle = stepDown(lKnee, lCalf, LEN.calf);
  const lToe = stepDown(lAnkle, lCalf + 76 + pose.lAnkle, LEN.foot);

  const rThigh = pose.pelvisTilt + pose.rHip;
  const rCalf = rThigh - pose.rKnee;
  const rKnee = stepDown(rHip, rThigh, LEN.thigh);
  const rAnkle = stepDown(rKnee, rCalf, LEN.calf);
  const rToe = stepDown(rAnkle, rCalf + 78 + pose.rAnkle, LEN.foot);

  // Ground-plane clamping
  const lowestY = Math.max(lAnkle.y + 4, lToe.y, rAnkle.y + 4, rToe.y);
  const shiftY = GROUND_Y - lowestY - (pose.lift ?? 0);
  const shift = (v: Vec2): Vec2 => ({ x: v.x, y: v.y + shiftY });

  return {
    pelvis: shift(origin),
    waist: shift(waist),
    neckBase: shift(neckBase),
    headCenter: shift(headCenter),
    hairBun: shift(hairBun),
    lShoulder: shift(lShoulder),
    lElbow: shift(lElbow),
    lHand: shift(lHand),
    lFingers: shift(lFingers),
    rShoulder: shift(rShoulder),
    rElbow: shift(rElbow),
    rHand: shift(rHand),
    rFingers: shift(rFingers),
    lHip: shift(lHip),
    lKnee: shift(lKnee),
    lAnkle: shift(lAnkle),
    lToe: shift(lToe),
    rHip: shift(rHip),
    rKnee: shift(rKnee),
    rAnkle: shift(rAnkle),
    rToe: shift(rToe),
    skirtFlow: pose.skirtFlow,
    spinScale: spin,
    groundY: GROUND_Y,
  };
}

function limbPath(a: Vec2, b: Vec2, rStart: number, rEnd: number): string {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const p1x = a.x + nx * rStart;
  const p1y = a.y + ny * rStart;
  const p2x = b.x + nx * rEnd;
  const p2y = b.y + ny * rEnd;
  const p3x = b.x - nx * rEnd;
  const p3y = b.y - ny * rEnd;
  const p4x = a.x - nx * rStart;
  const p4y = a.y - ny * rStart;
  return `M ${p1x.toFixed(1)} ${p1y.toFixed(1)} L ${p2x.toFixed(1)} ${p2y.toFixed(
    1
  )} Q ${b.x.toFixed(1)} ${(b.y + 0.5).toFixed(1)} ${p3x.toFixed(1)} ${p3y.toFixed(
    1
  )} L ${p4x.toFixed(1)} ${p4y.toFixed(1)} Z`;
}

function torsoAndSkirtPath(r: SolvedRig): { torso: string; skirt: string } {
  const dx = r.neckBase.x - r.pelvis.x;
  const dy = r.neckBase.y - r.pelvis.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const wMul = Math.max(0.55, r.spinScale);

  const waistL = { x: r.waist.x + nx * 8.2 * wMul, y: r.waist.y + ny * 8.2 * wMul };
  const waistR = { x: r.waist.x - nx * 8.2 * wMul, y: r.waist.y - ny * 8.2 * wMul };
  const shL = { x: r.neckBase.x + nx * 10.5 * wMul, y: r.neckBase.y + ny * 10.5 * wMul };
  const shR = { x: r.neckBase.x - nx * 10.5 * wMul, y: r.neckBase.y - ny * 10.5 * wMul };
  const hipL = { x: r.pelvis.x + nx * 10.2 * wMul, y: r.pelvis.y + ny * 10.2 * wMul };
  const hipR = { x: r.pelvis.x - nx * 10.2 * wMul, y: r.pelvis.y - ny * 10.2 * wMul };

  const torso = `M ${hipL.x.toFixed(1)} ${hipL.y.toFixed(
    1
  )} Q ${waistL.x.toFixed(1)} ${waistL.y.toFixed(1)} ${shL.x.toFixed(
    1
  )} ${shL.y.toFixed(1)} L ${shR.x.toFixed(1)} ${shR.y.toFixed(
    1
  )} Q ${waistR.x.toFixed(1)} ${waistR.y.toFixed(1)} ${hipR.x.toFixed(
    1
  )} ${hipR.y.toFixed(1)} Z`;

  const spinFlare = (1 - r.spinScale) * 28;
  const flare = r.skirtFlow * 42;
  const hemCenterX = r.pelvis.x + flare;
  const hemY = Math.min(GROUND_Y - 6, r.pelvis.y + 46);
  const hemLeft = { x: hemCenterX - 24 - spinFlare, y: hemY - 6 + r.skirtFlow * 5 };
  const hemRight = { x: hemCenterX + 26 + spinFlare, y: hemY + 2 - r.skirtFlow * 5 };
  const hemCtrl = { x: hemCenterX + flare * 0.15, y: hemY + 9 };

  const skirt = `M ${waistL.x.toFixed(1)} ${waistL.y.toFixed(
    1
  )} Q ${(waistL.x + flare * 0.35).toFixed(1)} ${(r.pelvis.y + 22).toFixed(
    1
  )} ${hemLeft.x.toFixed(1)} ${hemLeft.y.toFixed(1)} Q ${hemCtrl.x.toFixed(
    1
  )} ${hemCtrl.y.toFixed(1)} ${hemRight.x.toFixed(1)} ${hemRight.y.toFixed(
    1
  )} Q ${(waistR.x + flare * 0.45).toFixed(1)} ${(r.pelvis.y + 18).toFixed(
    1
  )} ${waistR.x.toFixed(1)} ${waistR.y.toFixed(1)} Z`;

  return { torso, skirt };
}

function buildHandRibbonPath(hand: Vec2, phase: number): string {
  const wave = Math.sin(phase * Math.PI * 10);
  const wave2 = Math.cos(phase * Math.PI * 7);
  const c1x = hand.x - 42 + wave * 24;
  const c1y = hand.y - 18 + wave2 * 26;
  const c2x = hand.x - 86 - wave2 * 18;
  const c2y = hand.y + 28 + wave * 30;
  const endX = Math.max(6, hand.x - 122 + wave * 12);
  const endY = Math.min(238, hand.y + 16 - wave2 * 34);
  return `M ${hand.x.toFixed(1)} ${hand.y.toFixed(1)} C ${c1x.toFixed(
    1
  )} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${endX.toFixed(
    1
  )} ${endY.toFixed(1)}`;
}

function DancerSilhouetteShape({
  rig,
  fill,
  opacity = 1,
}: {
  rig: SolvedRig;
  fill: string;
  opacity?: number;
}) {
  const { torso, skirt } = torsoAndSkirtPath(rig);

  return (
    <g fill={fill} opacity={opacity}>
      <path d={limbPath(rig.lShoulder, rig.lElbow, 4.6, 3.6)} />
      <path d={limbPath(rig.lElbow, rig.lHand, 3.5, 2.4)} />
      <path d={limbPath(rig.lHand, rig.lFingers, 2.4, 1.0)} />
      <path d={limbPath(rig.lHip, rig.lKnee, 8.2, 5.2)} />
      <path d={limbPath(rig.lKnee, rig.lAnkle, 5.0, 2.8)} />
      <path d={limbPath(rig.lAnkle, rig.lToe, 3.0, 1.2)} />
      <path d={skirt} fillOpacity={0.78} />
      <path d={limbPath(rig.rHip, rig.rKnee, 8.4, 5.3)} />
      <path d={limbPath(rig.rKnee, rig.rAnkle, 5.1, 2.9)} />
      <path d={limbPath(rig.rAnkle, rig.rToe, 3.1, 1.2)} />
      <path d={torso} />
      <path d={limbPath(rig.neckBase, rig.headCenter, 4.0, 3.8)} />
      <circle cx={rig.headCenter.x} cy={rig.headCenter.y} r={LEN.headR} />
      <circle cx={rig.hairBun.x} cy={rig.hairBun.y} r={5.4} />
      <path d={limbPath(rig.rShoulder, rig.rElbow, 4.8, 3.7)} />
      <path d={limbPath(rig.rElbow, rig.rHand, 3.6, 2.5)} />
      <path d={limbPath(rig.rHand, rig.rFingers, 2.5, 1.0)} />
    </g>
  );
}

const CELEBRATION_STARS = [
  { cx: 56, cy: 62, r: 6, d: 0 },
  { cx: 224, cy: 52, r: 7, d: 0.2 },
  { cx: 242, cy: 118, r: 5, d: 0.4 },
  { cx: 44, cy: 132, r: 4.5, d: 0.6 },
  { cx: 196, cy: 26, r: 5.5, d: 0.3 },
  { cx: 98, cy: 32, r: 4, d: 0.5 },
];

interface DanceChoreographyProps {
  progress: number;
  poseOverride?: DancerPose;
  ribbonPhase?: number;
  mode?: 'ambient' | 'stage';
  color?: string;
  ribbonColor?: string;
  spotlight?: boolean;
  celebrate?: boolean;
  flipX?: boolean;
  lang?: Language;
  className?: string;
}

export function DanceChoreography({
  progress,
  poseOverride,
  ribbonPhase,
  mode = 'ambient',
  color = '#F5EBDD',
  ribbonColor = '#D9AAA5',
  spotlight = false,
  celebrate = false,
  flipX = false,
  lang = 'en',
  className = '',
}: DanceChoreographyProps) {
  const pose = useMemo(
    () => poseOverride ?? interpolatePose(progress),
    [poseOverride, progress]
  );
  const rig = useMemo(() => solveRig(pose), [pose]);

  const phaseForRibbon = ribbonPhase ?? progress;
  const isDynamic = (pose.lift ?? 0) > 10 || pose.style === 'hiphop' || celebrate;
  const ghost1Rig = useMemo(
    () =>
      isDynamic && !poseOverride
        ? solveRig(interpolatePose(Math.max(0, progress - 0.024)))
        : null,
    [isDynamic, poseOverride, progress]
  );
  const ghost2Rig = useMemo(
    () =>
      isDynamic && !poseOverride
        ? solveRig(interpolatePose(Math.max(0, progress - 0.048)))
        : null,
    [isDynamic, poseOverride, progress]
  );

  const ribbonPath = useMemo(
    () => buildHandRibbonPath(rig.rFingers, phaseForRibbon),
    [rig.rFingers, phaseForRibbon]
  );

  const shadowWidth = Math.max(18, 44 - (pose.lift ?? 0) * 0.45);
  const shadowOpacity = Math.max(0.08, 0.24 - (pose.lift ?? 0) * 0.003);

  return (
    <div className={`select-none ${className}`}>
      <svg
        viewBox="0 0 280 256"
        className="w-full h-auto overflow-visible"
        role="img"
        aria-label={pose.label[lang]}
        style={flipX ? { transform: 'scaleX(-1)' } : undefined}
      >
        <defs>
          <radialGradient id="dancer-spot" cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#FFF5E8" stopOpacity="0.45" />
            <stop offset="60%" stopColor="#D9AAA5" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#D9AAA5" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Warm stage spotlight for Freestyle / Encore */}
        {spotlight && (
          <ellipse cx="150" cy="136" rx="118" ry="122" fill="url(#dancer-spot)" />
        )}

        {/* Celebratory ivory stars */}
        {celebrate &&
          CELEBRATION_STARS.map((s, idx) => (
            <path
              key={idx}
              d={`M ${s.cx} ${s.cy - s.r} Q ${s.cx} ${s.cy} ${s.cx + s.r} ${s.cy} Q ${s.cx} ${s.cy} ${s.cx} ${s.cy + s.r} Q ${s.cx} ${s.cy} ${s.cx - s.r} ${s.cy} Q ${s.cx} ${s.cy} ${s.cx} ${s.cy - s.r} Z`}
              fill="#FFF5E8"
              className="animate-pulse"
              style={{ animationDelay: `${s.d}s` }}
            />
          ))}

        {/* Ground contact line */}
        <line
          x1="36"
          y1={GROUND_Y + 2}
          x2="256"
          y2={GROUND_Y + 2}
          stroke={color}
          strokeOpacity={mode === 'stage' ? 0.24 : 0.14}
          strokeWidth="1"
        />

        {/* Ground shadow reacting to jump height */}
        <ellipse
          cx={rig.pelvis.x}
          cy={GROUND_Y + 2}
          rx={shadowWidth}
          ry="4.2"
          fill={color}
          opacity={shadowOpacity}
        />

        {/* Live silk ribbon anchored to right fingertips */}
        <path
          d={ribbonPath}
          stroke={ribbonColor}
          strokeWidth="4.4"
          strokeOpacity="0.34"
          strokeLinecap="round"
          fill="none"
        />
        <path
          d={ribbonPath}
          stroke={ribbonColor}
          strokeWidth="1.7"
          strokeOpacity="0.92"
          strokeLinecap="round"
          fill="none"
        />

        {ghost2Rig && (
          <DancerSilhouetteShape rig={ghost2Rig} fill={color} opacity={0.12} />
        )}
        {ghost1Rig && (
          <DancerSilhouetteShape rig={ghost1Rig} fill={color} opacity={0.24} />
        )}

        <DancerSilhouetteShape rig={rig} fill={color} opacity={0.96} />
      </svg>

      {mode === 'stage' && (
        <p className="mt-2 text-center font-serif italic text-base text-[#F5EBDD]">
          {pose.label[lang]}
        </p>
      )}
    </div>
  );
}

/**
 * Interactive Choreography Stage allowing visitors to manually scrub, play,
 * pause, and inspect all 22 articulated dance poses inside Beyond Business.
 */
export function InteractiveChoreographyStage({ lang }: { lang: Language }) {
  const [progress, setProgress] = useState(0.476);
  const [isPlaying, setIsPlaying] = useState(false);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef<number>(0);

  const stop = useCallback(() => {
    setIsPlaying(false);
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    lastRef.current = performance.now();

    const loop = (now: number) => {
      const dt = (now - lastRef.current) / 1000;
      lastRef.current = now;
      setProgress((prev) => {
        const next = prev + dt * 0.095;
        return next >= 1 ? 0 : next;
      });
      rafRef.current = requestAnimationFrame(loop);
    };

    rafRef.current = requestAnimationFrame(loop);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [isPlaying]);

  return (
    <div className="border border-[#F5EBDD]/20 bg-[#121010]/70 p-6 sm:p-8 flex flex-col gap-5">
      <div className="flex items-center justify-between gap-4 border-b border-[#F5EBDD]/15 pb-3">
        <div>
          <p className="font-serif italic text-lg text-[#F5EBDD]">
            {lang === 'en' ? '22-Pose Choreography Study' : '22 Tư thế Vũ đạo'}
          </p>
          <p className="text-xs text-[#D9AAA5]">
            {lang === 'en'
              ? 'Drag the timeline to inspect every joint, spin, leap, and bow.'
              : 'Kéo thanh thời gian để xem từng chuyển động khớp nối, xoay và cú bật.'}
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => (isPlaying ? stop() : setIsPlaying(true))}
            aria-label={isPlaying ? 'Pause choreography' : 'Play choreography'}
            data-cursor="Play"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F5EBDD] text-[#650000] cursor-pointer hover:opacity-90 transition-opacity"
          >
            {isPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5 ml-0.5" />
            )}
          </button>
          <button
            type="button"
            onClick={() => {
              stop();
              setProgress(0);
            }}
            aria-label="Reset choreography"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#F5EBDD]/30 text-[#F5EBDD] cursor-pointer hover:border-[#F5EBDD]"
          >
            <RotateCcw className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      <div className="max-w-sm mx-auto w-full py-2">
        <DanceChoreography
          progress={progress}
          mode="stage"
          color="#F5EBDD"
          ribbonColor="#D9AAA5"
          lang={lang}
        />
      </div>

      <div className="flex items-center gap-4">
        <span className="text-xs tabular-nums text-[#D9AAA5] w-10">
          {Math.round(progress * 100)}%
        </span>
        <input
          type="range"
          min={0}
          max={1}
          step={0.002}
          value={progress}
          onChange={(e) => {
            stop();
            setProgress(Number(e.target.value));
          }}
          aria-label="Choreography sequence scrubber"
          className="flex-1 accent-[#800000] cursor-pointer"
        />
        <span className="text-xs text-[#D9AAA5] tabular-nums w-14 text-right">
          {CHOREOGRAPHY_POSES.length} {lang === 'en' ? 'poses' : 'tư thế'}
        </span>
      </div>
    </div>
  );
}
