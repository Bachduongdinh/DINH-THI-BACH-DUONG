import { PointerEvent, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';
import { Language } from '../data/portfolioData';

export interface StackPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  meta: string;
}

interface PhotoStackProps {
  items: StackPhoto[];
  lang: Language;
  onOpenLightbox?: (index: number) => void;
}

/**
 * Interactive stacked photographs: drag/swipe the top Polaroid away or use
 * arrows / keyboard to cycle through the deck.
 */
export function PhotoStack({ items, lang, onOpenLightbox }: PhotoStackProps) {
  const [order, setOrder] = useState<number[]>(() => items.map((_, i) => i));
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const startXRef = useRef(0);

  const cycleNext = () => {
    setOrder((prev) => (prev.length > 1 ? [...prev.slice(1), prev[0]] : prev));
    setDragX(0);
  };

  const cyclePrev = () => {
    setOrder((prev) =>
      prev.length > 1 ? [prev[prev.length - 1], ...prev.slice(0, -1)] : prev
    );
    setDragX(0);
  };

  const reset = () => {
    setOrder(items.map((_, i) => i));
    setDragX(0);
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    startXRef.current = e.clientX;
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    setDragX(e.clientX - startXRef.current);
  };

  const onPointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (Math.abs(dragX) > 65) {
      cycleNext();
    } else if (Math.abs(dragX) < 5 && onOpenLightbox) {
      onOpenLightbox(order[0]);
    } else {
      setDragX(0);
    }
  };

  return (
    <div
      className="flex flex-col items-center gap-5"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') cycleNext();
        if (e.key === 'ArrowLeft') cyclePrev();
      }}
      tabIndex={0}
      aria-label={lang === 'en' ? 'Interactive photo stack' : 'Chồng ảnh tương tác'}
    >
      <div className="relative h-[300px] sm:h-[330px] w-full max-w-[270px]">
        {order
          .slice(0, 3)
          .reverse()
          .map((itemIdx, stackPos, arr) => {
            const isTop = stackPos === arr.length - 1;
            const depth = arr.length - 1 - stackPos;
            const item = items[itemIdx];
            const baseRot = depth === 0 ? -1 : depth === 1 ? 5 : -6;
            const tx = isTop ? dragX : depth * 8;
            const ty = depth * 6;

            return (
              <div
                key={item.id}
                onPointerDown={isTop ? onPointerDown : undefined}
                onPointerMove={isTop ? onPointerMove : undefined}
                onPointerUp={isTop ? onPointerUp : undefined}
                onPointerCancel={isTop ? onPointerUp : undefined}
                data-cursor={isTop ? 'Drag' : undefined}
                style={{
                  transform: `translate3d(${tx}px, ${ty}px, 0) rotate(${
                    baseRot + (isTop ? dragX * 0.08 : 0)
                  }deg) scale(${1 - depth * 0.04})`,
                  zIndex: 30 - depth * 5,
                  transition:
                    isTop && dragging
                      ? 'none'
                      : 'transform 420ms cubic-bezier(0.16, 1, 0.3, 1)',
                  touchAction: isTop && dragging ? 'none' : 'pan-y',
                }}
                className={`polaroid-frame-sm absolute inset-x-0 top-0 select-none ${
                  isTop ? 'cursor-grab active:cursor-grabbing' : 'pointer-events-none'
                }`}
              >
                <div className="aspect-square overflow-hidden bg-[#F5EBDD]">
                  <img
                    src={item.src}
                    alt={item.alt}
                    draggable={false}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <p className="font-serif italic text-sm text-[#800000] text-center mt-2">
                  {item.caption}
                </p>
                <p className="text-[10px] text-[#5A3737] text-center">
                  {item.meta}
                </p>
              </div>
            );
          })}
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={cyclePrev}
          aria-label="Previous photo"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#800000]/30 text-[#800000] hover:bg-[#800000] hover:text-[#FFF5E8] transition-colors cursor-pointer"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>
        <span className="text-xs text-[#5A3737] tabular-nums">
          {order[0] + 1} / {items.length}
        </span>
        <button
          type="button"
          onClick={cycleNext}
          aria-label="Next photo"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#800000]/30 text-[#800000] hover:bg-[#800000] hover:text-[#FFF5E8] transition-colors cursor-pointer"
        >
          <ChevronRight className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          onClick={reset}
          aria-label="Reset stack"
          className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#800000]/20 text-[#800000] hover:bg-[#800000] hover:text-[#FFF5E8] transition-colors cursor-pointer"
        >
          <RotateCcw className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}
