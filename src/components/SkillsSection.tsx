import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { Language, skillCategories } from '../data/portfolioData';
import { FourPointStar } from './RibbonMotifs';

interface SkillsSectionProps {
  lang: Language;
}

/**
 * Chapter 06 — My Creative Toolkit.
 * Organized into expandable editorial categories grounded in verified experience.
 * (Zero arbitrary percentage bars; numbers live in dedicated Chapter 04.)
 */
export function SkillsSection({ lang }: SkillsSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [openId, setOpenId] = useState<string>('business');

  return (
    <section
      id="skills"
      className="bg-[var(--bg-skills)] text-[var(--text-projects-primary)] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[var(--rule-black)]"
    >
      <div className="mx-auto max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
          <div className="lg:col-span-6">
            <p className="font-serif italic text-lg text-[#800000] dark:text-[#D9AAA5] mb-3 flex items-center gap-2">
              <FourPointStar className="h-3.5 w-3.5" />
              <span>
                {lang === 'en'
                  ? '06 / My Creative Toolkit'
                  : '06 / Kỹ năng & công cụ'}
              </span>
            </p>
            <h2
              className="font-serif leading-[1.04]"
              style={{ fontSize: 'clamp(2.3rem, 4.6vw, 4rem)' }}
            >
              {lang === 'en' ? (
                <>
                  What I bring{' '}
                  <em className="italic font-medium text-[#800000] dark:text-[#D9AAA5]">
                    to the table.
                  </em>
                </>
              ) : (
                <>
                  Những giá trị{' '}
                  <em className="italic font-medium text-[#800000] dark:text-[#D9AAA5]">
                    mình mang theo.
                  </em>
                </>
              )}
            </h2>
          </div>
          <p className="lg:col-span-6 text-sm sm:text-base text-[var(--text-projects-secondary)] max-w-lg lg:justify-self-end">
            {lang === 'en'
              ? 'Capabilities demonstrated directly through real projects, leadership roles, and bilingual coursework.'
              : 'Những năng lực được kiểm chứng qua dự án thực tế, vai trò lãnh đạo và chương trình học bằng tiếng Anh.'}
          </p>
        </div>

        <div className="border-t border-[var(--rule-black)]">
          {skillCategories.map((category) => {
            const isOpen = openId === category.id;
            return (
              <div
                key={category.id}
                className="border-b border-[var(--rule-black)]"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? '' : category.id)}
                  aria-expanded={isOpen}
                  data-cursor="Explore"
                  className="w-full py-7 flex items-center justify-between gap-6 text-left group cursor-pointer"
                >
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-7">
                    <span className="font-serif italic text-xl text-[#800000] dark:text-[#D9AAA5] tabular-nums shrink-0">
                      {category.index} /
                    </span>
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl group-hover:text-[#800000] dark:group-hover:text-[#D9AAA5] transition-colors">
                        {category.title[lang]}
                      </h3>
                      <p className="mt-1 text-sm text-[var(--text-projects-secondary)]">
                        {category.subtitle[lang]}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--rule-black)] shrink-0">
                    {isOpen ? (
                      <Minus className="h-4 w-4" />
                    ) : (
                      <Plus className="h-4 w-4" />
                    )}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={
                        prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }
                      }
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={
                        prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }
                      }
                      transition={{ duration: 0.28 }}
                      className="overflow-hidden"
                    >
                      <ul className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-6 pb-8 sm:pl-16">
                        {category.items.map((skill) => (
                          <li
                            key={skill.name.en}
                            className="pt-3 border-t border-[var(--rule-black)]"
                          >
                            <p className="font-semibold text-[15px]">
                              {skill.name[lang]}
                            </p>
                            {skill.evidence && (
                              <p className="mt-1 text-xs leading-relaxed text-[var(--text-projects-secondary)]">
                                {skill.evidence[lang]}
                              </p>
                            )}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
