import { cn } from '../../lib/cn'

/**
 * Side-view refrigerated tractor-trailer drawn as a flat SVG illustration. Stands in for the product
 * photo (no image assets are used): cab on the left, insulated box with a reefer unit on the front
 * of the trailer, tyres with hubs, ground shadow. Same role: the hero vehicle of the route card.
 */
export function TruckArt({ className, mirror }: { className?: string; mirror?: boolean }) {
  return (
    <svg viewBox="0 0 600 260" aria-hidden className={cn('h-auto w-full', mirror && '-scale-x-100', className)}>
      <defs>
        <linearGradient id="truck-box" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#f1f0ec" />
        </linearGradient>
        <linearGradient id="truck-cab" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffffff" />
          <stop offset="1" stopColor="#e7e6e0" />
        </linearGradient>
      </defs>
      {/* ground shadow */}
      <ellipse cx="300" cy="228" rx="280" ry="13" fill="#000" opacity="0.1" />
      {/* insulated box trailer */}
      <rect x="196" y="36" width="394" height="176" rx="10" fill="url(#truck-box)" stroke="#b9b8b1" strokeWidth="2.5" />
      <rect x="196" y="196" width="394" height="10" fill="#4a4b51" />
      <line x1="540" y1="48" x2="540" y2="206" stroke="#d3d2cc" strokeWidth="2" />
      <line x1="544" y1="48" x2="544" y2="206" stroke="#d3d2cc" strokeWidth="1" />
      {/* reefer unit on the front of the box */}
      <rect x="196" y="24" width="52" height="30" rx="5" fill="#2b2c31" />
      <circle cx="222" cy="39" r="7" fill="none" stroke="#c4f03a" strokeWidth="2" />
      <circle cx="222" cy="39" r="2" fill="#c4f03a" />
      {/* cab */}
      <path d="M34 196 L34 118 Q34 92 58 84 L120 62 Q132 58 144 60 L196 66 L196 206 L34 206 Z" fill="url(#truck-cab)" stroke="#b9b8b1" strokeWidth="2.5" />
      <path d="M62 96 L120 76 Q128 74 132 80 L150 118 L62 118 Z" fill="#4d545e" opacity="0.8" />
      <path d="M62 96 L120 76 L124 82 L66 102 Z" fill="#ffffff" opacity="0.35" />
      <rect x="34" y="176" width="162" height="30" rx="6" fill="#55565c" />
      <rect x="22" y="128" width="16" height="30" rx="4" fill="#3b3c41" />
      <rect x="26" y="136" width="8" height="6" rx="2" fill="#c4f03a" />
      {/* running gear and mud flaps */}
      <rect x="150" y="206" width="250" height="8" fill="#4a4b51" />
      {[92, 150, 470, 530].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="210" r="22" fill="#111113" />
          <circle cx={cx} cy="210" r="9" fill="#a3a3aa" />
          <circle cx={cx} cy="210" r="3" fill="#55565c" />
        </g>
      ))}
      {/* side marker light */}
      <rect x="586" y="168" width="6" height="18" rx="2" fill="#f1a04a" />
    </svg>
  )
}
