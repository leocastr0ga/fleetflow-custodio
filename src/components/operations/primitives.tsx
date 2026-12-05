import type { ReactNode } from 'react'
import { Icon } from '../icons/Icon'
import type { IconName } from '../icons/icon-map'
import { cn } from '../../lib/cn'

/** The dark AI orb with a violet ring used for every agent. */
export function AiOrb({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <span
      aria-hidden
      style={{ width: size, height: size }}
      className={cn('relative inline-flex shrink-0 items-center justify-center rounded-full bg-inverse', className)}
    >
      <span className="block rounded-full bg-gradient-to-br from-ff-brand-500 to-ff-ai-400" style={{ width: size * 0.5, height: size * 0.5 }} />
      <span className="absolute -end-0.5 -top-0.5 size-1.5 rounded-full bg-ff-lime-400" />
    </span>
  )
}

/** Agent label: orb + name (violet text on the ai tint). */
export function AgentTag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex h-6 items-center gap-1.5 rounded-full bg-ff-ai-50 pe-2.5 ps-1 text-caption font-medium text-ff-brand-600', className)}>
      <AiOrb size={18} />
      {children}
    </span>
  )
}

/** Uppercase kicker used above AI cards ("ROUTE AGENT FLAGGED · 26 MIN AGO"). */
export function AgentKicker({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-7 items-center gap-2 rounded-full bg-ff-ai-50 ps-1.5 pe-3 text-overline font-medium uppercase text-ff-brand-600">
      <AiOrb size={18} />
      {children}
    </span>
  )
}

export type ChipTone = 'neutral' | 'danger' | 'warning' | 'success' | 'brand' | 'ai' | 'lime'

const CHIP: Record<ChipTone, string> = {
  neutral: 'bg-neutral-50 text-ff-neutral-700',
  danger: 'bg-ff-danger-50 text-ff-danger-700',
  warning: 'bg-ff-warning-50 text-ff-warning-700',
  success: 'bg-ff-success-50 text-ff-success-700',
  brand: 'bg-ff-brand-500 text-white',
  ai: 'bg-ff-ai-50 text-ff-brand-600',
  lime: 'bg-ff-lime-50 text-ff-lime-700',
}

/** Small rounded status chip (warning/danger/success tints). */
export function Chip({ tone = 'neutral', icon, children, className }: { tone?: ChipTone; icon?: IconName; children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex h-6 items-center gap-1 whitespace-nowrap rounded-full px-2.5 text-caption font-medium', CHIP[tone], className)}>
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  )
}

/** Three-bar risk meter (Low / Medium / High). */
export function RiskMeter({ level, label }: { level: 'low' | 'medium' | 'high'; label: string }) {
  const lit = level === 'high' ? 3 : level === 'medium' ? 2 : 1
  const color = level === 'high' ? 'bg-ff-danger-500' : level === 'medium' ? 'bg-ff-warning-500' : 'bg-ff-success-500'
  const text = level === 'high' ? 'text-ff-danger-700' : level === 'medium' ? 'text-ff-warning-700' : 'text-ff-success-700'
  return (
    <span className={cn('inline-flex items-center gap-2 text-body-sm font-medium', text)}>
      <span aria-hidden className="inline-flex h-3 items-end gap-px">
        {[1, 2, 3].map((i) => (
          <span key={i} className={cn('w-1 rounded-sm', i === 1 ? 'h-1.5' : i === 2 ? 'h-2.5' : 'h-3', i <= lit ? color : 'bg-strong')} />
        ))}
      </span>
      {label}
    </span>
  )
}

