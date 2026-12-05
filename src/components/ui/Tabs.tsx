import * as RadixTabs from '@radix-ui/react-tabs'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface TabItem { value: string; label: ReactNode; count?: number }

export function Tabs({ items, value, onValueChange, label }: { items: TabItem[]; value: string; onValueChange: (v: string) => void; label: string }) {
  return (
    <RadixTabs.Root value={value} onValueChange={onValueChange}>
      <RadixTabs.List aria-label={label} className="inline-flex flex-wrap gap-1 rounded-full bg-subtle p-1">
        {items.map((t) => (
          <RadixTabs.Trigger
            key={t.value}
            value={t.value}
            className={cn('focus-ring inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-body-sm font-medium text-secondary transition-colors hover:text-primary data-[state=active]:bg-surface data-[state=active]:text-primary data-[state=active]:shadow')}
          >
            {t.label}
            {t.count !== undefined && <span className="tabular text-tertiary">{t.count}</span>}
          </RadixTabs.Trigger>
        ))}
      </RadixTabs.List>
    </RadixTabs.Root>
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
