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
