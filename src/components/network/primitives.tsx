import { useId, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import * as RadixDialog from '@radix-ui/react-dialog'
import { HeaderUtilities } from '../shell/PageHeader'
import { Icon, type IconProps } from '../icons/Icon'
import { Button } from '../ui/Button'
import { cn } from '../../lib/cn'

/* ---------- Header ---------- */

export function HeaderSearch({ placeholder }: { placeholder: string }) {
  const { t } = useTranslation()
  return (
    <label className="focus-ring flex h-10 w-72 max-w-full items-center gap-2 rounded-full bg-subtle px-4 text-tertiary">
      <Icon name="search" size={16} className="text-tertiary" />
      <input aria-label={placeholder} placeholder={placeholder} className="min-w-0 flex-1 bg-transparent text-body-md text-primary outline-none placeholder:text-tertiary" />
      <kbd className="rounded-xs bg-surface px-1.5 py-0.5 text-caption text-tertiary" aria-label={t('network.header.shortcut')}>⌘K</kbd>
    </label>
  )
}

/** Page header for network screens: optional round back button, avatar, search, actions and shared utilities. */
export function NetHeader({ crumb, title, back, avatar, sub, search, actions }: {
  crumb?: ReactNode
  title: ReactNode
  back?: { to: string; label: string }
  avatar?: ReactNode
  sub?: ReactNode
  search?: string
  actions?: ReactNode
}) {
  return (
    <header className="mb-7 flex flex-wrap items-start justify-between gap-x-4 gap-y-4">
      <div className="flex min-w-0 items-start gap-4">
        {back && (
          <Link to={back.to} aria-label={back.label} title={back.label} className="focus-ring mt-1 inline-flex size-12 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-secondary hover:bg-subtle hover:text-primary">
            <Icon name="arrowLeft" size={18} mirror />
          </Link>
        )}
        {avatar}
        <div className="min-w-0">
          {crumb && <div className="text-overline uppercase text-tertiary">{crumb}</div>}
          <h1 className="mt-1 text-h1 text-primary md:text-display-lg">{title}</h1>
          {sub && <div className="mt-1 text-body-sm text-secondary">{sub}</div>}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {search && <HeaderSearch placeholder={search} />}
        {actions}
        {actions && <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" />}
        <HeaderUtilities />
      </div>
    </header>
  )
}

/* ---------- Chips, marks, cards ---------- */

export type ChipTone = 'neutral' | 'ai' | 'ok' | 'warn' | 'danger' | 'lime' | 'brand' | 'dark'

const CHIP: Record<ChipTone, string> = {
  neutral: 'bg-ff-neutral-50 text-ff-neutral-700',
  ai: 'bg-ff-ai-50 text-ff-brand-600',
  ok: 'bg-ff-success-50 text-ff-success-700',
  warn: 'bg-ff-warning-50 text-ff-warning-700',
  danger: 'bg-ff-danger-50 text-ff-danger-700',
  lime: 'bg-ff-lime-400 text-ff-black',
  brand: 'bg-ff-brand-500 text-white',
  dark: 'bg-inverse text-inverse-text',
}
const DOT: Record<ChipTone, string> = {
  neutral: 'bg-ff-neutral-500', ai: 'bg-ff-brand-500', ok: 'bg-ff-success-500', warn: 'bg-ff-warning-500',
  danger: 'bg-ff-danger-500', lime: 'bg-ff-black', brand: 'bg-white', dark: 'bg-white',
}

export function Chip({ tone = 'neutral', dot, icon, children, className }: { tone?: ChipTone; dot?: boolean; icon?: IconProps['name']; children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex h-6 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-caption font-medium', CHIP[tone], className)}>
      {dot && <span className={cn('size-1.5 rounded-full', DOT[tone])} aria-hidden="true" />}
      {icon && <Icon name={icon} size={12} />}
      {children}
    </span>
  )
}

/** Delta pill next to a metric (lime = up, grey = neutral, purple = AI, red = down, amber = watch). */
export function Delta({ tone = 'lime', children }: { tone?: 'lime' | 'neutral' | 'ai' | 'down' | 'warn'; children: ReactNode }) {
  const cls = {
    lime: 'bg-ff-lime-400 text-ff-black',
    neutral: 'bg-ff-neutral-50 text-ff-neutral-700',
    ai: 'bg-ff-brand-500 text-white',
    down: 'bg-ff-danger-50 text-ff-danger-700',
    warn: 'bg-ff-warning-50 text-ff-warning-700',
  }[tone]
  return <span className={cn('inline-flex h-6 shrink-0 items-center rounded-full px-2 text-caption font-medium tabular', cls)}>{children}</span>
}

/** Round logo mark of the AI agents. */
export function AgentMark({ size = 24, className }: { size?: number; className?: string }) {
  return (
    <span aria-hidden="true" style={{ width: size, height: size }} className={cn('relative inline-flex shrink-0 items-center justify-center rounded-full bg-inverse', className)}>
      <span className="size-[40%] rounded-full bg-ff-brand-500 ring-2 ring-ff-ai-400" />
    </span>
  )
}

/** Tinted AI surface: the cards that carry an agent's reasoning. */
export function AgentCard({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn('rounded-card bg-ff-ai-50 p-5', className)}>{children}</section>
}

export function AgentLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('flex items-center gap-2 text-overline font-medium uppercase text-ff-brand-600', className)}><AgentMark size={18} />{children}</div>
}

