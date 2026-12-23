import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { mediaConfig } from '../data/mediaConfig';
import { Language } from '../data/portfolioData';
import { DraggablePolaroid } from './DraggablePolaroid';
import { FourPointStar, HeroCurtainRibbon, MaskingTape } from './RibbonMotifs';

interface HeroSectionProps {
  lang: Language;
}

export function HeroSection({ lang }: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center pt-24 pb-20 lg:py-24 overflow-hidden bg-[var(--bg-hero)] text-[var(--text-hero)] dark:theatre-maroon"
    >
      {/* Velvet maroon theatre curtains & silk ribbon */}
      <HeroCurtainRibbon className="absolute inset-0 h-full w-full opacity-90 dark:opacity-100" />

      {/* Opening Spotlight Sweep (< 1.8s) */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.7 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 46% 52% at 68% 46%, rgba(255, 245, 232, 0.14) 0%, transparent 72%)',
          }}
        />
      )}

      <div className="relative z-10 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 items-center gap-14 lg:gap-8">
        {/* LEFT COLUMN: Opening magazine cover typography */}
        <div className="lg:col-span-7 flex flex-col items-start">
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="text-xs font-semibold tracking-wide text-[#650000] dark:text-[#D9AAA5] flex items-center gap-2 mb-5"
          >
            <span className="h-2 w-2 rounded-full bg-[#800000] dark:bg-[#FFF5E8] animate-pulse" />
            <span>
              {lang === 'en'
                ? 'Open to Internship Opportunities'
                : 'Sẵn sàng cho cơ hội thực tập'}
            </span>
          </motion.p>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="font-serif italic text-xl sm:text-2xl text-[var(--text-hero-accent)] mb-2"
          >
            {lang === 'en' ? "Hello, I'm" : 'Xin chào, mình là'}
          </motion.p>

          <motion.h1
            initial={
              prefersReducedMotion
                ? false
                : { clipPath: 'inset(0 0 100% 0)', y: 18 }
            }
            animate={{ clipPath: 'inset(0 0 0% 0)', y: 0 }}
            transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="group font-serif leading-[1.03] tracking-[-0.015em] text-[var(--text-hero)] relative cursor-default"
            style={{ fontSize: 'clamp(3rem, 7.6vw, 7.2rem)' }}
          >
            <span className="block font-normal">Đinh Thị</span>
            <span className="relative inline-block italic font-medium text-[#650000] dark:text-[#D9AAA5] pr-2">
              Bạch Dương.
              <svg
                aria-hidden="true"
                viewBox="0 0 360 18"
                fill="none"
                className="absolute left-0 -bottom-2 w-full h-3.5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
              >
                <path
                  d="M4 10 C110 2 240 16 356 8"
                  stroke="currentColor"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </motion.h1>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28 }}
            className="mt-7 space-y-1 text-base sm:text-lg text-[var(--text-hero-sub)]"
          >
            <p className="font-medium">
              {lang === 'en'
                ? 'International Business Administration Student'
                : 'Sinh viên Quản trị Kinh doanh Quốc tế'}
            </p>
            <p className="text-[var(--text-hero-accent)] text-sm sm:text-base">
              {lang === 'en'
                ? 'Foreign Trade University · High Quality Program'
                : 'Đại học Ngoại Thương · Chương trình Chất lượng cao'}
            </p>
            <p className="text-xs sm:text-sm text-[var(--text-hero-accent)] pt-1">
              {lang === 'en'
                ? 'Marketing · Business Development · Creative Leadership'
                : 'Marketing · Phát triển Kinh doanh · Lãnh đạo Sáng tạo'}
            </p>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.36 }}
            className="mt-6 font-serif italic text-xl sm:text-2xl leading-[1.42] text-[var(--text-hero)]"
          >
            {lang === 'en' ? (
              <>
                “Business in mind. Art at heart.{' '}
                <span className="text-[#650000] dark:text-[#D9AAA5]">
                  Rhythm in everything.”
                </span>
              </>
            ) : (
              <>
                “Tư duy kinh doanh. Tâm hồn nghệ sĩ.{' '}
                <span className="text-[#650000] dark:text-[#D9AAA5]">
                  Nhịp điệu trong mọi điều.”
                </span>
              </>
            )}
          </motion.p>

          {/* CV Download lives EXCLUSIVELY in the Hero section */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.44 }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <a
              href="#about"
              data-cursor="Explore"
              className="inline-flex items-center gap-2 rounded-full bg-[#800000] text-[#FFF5E8] dark:bg-[#FFF5E8] dark:text-[#650000] hover:scale-[1.02] px-7 py-3.5 text-sm font-semibold transition-transform shadow-md whitespace-nowrap"
            >
              <span>
                {lang === 'en' ? 'Explore My Journey' : 'Khám phá Hành trình'}
              </span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </motion.div>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-10 font-serif italic text-xs sm:text-sm text-[var(--text-hero-accent)] flex items-center gap-2"
          >
            <FourPointStar className="h-3 w-3" />
            <span>
              {lang === 'en'
                ? 'Scroll to begin the performance.'
                : 'Cuộn xuống để mở màn trình diễn.'}
            </span>
          </motion.p>
        </div>

        {/* RIGHT COLUMN: Draggable & Flippable Vintage Polaroids */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-5 relative flex items-center justify-center lg:justify-end min-h-[420px] sm:min-h-[500px]"
        >
          <DraggablePolaroid
            initialRotate={-6}
            caption="CDT, 2023–2024"
            resetLabel={lang === 'en' ? 'Reset photo' : 'Đặt lại ảnh'}
            flipLabel={lang === 'en' ? 'Flip photo' : 'Lật ảnh'}
            backContent={{
              date: '2023 – 2024',
              title: lang === 'en' ? 'CDT — CSP Dance Team' : 'CDT — CSP Dance Team',
              note:
                lang === 'en'
                  ? 'Stage frame from the creative project directed during my term as President leading 50+ members.'
                  : 'Khung hình sân khấu từ dự án sáng tạo điều phối trong nhiệm kỳ Chủ tịch hơn 50 thành viên.',
              tag: lang === 'en' ? 'President · Verified' : 'Chủ tịch · Xác thực',
            }}
            className="absolute left-2 sm:left-6 lg:-left-6 bottom-6 w-40 sm:w-48"
          >
            <div className="aspect-square overflow-hidden bg-[#F5EBDD]">
              <img
                src={mediaConfig.cdtStagePhoto}
                alt={mediaConfig.cdtStagePhotoAlt[lang]}
                draggable={false}
                className="h-full w-full object-cover"
              />
            </div>
          </DraggablePolaroid>

          <DraggablePolaroid
            initialRotate={3}
            caption={
              lang === 'en'
                ? 'Bạch Dương, in motion.'
                : 'Bạch Dương, đang chuyển động.'
            }
            resetLabel={lang === 'en' ? 'Reset photo' : 'Đặt lại ảnh'}
            flipLabel={lang === 'en' ? 'Flip photo' : 'Lật ảnh'}
            backContent={{
              date: lang === 'en' ? 'Hanoi, Vietnam' : 'Hà Nội, Việt Nam',
              title: lang === 'en' ? 'Business & Movement' : 'Kinh doanh & Chuyển động',
              note:
                lang === 'en'
                  ? 'Second-year IBA student (High Quality Program taught in English) at Foreign Trade University. English C1 · Vietnamese Native.'
                  : 'Sinh viên năm hai ngành QTKD Quốc tế (CLC giảng dạy bằng tiếng Anh), Đại học Ngoại Thương. Tiếng Anh C1 · Tiếng Việt bản ngữ.',
              tag: lang === 'en' ? 'Click or drag' : 'Nhấn để lật / kéo',
            }}
            className="w-[265px] sm:w-[330px] lg:w-[355px]"
          >
            <MaskingTape className="absolute -top-3 left-1/2 -translate-x-1/2 -rotate-3" />
            <div className="aspect-[3/4] overflow-hidden bg-[#F5EBDD]">
              <img
                src={mediaConfig.heroPortrait}
                alt={mediaConfig.heroPortraitAlt[lang]}
                draggable={false}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <FourPointStar className="absolute bottom-3.5 right-4 h-3.5 w-3.5 text-[#800000]" />
          </DraggablePolaroid>
        </motion.div>
      </div>

      {/* Gentle theatre curtain curve into the Warm Ivory About section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-px left-0 right-0 w-full leading-none"
      >
        <svg
          viewBox="0 0 1440 68"
          fill="none"
          preserveAspectRatio="none"
          className="block w-full h-10 sm:h-14"
        >
          <path
            d="M0 30 C360 72 720 0 1080 42 C1260 62 1380 46 1440 34 L1440 68 L0 68 Z"
            fill="var(--bg-about)"
          />
        </svg>
      </div>
    </section>
  );
}
