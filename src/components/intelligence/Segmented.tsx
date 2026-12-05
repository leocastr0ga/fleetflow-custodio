import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface SegmentOption<T extends string> {
  value: T
  label: string
  disabled?: boolean
  icon?: ReactNode
}

/** Pill segmented control (radio semantics). Used for autonomy levels and date ranges. */
export function Segmented<T extends string>({ label, value, onChange, options, className }: {
  label: string
  value: T
  onChange: (v: T) => void
  options: SegmentOption<T>[]
  className?: string
}) {
  return (
    <div role="radiogroup" aria-label={label} className={cn('inline-flex flex-nowrap items-center gap-0.5 rounded-md bg-muted p-1', className)}>
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            role="radio"
            aria-checked={active}
            disabled={o.disabled}
            onClick={() => onChange(o.value)}
            className={cn(
              'focus-ring inline-flex h-8 items-center gap-1.5 whitespace-nowrap rounded-sm px-2.5 text-body-sm transition-colors disabled:cursor-not-allowed disabled:text-tertiary',
              active ? 'bg-surface font-medium text-primary shadow' : 'text-secondary hover:text-primary',
            )}
          >
            {o.icon}
            {o.label}
          </button>
        )
      })}
    </div>
  )
}