/** Grey card used for metric blocks and detail panels. */
export function Panel({ children, className, as: Tag = 'section' }: { children: ReactNode; className?: string; as?: 'section' | 'div' }) {
  return <Tag className={cn('rounded-card bg-subtle p-5', className)}>{children}</Tag>
}

/** Thin progress bar. value 0-100. */
export function Bar({ value, tone = 'ink', className }: { value: number; tone?: 'ink' | 'ok' | 'warn' | 'danger' | 'brand' | 'neutral'; className?: string }) {
  const fill = { ink: 'bg-inverse', ok: 'bg-ff-success-500', warn: 'bg-ff-warning-500', danger: 'bg-ff-danger-500', brand: 'bg-ff-brand-500', neutral: 'bg-ff-neutral-500' }[tone]
  return (
    <div className={cn('h-1.5 w-full overflow-hidden rounded-full bg-muted', className)} role="presentation">
      <div className={cn('h-full rounded-full', fill)} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  )
}

/* ---------- KPI strip ---------- */

export interface KpiItem { label: string; value: string; unit?: string; delta?: string; deltaTone?: 'lime' | 'neutral' | 'ai' | 'down' | 'warn'; sub?: string }

export function KpiStrip({ items, label }: { items: KpiItem[]; label: string }) {
  return (
    <section aria-label={label} className="mb-7 grid grid-cols-2 gap-y-6 md:grid-cols-3 xl:grid-cols-6">
      {items.map((k, i) => (
        <div key={k.label} className={cn('min-w-0 px-5 first:ps-0', i > 0 && 'xl:border-s xl:border-line')}>
          <div className="text-overline uppercase text-tertiary">{k.label}</div>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="whitespace-nowrap text-[44px] leading-none font-light tracking-[-1.6px] tabular text-primary">{k.value}</span>
            {k.unit && <span className="text-body-md text-secondary">{k.unit}</span>}
            {k.delta && <Delta tone={k.deltaTone ?? 'lime'}>{k.delta}</Delta>}
          </div>
          {k.sub && <div className="mt-1 text-caption text-secondary">{k.sub}</div>}
        </div>
      ))}
    </section>
  )
}

/* ---------- Controls ---------- */

/** Segmented control: pill container with one active option (view switches, ranges, tones). */
export function Segmented<T extends string>({ value, onChange, options, label, size = 'md' }: {
  value: T
  onChange: (v: T) => void
  options: { value: T; label: ReactNode }[]
  label: string
  size?: 'sm' | 'md'
}) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex rounded-full bg-muted p-1">
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(o.value)}
            className={cn(
              'focus-ring whitespace-nowrap rounded-full px-4 font-medium transition-colors',
              size === 'md' ? 'h-8 text-body-sm' : 'h-7 text-caption',
              active ? 'bg-surface text-primary shadow-drop-sm' : 'text-secondary hover:text-primary',
            )}
          >
            {o.label}
          </button>
        )
      })}
    </div>
  )
}

