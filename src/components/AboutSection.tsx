import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { mediaConfig } from '../data/mediaConfig';
import { Language, personalInfo, pillars } from '../data/portfolioData';
import { DraggablePolaroid } from './DraggablePolaroid';
import { FourPointStar, JournalRibbonDivider, MaskingTape } from './RibbonMotifs';

gsap.registerPlugin(ScrollTrigger);

interface AboutSectionProps {
  lang: Language;
}

export function AboutSection({ lang }: AboutSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const maskRef = useRef<HTMLDivElement>(null);

  // Scrubbed curtain image reveal tied to scroll position
  useEffect(() => {
    const maskEl = maskRef.current;
    const secEl = sectionRef.current;
    if (!maskEl || !secEl) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        maskEl,
        { clipPath: 'inset(14% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          ease: 'none',
          scrollTrigger: {
            trigger: secEl,
            start: 'top 78%',
            end: 'top 20%',
            scrub: 0.6,
          },
        }
      );
    }, secEl);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[var(--bg-about)] ivory-texture text-[#211919] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="pointer-events-none absolute top-14 left-0 right-0 opacity-60">
        <JournalRibbonDivider strokeColor="#800000" className="h-24" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left: Editorial headline + curtain-revealed draggable Polaroid */}
        <div className="lg:col-span-5">
          <p className="font-serif italic text-lg text-[#800000] mb-3 flex items-center gap-2">
            <FourPointStar className="h-3.5 w-3.5" />
            <span>
              {lang === 'en'
                ? '01 / Behind the Movement'
                : '01 / Phía sau chuyển động'}
            </span>
          </p>
          <h2
            className="font-serif leading-[1.04] text-[#800000]"
            style={{ fontSize: 'clamp(2.4rem, 5vw, 4.4rem)' }}
          >
            <span className="block font-normal">
              {lang === 'en' ? 'A little more' : 'Đôi điều'}
            </span>
            <span className="block italic font-medium">
              {lang === 'en' ? 'about me.' : 'về mình.'}
            </span>
          </h2>

          <div ref={maskRef} className="mt-12 flex justify-center sm:justify-start pb-8">
            <DraggablePolaroid
              initialRotate={-2.5}
              caption={
                lang === 'en' ? 'Click to flip · Drag to move' : 'Nhấn để lật · Kéo di chuyển'
              }
              backContent={{
                date: lang === 'en' ? 'Foreign Trade University' : 'Đại học Ngoại Thương',
                title: lang === 'en' ? 'Where both sides meet' : 'Điểm giao thoa hai bản sắc',
                note:
                  lang === 'en'
                    ? 'Business in mind. Art at heart. Rhythm in everything. Combining International Business studies with Hip-hop, Contemporary Dance, and team leadership.'
                    : 'Tư duy kinh doanh. Tâm hồn nghệ sĩ. Nhịp điệu trong mọi điều. Kết hợp học tập QTKD Quốc tế với Hip-hop, Múa đương đại và lãnh đạo đội ngũ.',
                tag: lang === 'en' ? 'Hanoi, Vietnam' : 'Hà Nội, Việt Nam',
              }}
              className="w-64 sm:w-72"
            >
              <MaskingTape className="absolute -top-3 left-8 -rotate-6" />
              <div className="aspect-[3/4] overflow-hidden bg-[#F5EBDD]">
                <img
                  src={mediaConfig.heroPortrait}
                  alt={mediaConfig.heroPortraitAlt[lang]}
                  draggable={false}
                  loading="lazy"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </DraggablePolaroid>
          </div>
        </div>

        {/* Right: Readable Playfair quote + Be Vietnam Pro prose + pillars */}
        <div className="lg:col-span-7 lg:pt-8 space-y-6 text-[17px] sm:text-[18px] leading-[1.78] text-[#211919] max-w-[62ch]">
          <p className="font-serif italic text-2xl sm:text-[31px] leading-[1.4] text-[#800000]">
            {lang === 'en'
              ? '“Before I learned how to build a business strategy, I learned how to move in sync with others.”'
              : '“Trước khi học cách xây dựng một chiến lược kinh doanh, mình học cách chuyển động đồng điệu cùng người khác.”'}
          </p>

          {lang === 'en' ? (
            <>
              <p>
                As a dancer and former president of a student dance team, I
                learned that bringing a performance to life takes much more than{' '}
                <em className="font-serif italic text-[#800000]">creativity</em>.
                It takes communication, discipline, trust, and the patience to
                bring different people together around a shared vision.
              </p>
              <p>
                Today, studying International Business Administration at Foreign
                Trade University, I bring those same instincts into{' '}
                <em className="font-serif italic text-[#800000]">
                  marketing, partnerships, customer relations, and leadership.
                </em>
              </p>
            </>
          ) : (
            <>
              <p>
                Là một vũ công và cựu chủ tịch đội nhảy, mình nhận ra để một
                tiết mục chạm tới khán giả cần nhiều hơn sự{' '}
                <em className="font-serif italic text-[#800000]">sáng tạo</em>.
                Đó là sự giao tiếp rõ ràng, kỷ luật, niềm tin và khả năng kết
                nối nhiều cá tính về chung một tầm nhìn.
              </p>
              <p>
                Hiện tại, tại Đại học Ngoại Thương, mình mang những bài học ấy
                vào{' '}
                <em className="font-serif italic text-[#800000]">
                  marketing, đối ngoại, quan hệ khách hàng và dẫn dắt đội ngũ.
                </em>
              </p>
            </>
          )}

          <p className="text-sm text-[#5A3737] pt-3 border-t border-[#800000]/18">
            {personalInfo.targetRoles[lang].join(' · ')}
          </p>

          <div className="pt-8 space-y-6">
            {pillars.map((pillar, idx) => (
              <div
                key={pillar.index}
                className={`border-t border-[#800000]/18 pt-5 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-5 items-baseline ${
                  idx === 1 ? 'sm:pl-8' : idx === 2 ? 'sm:pl-14' : ''
                }`}
              >
                <span className="sm:col-span-2 font-serif italic text-xl text-[#800000]">
                  {pillar.index}.
                </span>
                <h3 className="sm:col-span-4 font-serif text-xl font-medium text-[#211919]">
                  {pillar.title[lang]}
                </h3>
                <p className="sm:col-span-6 text-sm leading-[1.68] text-[#5A3737]">
                  {pillar.description[lang]}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
