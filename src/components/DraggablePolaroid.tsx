import { PointerEvent, ReactNode, useRef, useState } from 'react';
import { RotateCcw, RefreshCw } from 'lucide-react';

interface DraggablePolaroidProps {
  children: ReactNode;
  backContent?: {
    title: string;
    date?: string;
    note: string;
    tag?: string;
  };
  initialRotate?: number;
  className?: string;
  caption?: string;
  resetLabel?: string;
  flipLabel?: string;
}

/**
 * Interactive vintage Polaroid object:
 * - Subtle 3D cursor tilt with realistic shadows
 * - Bounded drag with spring-like release & bring-to-front focus
 * - Optional click-to-flip back face showing factual/verified memory notes
 */
export function DraggablePolaroid({
  children,
  backContent,
  initialRotate = 2,
  className = '',
  caption,
  resetLabel = 'Reset photo',
  flipLabel = 'Flip photo',
}: DraggablePolaroidProps) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [rot, setRot] = useState(initialRotate);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [dragging, setDragging] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [zIndex, setZIndex] = useState(10);

  const startRef = useRef({ px: 0, py: 0, ox: 0, oy: 0, movedDist: 0 });
  const moved = pos.x !== 0 || pos.y !== 0;

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if ((e.target as HTMLElement).closest('button[data-action="true"]')) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setZIndex(35);
    setTilt({ rx: 0, ry: 0 });
    startRef.current = {
      px: e.clientX,
      py: e.clientY,
      ox: pos.x,
      oy: pos.y,
      movedDist: 0,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (dragging) {
      const dx = e.clientX - startRef.current.px;
      const dy = e.clientY - startRef.current.py;
      startRef.current.movedDist = Math.hypot(dx, dy);
      const boundedX = Math.max(-130, Math.min(130, startRef.current.ox + dx));
      const boundedY = Math.max(-95, Math.min(95, startRef.current.oy + dy));
      setPos({ x: boundedX, y: boundedY });
      setRot(initialRotate + dx * 0.045);
      return;
    }

    // Subtle 3D tilt following hover cursor
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 10 });
  };

  const onPointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    setZIndex(20);
    // Clean click without drag flips the memory when backContent exists
    if (backContent && startRef.current.movedDist < 6) {
      setFlipped((prev) => !prev);
    }
  };

  const onPointerLeave = () => {
    if (!dragging) setTilt({ rx: 0, ry: 0 });
  };

  const handleReset = () => {
    setPos({ x: 0, y: 0 });
    setRot(initialRotate);
    setFlipped(false);
    setZIndex(10);
  };

  return (
    <div
      style={{
        transform: `translate3d(${pos.x}px, ${pos.y}px, 0) rotate(${rot}deg)`,
        zIndex,
        perspective: '900px',
        touchAction: dragging ? 'none' : 'pan-y',
        transition: dragging
          ? 'none'
          : 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
      onPointerLeave={onPointerLeave}
      data-cursor={backContent ? 'Flip' : 'Drag'}
      className={`relative select-none ${
        dragging ? 'cursor-grabbing scale-[1.03]' : 'cursor-grab'
      } ${className}`}
    >
      <div
        style={{
          transformStyle: 'preserve-3d',
          transform: `rotateX(${tilt.rx}deg) rotateY(${
            flipped ? 180 + tilt.ry : tilt.ry
          }deg)`,
          transition: dragging
            ? 'none'
            : 'transform 520ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="relative w-full"
      >
        {/* Front Face */}
        <figure
          style={{ backfaceVisibility: 'hidden' }}
          className="polaroid-frame relative w-full"
        >
          {children}
          {caption && (
            <figcaption className="font-serif italic text-sm sm:text-base text-[#800000] text-center mt-2.5">
              {caption}
            </figcaption>
          )}

          {backContent && (
            <button
              type="button"
              data-action="true"
              onClick={() => setFlipped(true)}
              aria-label={flipLabel}
              title={flipLabel}
              className="absolute bottom-2.5 left-2.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#800000]/10 text-[#800000] hover:bg-[#800000] hover:text-[#FFF5E8] transition-colors cursor-pointer"
            >
              <RefreshCw className="h-3 w-3" />
            </button>
          )}

          {moved && (
            <button
              type="button"
              data-action="true"
              onClick={handleReset}
              aria-label={resetLabel}
              title={resetLabel}
              className="absolute bottom-2.5 right-2.5 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#800000]/10 text-[#800000] hover:bg-[#800000] hover:text-[#FFF5E8] transition-colors cursor-pointer"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          )}
        </figure>

        {/* Back Face — Flip the Memory */}
        {backContent && (
          <div
            style={{
              backfaceVisibility: 'hidden',
              transform: 'rotateY(180deg)',
            }}
            className="polaroid-frame absolute inset-0 flex flex-col justify-between p-6 text-[#211919] ivory-texture border border-[#800000]/18"
          >
            <div className="space-y-3">
              {backContent.date && (
                <p className="font-serif italic text-sm text-[#800000]">
                  {backContent.date}
                </p>
              )}
              <h4 className="font-serif text-xl leading-snug text-[#800000]">
                {backContent.title}
              </h4>
              <p className="text-xs sm:text-sm leading-[1.68] text-[#3C2B2B]">
                {backContent.note}
              </p>
            </div>

            <div className="flex items-center justify-between pt-3 border-t border-[#800000]/15">
              <span className="text-[11px] font-medium text-[#800000]">
                {backContent.tag ?? 'Verified archive'}
              </span>
              <button
                type="button"
                data-action="true"
                onClick={() => setFlipped(false)}
                aria-label="Flip back"
                className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[#800000] text-[#FFF5E8] cursor-pointer"
              >
                <RefreshCw className="h-3 w-3" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
