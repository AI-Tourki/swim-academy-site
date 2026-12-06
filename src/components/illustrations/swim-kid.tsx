type SwimKidProps = {
  title: string;
  className?: string;
};

// From the design system's swim-kid.svg: a child in a sun-yellow cap waving from the pool.
// Colours are the fixed pool-* tokens, so it looks the same in light and dark.
export function SwimKid({ title, className }: SwimKidProps) {
  return (
    <svg viewBox="0 0 390 300" role="img" aria-label={title} className={className}>
      <circle cx="336" cy="98" r="26" className="fill-pool-sun" />
      <path d="M44 88 Q44 100 56 100 Q44 100 44 112 Q44 100 32 100 Q44 100 44 88 Z" className="fill-pool-sun" />
      <path d="M236 63 Q236 72 245 72 Q236 72 236 81 Q236 72 227 72 Q236 72 236 63 Z" className="fill-pool-sun" />
      <g transform="translate(195 156)">
        <path d="M-30 62 Q-68 50 -82 12" fill="none" strokeWidth="16" strokeLinecap="round" className="stroke-pool-foam" />
        <path d="M30 62 Q68 50 82 12" fill="none" strokeWidth="16" strokeLinecap="round" className="stroke-pool-foam" />
        <circle cx="-84" cy="4" r="12" className="fill-pool-foam" />
        <circle cx="84" cy="4" r="12" className="fill-pool-foam" />
        <rect x="-38" y="32" width="76" height="80" rx="32" strokeWidth="4" className="fill-pool-mist stroke-pool-teal" />
        <circle r="46" strokeWidth="4" className="fill-pool-foam stroke-pool-teal" />
        <path d="M-46 0 A46 46 0 0 1 46 0 Z" strokeWidth="4" className="fill-pool-sun stroke-pool-teal" />
        <path d="M-26 -26 Q0 -40 26 -26" fill="none" strokeWidth="5" strokeLinecap="round" className="stroke-pool-foam" />
        <path d="M-46 8 H-30 M30 8 H46" strokeWidth="6" strokeLinecap="round" className="stroke-pool-teal" />
        <circle cx="-16" cy="10" r="14" strokeWidth="4" className="fill-pool-mist stroke-pool-teal" />
        <circle cx="16" cy="10" r="14" strokeWidth="4" className="fill-pool-mist stroke-pool-teal" />
        <path
          d="M-22 13 Q-16 5 -10 13 M10 13 Q16 5 22 13"
          fill="none"
          strokeWidth="3.5"
          strokeLinecap="round"
          className="stroke-pool-teal"
        />
        <circle cx="-27" cy="27" r="6" className="fill-pool-sun" />
        <circle cx="27" cy="27" r="6" className="fill-pool-sun" />
        <path d="M-12 27 Q0 41 12 27 Z" className="fill-pool-teal" />
      </g>
      <circle cx="70" cy="200" r="30" fill="none" strokeWidth="16" className="stroke-pool-sun" />
      <circle cx="70" cy="200" r="30" fill="none" strokeWidth="16" strokeDasharray="14 33.1" className="stroke-pool-foam" />
      <path
        d="M0 206q24.4-12 48.8 0t48.8 0t48.8 0t48.8 0t48.8 0t48.8 0t48.8 0t48.8 0V300H0Z"
        className="fill-pool-wave-deep"
      />
      <path
        d="M-24 236q24.4-12 48.8 0t48.8 0t48.8 0t48.8 0t48.8 0t48.8 0t48.8 0t48.8 0t48.8 0V300H-24Z"
        className="fill-pool-wave"
      />
    </svg>
  );
}
