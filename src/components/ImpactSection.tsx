import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Film, RotateCcw } from 'lucide-react';
import { mediaConfig } from '../data/mediaConfig';
import { Language } from '../data/portfolioData';
import { AchievementGlobe } from './AchievementGlobe';
import { DanceFormation } from './DanceFormation';
import { InteractiveTickets } from './InteractiveTickets';
import { FourPointStar } from './RibbonMotifs';
import { SponsorshipVisualization } from './SponsorshipVisualization';

interface ImpactSectionProps {
  lang: Language;
  motionPaused?: boolean;
}

function CountUp({
  target,
  prefix = '',
  suffix = '',
  triggerKey,
}: {
  target: number;
  prefix?: string;
  suffix?: string;
  triggerKey: number;
}) {
  const [val, setVal] = useState(target);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) {
      setVal(target);
      return;
    }

    const el = ref.current;
    if (!el) return;

    let raf = 0;
    const startAnim = () => {
      const t0 = performance.now();
      const dur = 1100;
      const tick = (now: number) => {
        const p = Math.min(1, (now - t0) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        setVal(Math.round(target * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startAnim();
          io.disconnect();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [target, triggerKey]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {val}
      {suffix}
    </span>
  );
}

export function ImpactSection({ lang, motionPaused = false }: ImpactSectionProps) {
  const [replayKey, setReplayKey] = useState(0);
  const [reelOpen, setReelOpen] = useState(false);

  return (
    <section
      id="impact"
      className="bg-[#121010] text-[#F5EBDD] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl space-y-20">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-8 border-b border-[#F5EBDD]/20">
          <div>
            <p className="font-serif italic text-lg text-[#D9AAA5] mb-3 flex items-center gap-2">
              <FourPointStar className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? '04 / Making an Impact'
                  : '04 / Dấu ấn con số'}
              </span>
            </p>
            <h2
              className="font-serif leading-[1.03] text-[#F5EBDD]"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.4rem)' }}
            >
              {lang === 'en' ? (
                <>
                  Every number{' '}
                  <em className="italic font-medium text-[#D9AAA5]">
                    tells a story.
                  </em>
                </>
              ) : (
                <>
                  Mỗi con số{' '}
                  <em className="italic font-medium text-[#D9AAA5]">
                    kể một câu chuyện.
                  </em>
                </>
              )}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setReplayKey((k) => k + 1)}
            className="inline-flex items-center gap-2 self-start sm:self-auto rounded-full border border-[#F5EBDD]/30 px-4 py-2 text-xs font-medium text-[#FFF5E8] hover:bg-[#800000] hover:border-[#800000] transition-colors cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Replay counters' : 'Đếm lại'}</span>
          </button>
        </div>

        {/* 01 & 02: 200+ Globe + 50+ Stage Formation */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center pb-16 border-b border-[#F5EBDD]/16">
          <div className="space-y-6">
            <p className="font-serif italic text-6xl sm:text-7xl text-[#FFF5E8] leading-none">
              <CountUp target={200} suffix="+" triggerKey={replayKey} />
            </p>
            <div className="space-y-2 max-w-md">
              <p className="text-lg font-medium text-[#F5EBDD]">
                {lang === 'en'
                  ? 'Candidates contacted for Global Talent opportunities through AIESEC.'
                  : 'Ứng viên được tiếp cận cho cơ hội Global Talent tại AIESEC.'}
              </p>
              <p className="text-xs text-[#D9AAA5]">
                {lang === 'en'
                  ? 'Individual outreach · AIESEC in Vietnam (FHN Branch). Globe is an artistic metaphor.'
                  : 'Đóng góp cá nhân · AIESEC Việt Nam (Chi nhánh FHN). Quả địa cầu mang tính biểu tượng.'}
              </p>
            </div>
            <AchievementGlobe lang={lang} motionPaused={motionPaused} />
          </div>

          <div className="space-y-6 lg:border-l lg:border-[#F5EBDD]/16 lg:pl-14">
            <p className="font-serif italic text-6xl sm:text-7xl text-[#FFF5E8] leading-none">
              <CountUp target={50} suffix="+" triggerKey={replayKey} />
            </p>
            <div className="space-y-2 max-w-md">
              <p className="text-lg font-medium text-[#F5EBDD]">
                {lang === 'en'
                  ? 'Members led across performance, communications, design, finance, and event operations.'
                  : 'Thành viên được dẫn dắt thuộc các ban biểu diễn, truyền thông, thiết kế, tài chính và sự kiện.'}
              </p>
              <p className="text-xs text-[#D9AAA5]">
                {lang === 'en'
                  ? 'President · CDT — CSP Dance Team (2023–2024)'
                  : 'Chủ tịch · CDT — CSP Dance Team (2023–2024)'}
              </p>
            </div>
            <DanceFormation lang={lang} />
          </div>
        </div>

        {/* 03: ~400M VND Concentric Ribbons */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center pb-16 border-b border-[#F5EBDD]/16">
          <div className="lg:col-span-5">
            <SponsorshipVisualization lang={lang} />
          </div>
          <div className="lg:col-span-7 space-y-4">
            <p className="font-serif italic text-5xl sm:text-7xl text-[#FFF5E8] leading-none">
              <CountUp
                target={400}
                prefix="~"
                suffix="M VND"
                triggerKey={replayKey}
              />
            </p>
            <p className="text-lg sm:text-xl font-medium text-[#F5EBDD] max-w-xl">
              {lang === 'en'
                ? 'Contributed to a team effort that secured nearly VND 400 million in sponsorship.'
                : 'Đóng góp vào nỗ lực tập thể huy động gần 400 triệu đồng tài trợ.'}
            </p>
            <p className="text-xs text-[#D9AAA5] max-w-lg">
              {lang === 'en'
                ? 'Collective team achievement · External Relations Team Member, HBDC (2023–2024). Move your cursor across the ribbons to ripple.'
                : 'Thành tích tập thể · Ban Đối ngoại HBDC (2023–2024). Di chuột qua các vòng lụa để tạo gợn sóng.'}
            </p>
          </div>
        </div>

        {/* 04 & 05: 2 Major Events Tickets + 1 Creative Project Film Reel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="flex items-baseline gap-5">
              <p className="font-serif italic text-6xl sm:text-7xl text-[#FFF5E8] leading-none">
                <CountUp target={2} triggerKey={replayKey} />
              </p>
              <div>
                <p className="text-lg font-medium text-[#F5EBDD]">
                  {lang === 'en' ? 'Major Events Directed' : 'Sự kiện lớn đã điều phối'}
                </p>
                <p className="text-xs text-[#D9AAA5]">
                  {lang === 'en'
                    ? 'Click each vintage ticket to inspect details'
                    : 'Nhấn vào từng tấm vé để xem chi tiết'}
                </p>
              </div>
            </div>
            <InteractiveTickets lang={lang} />
          </div>

          <div className="lg:col-span-5 space-y-5">
            <div className="flex items-baseline gap-5">
              <p className="font-serif italic text-6xl sm:text-7xl text-[#FFF5E8] leading-none">
                <CountUp target={1} triggerKey={replayKey} />
              </p>
              <div>
                <p className="text-lg font-medium text-[#F5EBDD]">
                  {lang === 'en' ? 'Creative Project Directed' : 'Dự án sáng tạo đã điều phối'}
                </p>
                <p className="text-xs text-[#D9AAA5]">
                  CDT — CSP Dance Team
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setReelOpen((v) => !v)}
              data-cursor="Explore"
              className="w-full flex items-center justify-between gap-4 border border-[#F5EBDD]/25 bg-[#211919] px-5 py-4 text-left hover:border-[#D9AAA5] transition-colors cursor-pointer"
            >
              <span className="flex items-center gap-3">
                <Film className={`h-5 w-5 text-[#D9AAA5] ${reelOpen ? 'rotate-90' : ''} transition-transform duration-500`} />
                <span className="font-serif italic text-lg text-[#FFF5E8]">
                  {reelOpen
                    ? lang === 'en'
                      ? 'Hide filmstrip'
                      : 'Thu gọn dải phim'
                    : lang === 'en'
                    ? 'Unfold the film reel'
                    : 'Mở cuộn phim dự án'}
                </span>
              </span>
              <span className="text-xs text-[#D9AAA5]">{reelOpen ? '−' : '+'}</span>
            </button>

            {reelOpen && (
              <div className="bg-[#0b0909] border border-[#F5EBDD]/20 p-3 space-y-3">
                <div aria-hidden="true" className="film-sprockets h-2.5 w-full opacity-60" />
                <div className="grid grid-cols-2 gap-3">
                  <img
                    src={mediaConfig.cdtStagePhoto}
                    alt={mediaConfig.cdtStagePhotoAlt[lang]}
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                  <img
                    src={mediaConfig.cdtArtwork}
                    alt={mediaConfig.cdtArtworkAlt[lang]}
                    loading="lazy"
                    className="aspect-square w-full object-cover"
                  />
                </div>
                <a
                  href={mediaConfig.cdtYouTubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs font-medium text-[#D9AAA5] pt-1"
                >
                  <span>{lang === 'en' ? 'Watch on YouTube' : 'Xem trên YouTube'}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <div aria-hidden="true" className="film-sprockets h-2.5 w-full opacity-60" />
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
