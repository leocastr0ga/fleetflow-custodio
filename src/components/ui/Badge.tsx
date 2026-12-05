import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon, type IconProps } from '../icons/Icon'
import { STATUS, type StatusKey } from './status'

export type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'brand' | 'ai' | 'lime' | 'dark'

const TONE: Record<Tone, string> = {
  neutral: 'bg-ff-neutral-50 text-ff-neutral-700',
  success: 'bg-ff-success-50 text-ff-success-700',
  warning: 'bg-ff-warning-50 text-ff-warning-700',
  danger: 'bg-ff-danger-50 text-ff-danger-700',
  brand: 'bg-ff-brand-500 text-white',
  ai: 'bg-ff-ai-50 text-ff-brand-600',
  lime: 'bg-ff-lime-50 text-ff-lime-700',
  dark: 'bg-inverse text-inverse-text',
}
const DOT: Record<Tone, string> = {
  neutral: 'bg-ff-neutral-500', success: 'bg-ff-success-500', warning: 'bg-ff-warning-500', danger: 'bg-ff-danger-500',
  brand: 'bg-white', ai: 'bg-ff-brand-500', lime: 'bg-ff-lime-700', dark: 'bg-white',
}

export interface BadgeProps {
  tone?: Tone
  icon?: IconProps['name']
  dot?: boolean
  children: ReactNode
  className?: string
}

/** The one small rounded label. Every status, count, tag and chip in the app is a Badge. */
export function Badge({ tone = 'neutral', icon, dot, children, className }: BadgeProps) {
  return (
    <span className={cn('inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-caption font-medium', TONE[tone], className)}>
      {dot && <span className={cn('size-1.5 rounded-full', DOT[tone])} aria-hidden="true" />}
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  )
}

/** Badge whose tone and icon come from the shared status map (see status.ts). */
export function StatusBadge({ status, children, className }: { status: StatusKey; children: ReactNode; className?: string }) {
  const s = STATUS[status]
  return <Badge tone={s.tone} icon={s.icon} dot={s.dot} className={className}>{children}</Badge>
}

/** Numeric count on rail items and the bell. */
export function CountBadge({ count, tone = 'danger' }: { count: number; tone?: Tone }) {
  return <span className={cn('inline-flex min-w-5 items-center justify-center rounded-full px-1.5 text-overline font-semibold leading-5', TONE[tone])}>{count}</span>
}