/** Key figure with a caption, separated by hairlines (KPI band). */
export function KpiBand({ items, className }: { items: { label: ReactNode; value: ReactNode; delta?: ReactNode; sub?: ReactNode }[]; className?: string }) {
  return (
    <div className={cn('grid gap-y-6 md:grid-cols-3 xl:grid-cols-6', className)}>
      {items.map((k, i) => (
        <div key={i} className={cn('min-w-0 px-5 first:ps-0 xl:border-s xl:border-line xl:first:border-s-0', i % 3 === 0 ? '' : '')}>
          <div className="text-overline uppercase text-tertiary">{k.label}</div>
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <span className="text-metric-lg tabular text-primary">{k.value}</span>
            {k.delta}
          </div>
          {k.sub && <div className="mt-1 text-caption text-secondary">{k.sub}</div>}
        </div>
      ))}
    </div>
  )
}

/** Rounded segmented control with pill options (view switch, range). */
export function Segmented<T extends string>({ value, onChange, options, label }: { value: T; onChange: (v: T) => void; options: { value: T; label: ReactNode }[]; label: string }) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex h-10 items-center gap-1 rounded-full bg-subtle p-1">
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cn('focus-ring h-8 rounded-full px-3.5 text-body-sm font-medium transition-colors', active ? 'bg-surface text-primary shadow' : 'text-secondary hover:text-primary')}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

/** Tinted AI recommendation panel (violet surface, kicker row, body, action footer). */
export function AiPanel({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn('rounded-card border border-ff-brand-100 bg-ff-ai-50 p-5', className)}>{children}</section>
}

/** Plain white or grey content card. */
export function Panel({ children, className, tone = 'subtle' }: { children: ReactNode; className?: string; tone?: 'subtle' | 'surface' }) {
  return <section className={cn('rounded-card p-5', tone === 'subtle' ? 'bg-subtle' : 'border border-line bg-surface', className)}>{children}</section>
}

/** Uppercase label + value stack (PO / BOL, Pickup, …). */
export function Fact({ label, value, className }: { label: ReactNode; value: ReactNode; className?: string }) {
  return (
    <div className={cn('min-w-0', className)}>
      <div className="text-overline uppercase text-tertiary">{label}</div>
      <div className="mt-1 text-body-md tabular text-primary">{value}</div>
    </div>
  )
}

/** Small bordered progress bar (tabular percentage bars, vehicle progress). */
export function Bar({ value, tone = 'brand', className }: { value: number; tone?: 'brand' | 'danger' | 'neutral'; className?: string }) {
  const fill = tone === 'danger' ? 'bg-ff-danger-500' : tone === 'neutral' ? 'bg-ff-neutral-500' : 'bg-ff-brand-500'
  return (
    <span className={cn('block h-1.5 w-full overflow-hidden rounded-full bg-muted', className)}>
      <span className={cn('block h-full rounded-full', fill)} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </span>
  )
}

/** Hairline-separated numbered row list (agent actions, suggestions). */
export function Divided({ children }: { children: ReactNode }) {
  return <ul className="flex flex-col divide-y divide-line">{children}</ul>
}

/** Round avatar substitute: initials on a neutral tile (no photo assets are available). */
export function Initials({ name, size = 32, tone = 'neutral' }: { name: string; size?: number; tone?: 'neutral' | 'brand' }) {
  const initials = name.split(' ').filter(Boolean).slice(0, 2).map((p) => p[0]).join('').toUpperCase()
  return (
    <span
      role="img"
      aria-label={name}
      style={{ width: size, height: size, fontSize: Math.max(10, Math.round(size * 0.36)) }}
      className={cn('inline-flex shrink-0 items-center justify-center rounded-full font-medium', tone === 'brand' ? 'bg-ff-brand-100 text-ff-brand-700' : 'bg-muted text-secondary')}
    >
      {initials}
    </span>
  )
}

/** Customer tile: colored square with a white glyph. */
export function CustomerTile({ color, icon, size = 28, dark }: { color: string; icon: IconName; size?: number; dark?: boolean }) {
  return (
    <span style={{ backgroundColor: color, width: size, height: size }} className={cn('inline-flex shrink-0 items-center justify-center rounded-md', dark ? 'text-white' : 'text-white')}>
      <Icon name={icon} size={Math.round(size * 0.5)} />
    </span>
  )
}
