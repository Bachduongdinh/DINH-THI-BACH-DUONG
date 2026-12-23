import { useEffect, useState } from 'react';
import { CHAPTER_LIST } from '../data/choreographyData';
import { Language } from '../data/portfolioData';
import { FourPointStar } from './RibbonMotifs';

interface ChapterNavProps {
  lang: Language;
  isOnIvory: boolean;
}

export function ChapterNav({ lang, isOnIvory }: ChapterNavProps) {
  const [activeId, setActiveId] = useState('home');

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-28% 0px -42% 0px',
        threshold: [0.1, 0.3, 0.6],
      }
    );

    CHAPTER_LIST.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const inkClass = isOnIvory ? 'text-[#800000]' : 'text-[#F5EBDD]';
  const lineClass = isOnIvory ? 'bg-[#800000]/25' : 'bg-[#F5EBDD]/25';

  return (
    <nav
      aria-label="Chapter navigation"
      className="no-print hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
    >
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute right-[7px] top-2 bottom-2 w-px transition-colors duration-300 ${lineClass}`}
      />

      {CHAPTER_LIST.map((chapter) => {
        const isActive = activeId === chapter.id;
        return (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            aria-current={isActive ? 'location' : undefined}
            className="group relative flex items-center gap-2.5 text-right"
          >
            <span
              className={`font-serif italic text-[12px] transition-all duration-300 whitespace-nowrap ${inkClass} ${
                isActive
                  ? 'opacity-100 translate-x-0'
                  : 'opacity-0 translate-x-2 group-hover:opacity-90 group-hover:translate-x-0'
              }`}
            >
              <span className="not-italic text-[10px] opacity-75 mr-1.5 tabular-nums">
                {chapter.num}
              </span>
              {chapter.label[lang]}
            </span>

            <span className="relative z-10 flex h-4 w-4 items-center justify-center">
              {isActive ? (
                <FourPointStar
                  className={`h-3.5 w-3.5 transition-colors duration-300 ${inkClass}`}
                />
              ) : (
                <span
                  className={`h-2 w-2 rounded-full border transition-transform duration-200 group-hover:scale-125 ${
                    isOnIvory
                      ? 'border-[#800000] bg-[#F5EBDD]'
                      : 'border-[#F5EBDD] bg-[#800000]'
                  }`}
                />
              )}
            </span>
          </a>
        );
      })}
    </nav>
  );
}
