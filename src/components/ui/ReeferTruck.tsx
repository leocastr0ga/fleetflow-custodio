import { cn } from '../../lib/cn'

/**
 * Side-view refrigerated tractor-trailer, flat SVG (stands in for the product photo, no image assets).
 * Cab on the left, white insulated box with a reefer unit on its front, dark chassis, four wheels, ground shadow.
 * Solid fills only: no gradients or shared ids, so several instances on one page cannot break each other.
 */
export function ReeferTruck({ className, mirror }: { className?: string; mirror?: boolean }) {
  // cn does not merge Tailwind classes: the default width applies only when the caller sets none.
  const sized = /(^|\s)w-/.test(className ?? '')
  return (
    <svg viewBox="0 0 600 260" aria-hidden focusable="false" className={cn('block h-auto', !sized && 'w-full', mirror && '-scale-x-100', className)}>
      {/* ground shadow */}
      <ellipse cx="300" cy="240" rx="272" ry="12" fill="#111113" opacity="0.14" />

      {/* trailer: white insulated box */}
      <rect x="210" y="40" width="370" height="172" rx="12" fill="#ffffff" stroke="#c9c8c2" strokeWidth="3" />
      <rect x="210" y="122" width="370" height="10" fill="#6c3bff" />
      <rect x="210" y="204" width="370" height="10" fill="#3b3c41" />

      {/* reefer unit on the front of the box */}
      <rect x="214" y="24" width="60" height="30" rx="6" fill="#2b2c31" />
      <circle cx="244" cy="39" r="8" fill="none" stroke="#c4f03a" strokeWidth="2.5" />
      <circle cx="244" cy="39" r="2.5" fill="#c4f03a" />

      {/* cab: dark, with a light window */}
      <path d="M40 204 V122 Q40 96 62 88 L124 66 Q136 62 148 64 L210 74 V214 H40 Z" fill="#111113" />
      <path d="M68 110 L120 90 Q126 88 130 94 L146 120 L68 124 Z" fill="#c9d3dc" />
      <rect x="40" y="158" width="170" height="8" fill="#2b2c31" />
      <rect x="22" y="150" width="20" height="40" rx="5" fill="#3b3c41" />
      <rect x="28" y="130" width="12" height="8" rx="2" fill="#c4f03a" />

      {/* chassis */}
      <rect x="40" y="206" width="540" height="12" fill="#3b3c41" />

      {/* wheels */}
      {[92, 150, 470, 530].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="214" r="24" fill="#111113" />
          <circle cx={cx} cy="214" r="11" fill="#c9c8c2" />
          <circle cx={cx} cy="214" r="4" fill="#55565c" />
        </g>
      ))}
    </svg>
  )
}
