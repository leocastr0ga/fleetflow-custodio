/** FleetFlow brand mark: dark rounded square, an F drawn in SVG, lime status dot. Built in-house (no asset). */
export function BrandMark({ size = 40, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" aria-hidden="true" className={className}>
      <rect width="40" height="40" rx="10" fill="#111113" />
      <path d="M13 10h15.5v4.5H17.5v4h9.5v4.2h-9.5V30H13z" fill="#ffffff" />
      <circle cx="30.5" cy="9.5" r="3" fill="#c4f03a" />
    </svg>
  )
}

/** Generated illustrated avatar for the signed-in user (head and shoulders on a warm gradient). No stock photo. */
export function UserAvatar({ size = 32, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" className={className}>
      <defs>
        <linearGradient id="ff-avatar-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3d9c6" />
          <stop offset="1" stopColor="#c9d9d4" />
        </linearGradient>
      </defs>
      <rect width="32" height="32" fill="url(#ff-avatar-bg)" />
      <path d="M5 32c1.2-6.2 5.6-9.4 11-9.4S25.8 25.8 27 32z" fill="#3b3f4a" />
      <path d="M12.6 22.2 16 25l3.4-2.8c-1-.5-2.2-.8-3.4-.8s-2.4.3-3.4.8z" fill="#f2f2f2" />
      <ellipse cx="16" cy="13.2" rx="5.6" ry="6.4" fill="#c98f6e" />
      <path d="M10.2 12.4c-.4-4.6 2.6-7.4 6-7.4 3.6 0 6.2 2.6 5.8 7.2-.8-2.2-2.6-3.6-5.8-3.6-3.3 0-4.9 1.2-6 3.8z" fill="#2a1d17" />
      <circle cx="14.2" cy="13.6" r=".7" fill="#2a1d17" />
      <circle cx="17.8" cy="13.6" r=".7" fill="#2a1d17" />
      <path d="M14.6 16.6c.9.7 2.1.7 3 0" stroke="#8a4f3a" strokeWidth=".7" fill="none" strokeLinecap="round" />
    </svg>
  )
}
