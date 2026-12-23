import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { mediaConfig } from '../data/mediaConfig';
import { experiences, Language } from '../data/portfolioData';
import { ProjectCaseStudy, projects } from '../data/projects';
import { FourPointStar, MaskingTape } from './RibbonMotifs';

gsap.registerPlugin(ScrollTrigger);

interface ExperienceSectionProps {
  lang: Language;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

/**
 * Strictly extracurricular & professional Experience timeline on deep #650000 / #800000 maroon.
 * ZERO schools, universities, degrees, or academic grades appear here.
 */
export function ExperienceSection({
  lang,
  onSelectProject,
}: ExperienceSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const spineRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const spine = spineRef.current;
    const sec = sectionRef.current;
    if (!spine || !sec) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const length = spine.getTotalLength();

    if (prefersReduced) {
      spine.style.strokeDasharray = `${length}`;
      spine.style.strokeDashoffset = '0';
      return;
    }

    spine.style.strokeDasharray = `${length}`;
    spine.style.strokeDashoffset = `${length}`;

    const ctx = gsap.context(() => {
      gsap.to(spine, {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: sec,
          start: 'top 65%',
          end: 'bottom 75%',
          scrub: 0.5,
        },
      });
    }, sec);

    return () => ctx.revert();
  }, []);

  const openProject = (id?: string) => {
    if (!id) return;
    const match = projects.find((p) => p.id === id);
    if (match) onSelectProject(match);
  };

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="theatre-maroon-deep relative text-[#F5EBDD] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
        {/* Sticky storytelling left column */}
        <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-8">
          <div>
            <p className="font-serif italic text-lg text-[#D9AAA5] mb-3 flex items-center gap-2">
              <FourPointStar className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? '03 / Taking the Lead'
                  : '03 / Hành trình dẫn dắt'}
              </span>
            </p>
            <h2
              className="font-serif leading-[1.04] text-[#F5EBDD]"
              style={{ fontSize: 'clamp(2.3rem, 4.4vw, 3.8rem)' }}
            >
              {lang === 'en' ? (
                <>
                  Beyond the{' '}
                  <em className="italic font-medium text-[#D9AAA5]">
                    Classroom.
                  </em>
                </>
              ) : (
                <>
                  Kinh nghiệm &amp;{' '}
                  <em className="italic font-medium text-[#D9AAA5]">
                    Hoạt động ngoại khóa.
                  </em>
                </>
              )}
            </h2>
          </div>

          <figure className="polaroid-frame-sm hidden lg:block w-60 -rotate-2">
            <MaskingTape className="absolute -top-3 left-1/2 -translate-x-1/2 rotate-2 h-5 w-20" />
            <div className="aspect-square overflow-hidden bg-[#F5EBDD]">
              <img
                src={mediaConfig.cdtStagePhoto}
                alt={mediaConfig.cdtStagePhotoAlt[lang]}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="font-serif italic text-xs text-[#800000] text-center mt-2">
              CDT Presidency, 2023–2024
            </figcaption>
          </figure>
        </div>

        {/* Right scrolling timeline with scrubbed silk ribbon spine */}
        <div className="lg:col-span-8 relative pl-10 sm:pl-14">
          <svg
            aria-hidden="true"
            viewBox="0 0 24 1000"
            preserveAspectRatio="none"
            className="pointer-events-none absolute left-0 top-2 bottom-2 w-6 h-full"
          >
            <path
              ref={spineRef}
              d="M12 0 C22 140 2 280 12 420 C22 560 2 700 12 840 C18 920 12 970 12 1000"
              fill="none"
              stroke="#D9AAA5"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </svg>

          <div className="space-y-12">
            {experiences.map((exp) => (
              <article
                key={exp.id}
                className="relative border-b border-[#F5EBDD]/20 pb-12 last:border-b-0 last:pb-0"
              >
                <span
                  aria-hidden="true"
                  className="absolute -left-[35px] sm:-left-[51px] top-2.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#650000] border border-[#F5EBDD] text-[#F5EBDD]"
                >
                  <FourPointStar className="h-2.5 w-2.5" />
                </span>

                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <p className="font-serif italic text-2xl sm:text-3xl text-[#D9AAA5] tabular-nums">
                    {exp.period[lang]}
                  </p>
                  {exp.metric && (
                    <span className="text-xs font-semibold text-[#FFF5E8]">
                      {exp.metric[lang]}
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-2xl sm:text-[30px] text-[#F5EBDD] leading-snug">
                  {exp.organization}
                </h3>
                <p className="mt-1 text-sm sm:text-base font-medium text-[#D9AAA5]">
                  {exp.role[lang]}
                </p>

                <ul className="mt-4 space-y-2.5 text-[15px] leading-[1.7] text-[#F5EBDD]/90 max-w-2xl">
                  {exp.highlights[lang].map((line, i) => (
                    <li key={i} className="flex gap-3">
                      <span aria-hidden="true" className="text-[#D9AAA5]">
                        —
                      </span>
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                {exp.relatedProjectId && (
                  <button
                    type="button"
                    onClick={() => openProject(exp.relatedProjectId)}
                    className="editorial-link mt-5 text-xs font-semibold text-[#FFF5E8] cursor-pointer"
                  >
                    <span>
                      {lang === 'en' ? 'View related project' : 'Xem dự án liên quan'}
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
