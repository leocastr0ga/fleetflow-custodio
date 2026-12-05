import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon, type IconProps } from '../icons/Icon'

export type Tone = 'success' | 'warning' | 'danger' | 'neutral' | 'brand' | 'ai'

const TONE: Record<Tone, string> = {
  success: 'bg-ff-success-50 text-ff-success-700',
  warning: 'bg-ff-warning-50 text-ff-warning-700',
  danger: 'bg-ff-danger-50 text-ff-danger-700',
  neutral: 'bg-neutral-50 text-ff-neutral-700',
  brand: 'bg-ff-brand-50 text-ff-brand-600',
  ai: 'bg-ff-ai-50 text-ff-brand-600',
}

export function Badge({ tone = 'neutral', icon, children, className }: { tone?: Tone; icon?: IconProps['name']; children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex h-6 items-center gap-1 whitespace-nowrap rounded-full px-2.5 text-caption font-medium', TONE[tone], className)}>
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  )
}

/** Status chip for table rows and cards (same visual, semantic name). */
export function StatusChip(props: { tone?: Tone; icon?: IconProps['name']; children: ReactNode; className?: string }) {
  return <Badge {...props} />
}

/** Numeric count badge used on rail items and the bell. */
export function CountBadge({ count, tone = 'danger' }: { count: number; tone?: Tone }) {
  return <span className={cn('ms-auto inline-flex min-w-5 items-center justify-center rounded-full px-1.5 text-[11px] font-semibold leading-5', TONE[tone])}>{count}</span>
}
