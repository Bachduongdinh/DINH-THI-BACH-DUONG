import { PointerEvent, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Maximize2,
  Play,
  X,
} from 'lucide-react';
import { mediaConfig } from '../data/mediaConfig';
import {
  danceGallery,
  Language,
  transferableQualities,
} from '../data/portfolioData';
import { InteractiveChoreographyStage } from './DanceChoreography';
import { FourPointStar } from './RibbonMotifs';

interface DanceSectionProps {
  lang: Language;
  onVideoPlaybackChange: (playing: boolean) => void;
}

export function DanceSection({
  lang,
  onVideoPlaybackChange,
}: DanceSectionProps) {
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [showreelActive, setShowreelActive] = useState(false);
  const stripRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const onStripDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    const el = stripRef.current;
    if (!el) return;
    dragRef.current = { active: true, startX: e.clientX, scrollLeft: el.scrollLeft };
  };
  const onStripMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !stripRef.current) return;
    stripRef.current.scrollLeft =
      dragRef.current.scrollLeft - (e.clientX - dragRef.current.startX);
  };
  const onStripUp = () => {
    dragRef.current.active = false;
  };

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIdx(null);
      if (e.key === 'ArrowRight') {
        setLightboxIdx((cur) =>
          cur === null ? null : (cur + 1) % danceGallery.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIdx((cur) =>
          cur === null
            ? null
            : (cur - 1 + danceGallery.length) % danceGallery.length
        );
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIdx]);

  const activeLightbox = lightboxIdx !== null ? danceGallery[lightboxIdx] : null;

  return (
    <section
      id="dance"
      className="theatre-maroon relative text-[#F5EBDD] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Heading */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end pb-10 border-b border-[#F5EBDD]/24">
          <div className="lg:col-span-7">
            <p className="font-serif italic text-lg text-[#D9AAA5] mb-3 flex items-center gap-2">
              <FourPointStar className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? '07 / When Words End'
                  : '07 / Khi lời nói khép lại'}
              </span>
            </p>
            <h2
              className="font-serif leading-[1.03] text-[#F5EBDD]"
              style={{ fontSize: 'clamp(2.4rem, 5.2vw, 4.6rem)' }}
            >
              <span className="block font-normal">
                {lang === 'en' ? 'Where words end,' : 'Khi lời nói khép lại,'}
              </span>
              <span className="block italic font-medium text-[#D9AAA5]">
                {lang === 'en' ? 'movement begins.' : 'chuyển động bắt đầu.'}
              </span>
            </h2>
          </div>

          <div className="lg:col-span-5">
            <blockquote className="font-serif italic text-xl sm:text-2xl leading-[1.42] text-[#F5EBDD]">
              {lang === 'en'
                ? '“Dance taught me how to take the lead, when to follow, and why every individual matters.”'
                : '“Nhảy dạy mình cách dẫn dắt, lúc nào cần đi theo, và vì sao mỗi cá nhân đều quan trọng.”'}
            </blockquote>
          </div>
        </div>

        {/* Interactive 18-pose Choreography Stage + Analog Film Strip */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5">
            <InteractiveChoreographyStage lang={lang} />
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#121010] p-4 sm:p-5 border border-[#F5EBDD]/20">
              <div className="flex items-center justify-between mb-3">
                <span className="text-[11px] font-medium text-[#D9AAA5]">
                  {lang === 'en'
                    ? 'Analog Filmstrip · Drag horizontally →'
                    : 'Dải phim · Kéo ngang để xem →'}
                </span>
                <span className="text-[10px] text-[#D9AAA5]/70 tabular-nums">
                  {danceGallery.length} frames
                </span>
              </div>
              <div aria-hidden="true" className="film-sprockets h-3 w-full mb-4 opacity-70" />
              <div
                ref={stripRef}
                onPointerDown={onStripDown}
                onPointerMove={onStripMove}
                onPointerUp={onStripUp}
                onPointerLeave={onStripUp}
                data-cursor="Drag"
                className="no-scrollbar flex gap-4 overflow-x-auto snap-x snap-mandatory cursor-grab active:cursor-grabbing pb-2"
              >
                {danceGallery.map((item, idx) => (
                  <figure
                    key={item.id}
                    className="snap-start shrink-0 w-[230px] sm:w-[260px] group space-y-2"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      data-cursor="View"
                      className="relative block w-full aspect-square overflow-hidden cursor-pointer bg-[#211919]"
                    >
                      {item.image && (
                        <img
                          src={item.image}
                          alt={item.title[lang]}
                          loading="lazy"
                          draggable={false}
                          className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-[1.04]"
                        />
                      )}
                      <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#FFF5E8]/90 text-[#800000] opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </button>
                    <figcaption className="flex items-baseline justify-between gap-2 text-xs text-[#D9AAA5]">
                      <span className="font-serif italic text-sm text-[#F5EBDD] truncate">
                        {item.title[lang]}
                      </span>
                      <span className="tabular-nums shrink-0">0{idx + 1}A</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
              <div aria-hidden="true" className="film-sprockets h-3 w-full mt-4 opacity-70" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2">
              {transferableQualities.map((q) => (
                <div key={q.en} className="border-t border-[#F5EBDD]/25 pt-3">
                  <p className="font-serif italic text-lg text-[#F5EBDD]">
                    {q[lang]}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#D9AAA5]">
                    {q.detail[lang]}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CDT Performance Film */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pt-12 border-t border-[#F5EBDD]/24">
          <div className="lg:col-span-4 space-y-4">
            <h3 className="font-serif italic text-3xl text-[#F5EBDD]">
              {lang === 'en' ? 'CDT Creative Project' : 'Dự án Sáng tạo CDT'}
            </h3>
            <p className="text-sm leading-[1.7] text-[#F5EBDD]/85">
              {lang === 'en'
                ? 'Directed during my term as President of CSP Dance Team (2023–2024).'
                : 'Điều phối trong nhiệm kỳ Chủ tịch CSP Dance Team (2023–2024).'}
            </p>
            <a
              href={mediaConfig.cdtYouTubeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link text-xs font-semibold text-[#D9AAA5]"
            >
              <span>{lang === 'en' ? 'Open on YouTube' : 'Mở trên YouTube'}</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="lg:col-span-8 relative aspect-video overflow-hidden border-4 border-[#FFF5E8] bg-[#121010]">
            {showreelActive ? (
              <iframe
                className="h-full w-full"
                src={`https://www.youtube.com/embed/${mediaConfig.cdtYouTubeEmbedId}?autoplay=1&rel=0`}
                title="CDT Creative Project"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            ) : (
              <button
                type="button"
                onClick={() => {
                  setShowreelActive(true);
                  onVideoPlaybackChange(true);
                }}
                className="group relative h-full w-full cursor-pointer text-left"
              >
                <img
                  src={mediaConfig.cdtStagePhoto}
                  alt={mediaConfig.cdtStagePhotoAlt[lang]}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-[#121010]/40 flex flex-col items-center justify-center gap-3 text-[#F5EBDD]">
                  <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[#FFF5E8] text-[#800000] shadow-lg group-hover:scale-105 transition-transform">
                    <Play className="h-6 w-6 ml-0.5" />
                  </span>
                  <span className="font-serif italic text-lg">
                    {lang === 'en' ? 'Watch CDT project' : 'Xem dự án CDT'}
                  </span>
                </div>
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {activeLightbox && lightboxIdx !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#121010]/92 backdrop-blur-sm p-5 sm:p-10"
          >
            <button
              type="button"
              onClick={() => setLightboxIdx(null)}
              aria-label="Close lightbox"
              className="absolute top-6 right-6 inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#FFF5E8] text-[#800000] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center justify-center gap-4 w-full max-w-4xl"
            >
              <button
                type="button"
                onClick={() =>
                  setLightboxIdx(
                    (lightboxIdx - 1 + danceGallery.length) %
                      danceGallery.length
                  )
                }
                aria-label="Previous image"
                className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF5E8] text-[#800000] cursor-pointer shrink-0"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <figure className="polaroid-frame w-full max-w-xl">
                {activeLightbox.image && (
                  <img
                    src={activeLightbox.image}
                    alt={activeLightbox.title[lang]}
                    className="w-full max-h-[65vh] object-contain bg-[#F5EBDD]"
                  />
                )}
                <figcaption className="text-center pt-3">
                  <p className="font-serif italic text-xl text-[#800000]">
                    {activeLightbox.title[lang]}
                  </p>
                </figcaption>
              </figure>

              <button
                type="button"
                onClick={() =>
                  setLightboxIdx((lightboxIdx + 1) % danceGallery.length)
                }
                aria-label="Next image"
                className="hidden sm:inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FFF5E8] text-[#800000] cursor-pointer shrink-0"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
