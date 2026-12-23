import { ReactNode } from 'react';
import { motion } from 'framer-motion';

interface TheatreCurtainProps {
  closed: boolean;
  children: ReactNode;
}

/**
 * Velvet deep maroon theatre curtains that frame the Final Bow contact scene
 * and smoothly reopen during the Encore performance.
 */
export function TheatreCurtain({ closed, children }: TheatreCurtainProps) {
  return (
    <div className="relative overflow-hidden">
      {/* Left curtain drape */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ x: closed ? '0%' : '-94%' }}
        transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-y-0 left-0 w-[18%] sm:w-[22%] z-20"
        style={{
          background:
            'repeating-linear-gradient(90deg, #4D0808 0px, #650000 18px, #800000 34px, #4D0808 52px)',
          boxShadow: '12px 0 36px rgba(18, 16, 16, 0.45)',
        }}
      />

      {/* Right curtain drape */}
      <motion.div
        aria-hidden="true"
        initial={false}
        animate={{ x: closed ? '0%' : '94%' }}
        transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-y-0 right-0 w-[18%] sm:w-[22%] z-20"
        style={{
          background:
            'repeating-linear-gradient(90deg, #4D0808 0px, #800000 18px, #650000 34px, #4D0808 52px)',
          boxShadow: '-12px 0 36px rgba(18, 16, 16, 0.45)',
        }}
      />

      {children}
    </div>
  );
}
