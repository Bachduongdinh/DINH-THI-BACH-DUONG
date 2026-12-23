import { PointerEvent, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Play } from 'lucide-react';
import { Language } from '../data/portfolioData';
import {
  ProjectCaseStudy,
  ProjectCategory,
  projectCategories,
  projects,
} from '../data/projects';
import { FourPointStar } from './RibbonMotifs';

interface ProjectsSectionProps {
  lang: Language;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

/**
 * Horizontal draggable, swipeable, keyboard-accessible project gallery
 * staged on Soft Black (#121010) in dark mode for cinematic balance with #800000 Maroon.
 */
export function ProjectsSection({
  lang,
  onSelectProject,
}: ProjectsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef({ active: false, startX: 0, scrollLeft: 0 });

  const filtered = useMemo(() => {
    if (activeCategory === 'All') return projects;
    return projects.filter((p) => p.categories.includes(activeCategory));
  }, [activeCategory]);

  const getCategoryLabel = (id: Exclude<ProjectCategory, 'All'>) =>
    projectCategories.find((c) => c.id === id)?.label[lang] ?? id;

  const scrollByCard = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.min(460, el.clientWidth * 0.85);
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  };

  const onPointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button, a')) return;
    const el = trackRef.current;
    if (!el) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      scrollLeft: el.scrollLeft,
    };
  };

  const onPointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current.active || !trackRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    trackRef.current.scrollLeft = dragRef.current.scrollLeft - dx;
  };

  const onPointerUp = () => {
    dragRef.current.active = false;
  };

  return (
    <section
      id="projects"
      className="bg-[var(--bg-projects)] text-[var(--text-projects-primary)] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-8 border-b border-[var(--rule-black)]">
          <div>
            <p className="font-serif italic text-lg text-[#800000] dark:text-[#D9AAA5] mb-3 flex items-center gap-2">
              <FourPointStar className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? '05 / From Ideas to Reality'
                  : '05 / Dự án tiêu biểu'}
              </span>
            </p>
            <h2
              className="font-serif leading-[1.04]"
              style={{ fontSize: 'clamp(2.4rem, 5vw, 4.4rem)' }}
            >
              {lang === 'en' ? (
                <>
                  Things I&apos;ve{' '}
                  <em className="italic font-medium text-[#800000] dark:text-[#D9AAA5]">
                    brought to life.
                  </em>
                </>
              ) : (
                <>
                  Những dự án{' '}
                  <em className="italic font-medium text-[#800000] dark:text-[#D9AAA5]">
                    đã thực hiện.
                  </em>
                </>
              )}
            </h2>
          </div>

          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-6">
            <span className="text-xs text-[var(--text-projects-secondary)]">
              {lang === 'en' ? 'Drag to explore' : 'Kéo để khám phá'} →
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByCard(-1)}
                aria-label="Previous project slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--rule-black)] hover:border-[#800000] hover:bg-[#800000] hover:text-[#FFF5E8] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByCard(1)}
                aria-label="Next project slide"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--rule-black)] hover:border-[#800000] hover:bg-[#800000] hover:text-[#FFF5E8] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter projects"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 py-6"
        >
          {projectCategories.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setActiveCategory(cat.id);
                  if (trackRef.current) trackRef.current.scrollLeft = 0;
                }}
                className={`pb-1 text-sm font-medium border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
                  active
                    ? 'border-[#800000] dark:border-[#D9AAA5] text-[#800000] dark:text-[#FFF5E8]'
                    : 'border-transparent text-[var(--text-projects-secondary)] hover:text-[var(--text-projects-primary)]'
                }`}
              >
                {cat.label[lang]}
              </button>
            );
          })}
        </div>

        {/* Horizontal Snap Gallery */}
        <div
          ref={trackRef}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerLeave={onPointerUp}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') scrollByCard(1);
            if (e.key === 'ArrowLeft') scrollByCard(-1);
          }}
          tabIndex={0}
          aria-label="Horizontal project gallery"
          className="no-scrollbar flex gap-7 overflow-x-auto snap-x snap-mandatory pb-4 cursor-grab active:cursor-grabbing"
        >
          {filtered.map((proj) => (
            <article
              key={proj.id}
              className="snap-start shrink-0 w-[85vw] sm:w-[440px] lg:w-[480px] flex flex-col justify-between border border-[var(--rule-black)] bg-[#F5EBDD] text-[#211919] dark:bg-[#211919] dark:text-[#F5EBDD]"
            >
              <button
                type="button"
                onClick={() => onSelectProject(proj)}
                data-cursor="View"
                className="relative aspect-[16/10] w-full overflow-hidden text-left cursor-pointer group"
              >
                {proj.coverImage ? (
                  <img
                    src={proj.coverImage}
                    alt={proj.coverAlt?.[lang] ?? proj.title[lang]}
                    loading="lazy"
                    draggable={false}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                ) : (
                  <div className="theatre-maroon h-full w-full flex flex-col justify-between p-7 text-[#F5EBDD]">
                    <span className="text-xs text-[#D9AAA5]">
                      {proj.editorialTheme.eyebrow}
                    </span>
                    <span className="font-serif italic text-5xl sm:text-6xl leading-none">
                      {proj.editorialTheme.monogram}
                    </span>
                  </div>
                )}
              </button>

              <div className="p-7 flex flex-col flex-1 justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#5A3737] dark:text-[#D9AAA5] mb-3">
                    <span className="font-serif italic text-base text-[#800000] dark:text-[#FFF5E8]">
                      {proj.number}
                    </span>
                    <span>
                      {proj.categories.map(getCategoryLabel).join(' · ')}
                    </span>
                  </div>
                  <h3 className="font-serif text-2xl sm:text-[28px] leading-tight">
                    <button
                      type="button"
                      onClick={() => onSelectProject(proj)}
                      className="text-left hover:text-[#800000] dark:hover:text-[#D9AAA5] transition-colors cursor-pointer"
                    >
                      {proj.title[lang]}
                    </button>
                  </h3>
                  <p className="mt-1.5 text-xs font-semibold text-[#800000] dark:text-[#D9AAA5]">
                    {proj.organization} · {proj.role[lang]}
                  </p>
                  <p className="mt-3 text-sm leading-[1.7] text-[#3C2B2B] dark:text-[#F5EBDD]/85">
                    {proj.summary[lang]}
                  </p>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-[#800000]/15 dark:border-[#F5EBDD]/15">
                  <button
                    type="button"
                    onClick={() => onSelectProject(proj)}
                    className="editorial-link text-xs font-semibold text-[#800000] dark:text-[#FFF5E8] cursor-pointer"
                  >
                    <span>{lang === 'en' ? 'View the story' : 'Xem câu chuyện'}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>

                  {proj.links.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-medium text-[#800000] dark:text-[#D9AAA5]"
                    >
                      <Play className="h-3 w-3" />
                      <span>{link.label[lang]}</span>
                    </a>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