/** Underline tabs with count pills (driver status, customer detail tabs). */
export function UnderlineTabs<T extends string>({ value, onChange, items, label }: {
  value: T
  onChange: (v: T) => void
  items: { value: T; label: ReactNode; count?: number }[]
  label: string
}) {
  return (
    <div role="tablist" aria-label={label} className="flex flex-wrap gap-x-5 gap-y-2 overflow-x-auto">
      {items.map((it) => {
        const active = it.value === value
        return (
          <button
            key={it.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(it.value)}
            className={cn('focus-ring -mb-px inline-flex items-center gap-2 border-b-2 pb-3 text-body-md transition-colors', active ? 'border-primary font-medium text-primary' : 'border-transparent text-secondary hover:text-primary')}
          >
            {it.label}
            {it.count !== undefined && (
              <span className={cn('inline-flex h-5 min-w-6 items-center justify-center rounded-full px-1.5 text-caption tabular', active ? 'bg-inverse text-white' : 'bg-muted text-secondary')}>{it.count}</span>
            )}
          </button>
        )
      })}
    </div>
  )
}

/** Simple page buttons; shows the page range in the label. */
export function Pager({ pages, current, onChange }: { pages: number; current: number; onChange: (p: number) => void }) {
  const { t } = useTranslation()
  return (
    <nav aria-label={t('common.pagination')} className="flex items-center justify-end gap-1">
      <button type="button" aria-label={t('common.previous')} disabled={current <= 1} onClick={() => onChange(current - 1)} className="focus-ring inline-flex size-8 items-center justify-center rounded-full text-secondary hover:bg-muted disabled:opacity-40">
        <Icon name="chevronLeft" size={14} />
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <button key={p} type="button" aria-current={p === current ? 'page' : undefined} onClick={() => onChange(p)} className={cn('focus-ring inline-flex size-8 items-center justify-center rounded-full text-body-sm tabular', p === current ? 'bg-inverse text-white' : 'text-secondary hover:bg-muted')}>
          {p}
        </button>
      ))}
      <button type="button" aria-label={t('common.next')} disabled={current >= pages} onClick={() => onChange(current + 1)} className="focus-ring inline-flex size-8 items-center justify-center rounded-full text-secondary hover:bg-muted disabled:opacity-40">
        <Icon name="chevronRight" size={14} />
      </button>
    </nav>
  )
}

/* ---------- Forms ---------- */

/** Input tones seen on the create screens: plain, filled by the agent (lavender), needs a check (amber), read-only. */
export type FieldTone = 'plain' | 'ai' | 'warn' | 'readonly'

const FIELD_TONE: Record<FieldTone, string> = {
  plain: 'border-strong bg-surface',
  ai: 'border-ff-brand-200 bg-ff-ai-50',
  warn: 'border-ff-warning-500 bg-ff-warning-50',
  readonly: 'border-line bg-subtle text-secondary',
}

export function FieldShell({ label, tone = 'plain', children, className }: { label: string; tone?: FieldTone; children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <span className="text-caption text-secondary">{label}</span>
      <div className={cn('flex h-10 min-w-0 items-center gap-2 rounded-md border px-3 text-body-md text-primary', FIELD_TONE[tone])}>{children}</div>
    </div>
  )
}

export function FieldText({ label, value, tone = 'plain', type = 'text', placeholder }: { label: string; value?: string; tone?: FieldTone; type?: string; placeholder?: string }) {
  const id = useId()
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-caption text-secondary">{label}</label>
      <input
        id={id}
        type={type}
        defaultValue={value}
        placeholder={placeholder}
        readOnly={tone === 'readonly'}
        className={cn('focus-ring h-10 min-w-0 rounded-md border px-3 text-body-md text-primary outline-none placeholder:text-tertiary', FIELD_TONE[tone])}
      />
    </div>
  )
}

