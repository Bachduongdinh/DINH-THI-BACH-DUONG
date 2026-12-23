import { SVGProps } from 'react';

export function FourPointStar({
  className = 'h-4 w-4',
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path d="M12 0.8C12.7 7.4 16.6 11.3 23.2 12C16.6 12.7 12.7 16.6 12 23.2C11.3 16.6 7.4 12.7 0.8 12C7.4 11.3 11.3 7.4 12 0.8Z" />
    </svg>
  );
}

export function HeroCurtainRibbon({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 820"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <defs>
        <linearGradient id="maroonCurtain" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#4D0808" stopOpacity="0.45" />
          <stop offset="50%" stopColor="#650000" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#4D0808" stopOpacity="0.06" />
        </linearGradient>
        <linearGradient id="silkIvory" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F5EBDD" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#D9AAA5" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#800000" stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Vintage theatre curtain folds */}
      <path
        d="M990 -40 C940 190 1070 420 960 860 L1460 860 L1460 -40 Z"
        fill="url(#maroonCurtain)"
      />
      <path
        d="M1170 -40 C1120 220 1250 480 1140 860 L1460 860 L1460 -40 Z"
        fill="url(#maroonCurtain)"
      />

      {/* Sweeping ivory silk ribbon */}
      <path
        d="M-60 660 C210 560 360 760 640 590 C890 438 920 140 1220 165 C1350 176 1410 260 1500 220"
        stroke="url(#silkIvory)"
        strokeWidth="30"
        strokeLinecap="round"
      />
      <path
        d="M-80 698 C240 598 390 785 675 605 C915 452 945 170 1245 198 C1365 210 1425 280 1510 245"
        stroke="#F5EBDD"
        strokeOpacity="0.24"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function JournalRibbonDivider({
  strokeColor = '#800000',
  className = '',
}: {
  strokeColor?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1200 120"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={`pointer-events-none select-none w-full ${className}`}
    >
      <path
        d="M-20 74 C190 12 370 118 590 62 C810 8 980 110 1220 40"
        stroke={strokeColor}
        strokeOpacity="0.18"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M-20 82 C205 22 390 116 610 64 C830 14 995 104 1220 46"
        stroke={strokeColor}
        strokeOpacity="0.45"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function MaskingTape({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`masking-tape pointer-events-none block h-6 w-24 ${className}`}
      style={{
        clipPath: 'polygon(3% 4%, 97% 0%, 100% 94%, 0% 100%)',
      }}
    />
  );
}
