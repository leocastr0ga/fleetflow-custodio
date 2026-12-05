import { cn } from '../../lib/cn'

export function Avatar({ name, src, size = 32, className }: { name: string; src?: string; size?: number; className?: string }) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase()
  return src ? (
    <img src={src} alt={name} width={size} height={size} className={cn('shrink-0 rounded-full object-cover', className)} style={{ width: size, height: size }} />
  ) : (
    <span role="img" aria-label={name} style={{ width: size, height: size, fontSize: Math.max(10, Math.round(size * 0.38)) }} className={cn('inline-flex shrink-0 items-center justify-center rounded-full bg-ff-brand-100 font-medium text-ff-brand-700', className)}>
      {initials}
    </span>
  )
}
