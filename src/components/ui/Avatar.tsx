import { cn } from '../../lib/cn'

/** Round avatar. Without src it shows initials on a tinted tile (no photo assets are available). */
export function Avatar({ name, src, size = 32, tone = 'brand', className }: { name: string; src?: string; size?: number; tone?: 'brand' | 'neutral'; className?: string }) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase()
  return src ? (
    <img src={src} alt={name} width={size} height={size} className={cn('shrink-0 rounded-full object-cover', className)} style={{ width: size, height: size }} />
  ) : (
    <span role="img" aria-label={name} style={{ width: size, height: size, fontSize: Math.max(10, Math.round(size * 0.36)) }} className={cn('inline-flex shrink-0 items-center justify-center rounded-full font-medium', tone === 'brand' ? 'bg-ff-brand-100 text-ff-brand-700' : 'bg-muted text-secondary', className)}>
      {initials}
    </span>
  )
}
