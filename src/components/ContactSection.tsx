import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { Language, personalInfo } from '../data/portfolioData';
import { EncorePerformance } from './EncorePerformance';
import { FourPointStar } from './RibbonMotifs';
import { TheatreCurtain } from './TheatreCurtain';

interface ContactSectionProps {
  lang: Language;
  audioEnergy?: number;
}

/**
 * Chapter 08 — The Final Bow.
 * Professional contact contains ONLY bachduong.dinh@aiesec.net (mailto + copy).
 * No CV button, LinkedIn, phone, socials, or contact form.
 * Features animated velvet theatre curtains + separate "Encore? ✦" interaction.
 */
export function ContactSection({ lang, audioEnergy = 0 }: ContactSectionProps) {
  const [copied, setCopied] = useState(false);
  const [encoreActive, setEncoreActive] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="theatre-maroon relative text-[#F5EBDD]">
      <TheatreCurtain closed={!encoreActive}>
        <div className="relative z-10 min-h-[82svh] flex flex-col items-center justify-center text-center px-6 py-24 mx-auto max-w-4xl">
          <h2
            className="font-serif italic font-medium text-[#F5EBDD] leading-none"
            style={{ fontSize: 'clamp(2.8rem, 6.2vw, 5.4rem)' }}
          >
            {lang === 'en' ? 'Get in touch.' : 'Liên hệ.'}
          </h2>

          {/* ONLY professional contact: mailto + copy */}
          <div className="mt-10 relative inline-flex flex-wrap items-center justify-center gap-3 pb-5">
            <a
              href={`mailto:${personalInfo.email}`}
              data-cursor="Explore"
              className="font-serif text-2xl sm:text-4xl lg:text-[42px] text-[#FFF5E8] hover:text-[#D9AAA5] transition-colors break-all"
            >
              {personalInfo.email}
            </a>

            <button
              type="button"
              onClick={handleCopy}
              aria-label={copied ? 'Email copied' : 'Copy email address'}
              title={copied ? 'Copied' : 'Copy email'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F5EBDD]/40 text-[#F5EBDD] hover:bg-[#FFF5E8] hover:text-[#800000] transition-colors cursor-pointer shrink-0"
            >
              {copied ? (
                <Check className="h-4 w-4" />
              ) : (
                <Copy className="h-4 w-4" />
              )}
            </button>

            <svg
              aria-hidden="true"
              viewBox="0 0 420 26"
              fill="none"
              className="pointer-events-none absolute left-0 right-0 bottom-0 w-full h-5"
            >
              <path
                d="M6 14 C110 2 220 24 320 12 C368 6 396 14 414 10"
                stroke="#D9AAA5"
                strokeWidth="2.2"
                strokeLinecap="round"
              />
            </svg>
          </div>

          {/* Final Bow / Encore Stage */}
          <div className="mt-12 flex flex-col items-center gap-4">
            <EncorePerformance
              lang={lang}
              active={encoreActive}
              onFinish={() => setEncoreActive(false)}
              audioEnergy={audioEnergy}
            />

            <p className="font-serif italic text-base sm:text-lg text-[#D9AAA5] mt-2">
              {lang === 'en'
                ? 'Thank you for being part of my audience.'
                : 'Cảm ơn bạn đã là một phần khán giả của mình.'}
            </p>

            {/* Visually separate playful Encore trigger */}
            {!encoreActive && (
              <button
                type="button"
                onClick={() => setEncoreActive(true)}
                data-cursor="Dance with me"
                className="mt-4 inline-flex items-center gap-2 rounded-full border border-[#D9AAA5]/55 px-5 py-2 text-xs font-serif italic text-[#FFF5E8] hover:bg-[#FFF5E8] hover:text-[#800000] transition-colors cursor-pointer"
              >
                <span>{lang === 'en' ? 'Encore?' : 'Xem thêm?'}</span>
                <FourPointStar className="h-3 w-3" />
              </button>
            )}
          </div>
        </div>
      </TheatreCurtain>
    </footer>
  );
}
