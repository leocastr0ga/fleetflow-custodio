import { cn } from '../../lib/cn'

export type BarTone = 'ink' | 'brand' | 'ok' | 'success' | 'warn' | 'warning' | 'danger' | 'neutral'

const FILL: Record<BarTone, string> = {
  ink: 'bg-inverse', brand: 'bg-ff-brand-500', ok: 'bg-ff-success-500', success: 'bg-ff-success-500',
  warn: 'bg-ff-warning-500', warning: 'bg-ff-warning-500', danger: 'bg-ff-danger-500', neutral: 'bg-ff-neutral-500',
}

/** Thin progress bar, value 0-100. */
export function Bar({ value, tone = 'brand', className }: { value: number; tone?: BarTone; className?: string }) {
  return (
    <div className={cn('h-1.5 w-full overflow-hidden rounded-full bg-muted', className)} role="presentation">
      <div className={cn('h-full rounded-full', FILL[tone])} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}
