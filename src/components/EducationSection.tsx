import { motion, useReducedMotion } from 'framer-motion';
import { education, Language } from '../data/portfolioData';
import { FourPointStar } from './RibbonMotifs';

interface EducationSectionProps {
  lang: Language;
}

/**
 * Strictly academic Education section — ZERO clubs, volunteering, or extracurriculars.
 */
export function EducationSection({ lang }: EducationSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="education"
      className="bg-[var(--bg-education)] ivory-texture text-[#211919] py-24 sm:py-32 px-5 sm:px-8 lg:px-12 border-t border-[#800000]/18"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-5">
            <p className="font-serif italic text-lg text-[#800000] mb-3 flex items-center gap-2">
              <FourPointStar className="h-3.5 w-3.5" />
              <span>
                {lang === 'en' ? '02 / The Foundation' : '02 / Nền tảng học vấn'}
              </span>
            </p>
            <h2
              className="font-serif leading-[1.04] text-[#800000]"
              style={{ fontSize: 'clamp(2.4rem, 4.8vw, 4.2rem)' }}
            >
              {lang === 'en' ? (
                <>
                  Where I{' '}
                  <em className="italic font-medium">Learn.</em>
                </>
              ) : (
                <>
                  Hành trình{' '}
                  <em className="italic font-medium">học vấn.</em>
                </>
              )}
            </h2>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#800000]/20 border-y border-[#800000]/20">
            {education.map((edu, idx) => (
              <motion.article
                key={edu.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: idx * 0.1 }}
                className="py-10 grid grid-cols-1 sm:grid-cols-12 gap-4 sm:gap-8 items-baseline"
              >
                <div className="sm:col-span-4 space-y-1">
                  <p className="font-serif italic text-2xl sm:text-3xl text-[#800000] tabular-nums">
                    {edu.period[lang]}
                  </p>
                  <p className="text-xs text-[#5A3737]">{edu.location[lang]}</p>
                </div>

                <div className="sm:col-span-8 space-y-2.5">
                  <h3 className="font-serif text-2xl sm:text-[28px] text-[#211919] leading-snug">
                    {edu.institution[lang]}
                  </h3>
                  <p className="text-[16px] leading-[1.68] text-[#211919]">
                    {edu.program[lang]}
                  </p>
                  {edu.detail && (
                    <p className="text-sm text-[#5A3737]">{edu.detail[lang]}</p>
                  )}
                  {edu.gpa && (
                    <p className="pt-1 font-serif italic text-xl text-[#800000] tabular-nums">
                      GPA: {edu.gpa}
                    </p>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