export function FieldSelect({ label, value, options, tone = 'plain', icon }: { label: string; value: string; options: string[]; tone?: FieldTone; icon?: IconProps['name'] }) {
  const id = useId()
  return (
    <div className="flex min-w-0 flex-col gap-1.5">
      <label htmlFor={id} className="text-caption text-secondary">{label}</label>
      <div className={cn('relative flex h-10 min-w-0 items-center rounded-md border', FIELD_TONE[tone])}>
        {icon && <Icon name={icon} size={14} className="pointer-events-none absolute start-3 text-secondary" />}
        <select id={id} defaultValue={value} className={cn('focus-ring h-full min-w-0 flex-1 appearance-none truncate rounded-md bg-transparent pe-8 text-body-md text-primary outline-none', icon ? 'ps-9' : 'ps-3')}>
          {options.map((o) => <option key={o}>{o}</option>)}
        </select>
        <Icon name="chevronDown" size={14} className="pointer-events-none absolute end-3 text-tertiary" />
      </div>
    </div>
  )
}

/** Numbered step heading used on the create screens (01, 02 ...). */
export function StepHeader({ n, title, description, aside }: { n: string; title: string; description?: string; aside?: ReactNode }) {
  return (
    <div className="mb-5 flex items-start justify-between gap-4">
      <div className="flex items-start gap-3">
        <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-sm bg-inverse px-1.5 text-caption font-medium text-inverse-text tabular">{n}</span>
        <div>
          <h2 className="text-h2 text-primary">{title}</h2>
          {description && <p className="mt-0.5 text-caption text-secondary">{description}</p>}
        </div>
      </div>
      {aside}
    </div>
  )
}

/* ---------- Dialog ---------- */

/** Modal used by the network screens: optional agent eyebrow above the title, a footer with a left note. */
export function NetDialog({ open, onOpenChange, eyebrow, title, description, footer, footerNote, size = 'md', children, label }: {
  open: boolean
  onOpenChange: (open: boolean) => void
  eyebrow?: ReactNode
  title: string
  description?: ReactNode
  footer?: ReactNode
  footerNote?: ReactNode
  size?: 'md' | 'lg' | 'xl'
  children: ReactNode
  label: string
}) {
  const { t } = useTranslation()
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="fixed inset-0 z-40 bg-black/30 animate-fade-in" />
        <RadixDialog.Content aria-label={label} onOpenAutoFocus={(e) => e.preventDefault()} className={cn('fixed start-1/2 top-1/2 z-50 flex max-h-[90vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-panel bg-surface shadow-drop-lg animate-scale-in rtl:translate-x-1/2', { md: 'max-w-[576px]', lg: 'max-w-[640px]', xl: 'max-w-[800px]' }[size])}>
          <div className="px-7 pb-2 pt-6">
            {eyebrow && <div className="mb-3">{eyebrow}</div>}
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <RadixDialog.Title className="text-h1 text-primary">{title}</RadixDialog.Title>
                {description && <RadixDialog.Description className="mt-2 text-body-md text-secondary">{description}</RadixDialog.Description>}
              </div>
              <RadixDialog.Close aria-label={t('common.close')} className="focus-ring inline-flex size-8 shrink-0 items-center justify-center rounded-full text-secondary hover:bg-muted">
                <Icon name="close" size={16} />
              </RadixDialog.Close>
            </div>
          </div>
          <div className="min-h-0 overflow-y-auto px-7 py-4">{children}</div>
          {(footer || footerNote) && (
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-7 py-4">
              <div className="flex min-w-0 items-center gap-2 text-caption text-secondary">{footerNote}</div>
              <div className="flex gap-2">{footer}</div>
            </div>
          )}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  )
}

export function DialogCancel({ onClick }: { onClick: () => void }) {
  const { t } = useTranslation()
  return <Button variant="secondary" onClick={onClick}>{t('common.cancel')}</Button>
}
