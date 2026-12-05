import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { cn } from '../../lib/cn'
import { Icon } from '../icons/Icon'

export type DeltaTone = 'lime' | 'neutral' | 'ai' | 'down' | 'warn'

const DELTA: Record<DeltaTone, string> = {
  lime: 'bg-ff-lime-400 text-ff-black',
  neutral: 'bg-ff-neutral-50 text-ff-neutral-700',
  ai: 'bg-ff-brand-500 text-white',
  down: 'bg-ff-danger-50 text-ff-danger-700',
  warn: 'bg-ff-warning-50 text-ff-warning-700',
}

/** Delta pill next to a metric. */
export function Delta({ tone = 'lime', children }: { tone?: DeltaTone; children: ReactNode }) {
  return <span className={cn('inline-flex h-6 shrink-0 items-center rounded-full px-2 text-caption font-medium tabular', DELTA[tone])}>{children}</span>
}

/** Uppercase label over a value. */
export function Fact({ label, value, className }: { label: ReactNode; value: ReactNode; className?: string }) {
  return (
    <div className={cn('min-w-0', className)}>
      <div className="text-overline uppercase text-tertiary">{label}</div>
      <div className="mt-1 text-body-md tabular text-primary">{value}</div>
    </div>
  )
}

/** Hairline-separated list. */
export function Divided({ children }: { children: ReactNode }) {
  return <ul className="flex flex-col divide-y divide-line">{children}</ul>
}

export interface KpiItem { label: string; value: string; unit?: string; delta?: string; deltaTone?: DeltaTone; sub?: string }

/** Row of headline metrics. Columns collapse on small screens. */
export function KpiStrip({ items, label }: { items: KpiItem[]; label: string }) {
  return (
    <section aria-label={label} className="mb-7 grid grid-cols-2 gap-y-6 md:grid-cols-3 xl:grid-cols-6">
      {items.map((k, i) => (
        <div key={k.label} className={cn('min-w-0 px-5 first:ps-0', i > 0 && 'xl:border-s xl:border-line')}>
          <div className="text-overline uppercase text-tertiary">{k.label}</div>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="whitespace-nowrap text-metric-lg leading-none font-light tabular text-primary">{k.value}</span>
            {k.unit && <span className="text-body-md text-secondary">{k.unit}</span>}
            {k.delta && <Delta tone={k.deltaTone ?? 'lime'}>{k.delta}</Delta>}
          </div>
          {k.sub && <div className="mt-1 text-caption text-secondary">{k.sub}</div>}
        </div>
      ))}
    </section>
  )
}

/** Previous / page numbers / next. */
export function Pager({ pages, current, onChange }: { pages: number; current: number; onChange: (p: number) => void }) {
  const { t } = useTranslation()
  const step = 'focus-ring inline-flex size-8 items-center justify-center rounded-full text-secondary hover:bg-muted disabled:opacity-40'
  return (
    <nav aria-label={t('common.pagination')} className="flex items-center justify-end gap-1">
      <button type="button" aria-label={t('common.previous')} disabled={current <= 1} onClick={() => onChange(current - 1)} className={step}>
        <Icon name="chevronLeft" size={14} />
      </button>
      {Array.from({ length: pages }, (_, i) => i + 1).map((p) => (
        <button key={p} type="button" aria-current={p === current ? 'page' : undefined} onClick={() => onChange(p)} className={cn('focus-ring inline-flex size-8 items-center justify-center rounded-full text-body-sm tabular', p === current ? 'bg-inverse text-white' : 'text-secondary hover:bg-muted')}>
          {p}
        </button>
      ))}
      <button type="button" aria-label={t('common.next')} disabled={current >= pages} onClick={() => onChange(current + 1)} className={step}>
        <Icon name="chevronRight" size={14} />
      </button>
    </nav>
  )
}
