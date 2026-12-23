import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { Language } from '../data/portfolioData';
import { getTranslation } from '../data/translations';
import { FourPointStar } from './RibbonMotifs';

interface NavbarProps {
  lang: Language;
  onToggleLang: (next: Language) => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
}

export function Navbar({
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  isMusicPlaying,
  onToggleMusic,
}: NavbarProps) {
  const t = getTranslation(lang);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const navItems = [
    { href: '#education', label: lang === 'en' ? 'Education' : 'Học vấn' },
    { href: '#experience', label: lang === 'en' ? 'Experience' : 'Kinh nghiệm' },
    { href: '#projects', label: lang === 'en' ? 'Projects' : 'Dự án' },
    { href: '#skills', label: lang === 'en' ? 'Skills' : 'Kỹ năng' },
    { href: '#dance', label: lang === 'en' ? 'Dance' : 'Nhảy múa' },
  ];

  return (
    <>
      <header
        className={`no-print fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-[var(--nav-bg)] backdrop-blur-md border-[var(--nav-rule)]'
            : 'bg-transparent border-[var(--nav-rule)]'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <a
            href="#home"
            className="flex items-center gap-3 whitespace-nowrap shrink-0 text-[var(--nav-text)]"
          >
            <span
              aria-hidden="true"
              className="hidden sm:flex h-10 w-7 -mt-3 items-center justify-center bg-[#F5EBDD] text-[#800000] dark:bg-[#F5EBDD] dark:text-[#650000] shadow-sm"
              style={{
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 50% 78%, 0 100%)',
              }}
            >
              <FourPointStar className="h-3 w-3 -mt-1" />
            </span>
            <span className="font-serif italic text-xl sm:text-2xl font-medium">
              Bạch Dương.
            </span>
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-6 lg:gap-7 text-[13px] font-medium text-[var(--nav-text)]/90"
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="editorial-link hover:text-[var(--nav-text)] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? t.nav.themeLight : t.nav.themeDark}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--nav-rule)] text-[var(--nav-text)] hover:bg-[var(--nav-text)]/10 transition-colors cursor-pointer shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <button
              type="button"
              onClick={onToggleMusic}
              aria-label={isMusicPlaying ? t.nav.musicPause : t.nav.musicPlay}
              aria-pressed={isMusicPlaying}
              className={`inline-flex h-9 w-9 items-center justify-center rounded-full border transition-colors cursor-pointer shrink-0 ${
                isMusicPlaying
                  ? 'border-[var(--nav-cta-bg)] bg-[var(--nav-cta-bg)] text-[var(--nav-cta-text)]'
                  : 'border-[var(--nav-rule)] text-[var(--nav-text)] hover:bg-[var(--nav-text)]/10'
              }`}
            >
              {isMusicPlaying ? (
                <Volume2 className="h-4 w-4" />
              ) : (
                <VolumeX className="h-4 w-4" />
              )}
            </button>

            <div
              role="group"
              aria-label={t.nav.langSwitch}
              className="hidden sm:flex items-center rounded-full border border-[var(--nav-rule)] p-0.5 text-xs font-medium"
            >
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'en'
                    ? 'bg-[var(--nav-cta-bg)] text-[var(--nav-cta-text)]'
                    : 'text-[var(--nav-text)]/80 hover:text-[var(--nav-text)]'
                }`}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => onToggleLang('vi')}
                className={`rounded-full px-2.5 py-1 transition-colors cursor-pointer whitespace-nowrap ${
                  lang === 'vi'
                    ? 'bg-[var(--nav-cta-bg)] text-[var(--nav-cta-text)]'
                    : 'text-[var(--nav-text)]/80 hover:text-[var(--nav-text)]'
                }`}
              >
                VI
              </button>
            </div>

            <a
              href="#contact"
              className="hidden lg:inline-flex items-center gap-1.5 rounded-full bg-[var(--nav-cta-bg)] text-[var(--nav-cta-text)] hover:opacity-90 px-4 py-2 text-xs font-semibold transition-opacity whitespace-nowrap shrink-0"
            >
              <span>{lang === 'en' ? 'Contact' : 'Liên hệ'}</span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--nav-rule)] text-[var(--nav-text)] cursor-pointer shrink-0"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="no-print fixed inset-0 top-16 z-30 flex flex-col justify-between theatre-maroon text-[#F5EBDD] px-6 py-8 md:hidden overflow-y-auto"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-5">
              {[...navItems, { href: '#contact', label: lang === 'en' ? 'Contact' : 'Liên hệ' }].map(
                (item, idx) => (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline justify-between border-b border-[#F5EBDD]/20 pb-4 font-serif italic text-3xl text-[#F5EBDD]"
                  >
                    <span>{item.label}</span>
                    <span className="font-sans not-italic text-xs tabular-nums text-[#D9AAA5]">
                      0{idx + 1}
                    </span>
                  </a>
                )
              )}
            </nav>

            <div className="flex items-center justify-between pt-6 border-t border-[#F5EBDD]/20">
              <div className="flex items-center rounded-full border border-[#F5EBDD]/30 p-0.5 text-xs font-medium">
                <button
                  type="button"
                  onClick={() => onToggleLang('en')}
                  className={`rounded-full px-3.5 py-2 cursor-pointer ${
                    lang === 'en' ? 'bg-[#FFF5E8] text-[#650000]' : 'text-[#F5EBDD]'
                  }`}
                >
                  EN
                </button>
                <button
                  type="button"
                  onClick={() => onToggleLang('vi')}
                  className={`rounded-full px-3.5 py-2 cursor-pointer ${
                    lang === 'vi' ? 'bg-[#FFF5E8] text-[#650000]' : 'text-[#F5EBDD]'
                  }`}
                >
                  VI
                </button>
              </div>
              <a
                href="#contact"
                onClick={() => setMobileOpen(false)}
                className="rounded-full bg-[#FFF5E8] text-[#650000] px-5 py-2.5 text-xs font-semibold"
              >
                {lang === 'en' ? 'Contact' : 'Liên hệ'} ↗
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
