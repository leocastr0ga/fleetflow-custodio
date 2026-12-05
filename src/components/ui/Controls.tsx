import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import type { IconProps } from '../icons/Icon'
import { Icon } from '../icons/Icon'

export interface SegmentedOption<V extends string> { value: V; label: ReactNode; count?: number; icon?: IconProps['name'] }

/** Single-choice pill group (view switches, filters). Keyboard-operable through its buttons. */
export function SegmentedControl<V extends string>({ options, value, onValueChange, label, className }: {
  options: SegmentedOption<V>[]
  value: V
  onValueChange: (v: V) => void
  label: string
  className?: string
}) {
  return (
    <div role="group" aria-label={label} className={cn('inline-flex flex-wrap gap-1 rounded-full bg-subtle p-1', className)}>
      {options.map((o) => {
        const active = o.value === value
        return (
          <button
            key={o.value}
            type="button"
            aria-pressed={active}
            onClick={() => onValueChange(o.value)}
            className={cn('focus-ring inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-body-sm font-medium transition-colors', active ? 'bg-surface text-primary shadow' : 'text-secondary hover:text-primary')}
          >
            {o.icon && <Icon name={o.icon} size={14} />}
            {o.label}
            {o.count !== undefined && <span className="tabular text-tertiary">{o.count}</span>}
          </button>
        )
      })}
    </div>
  )
}

/** Two-state button (filter chip, pin, favourite). Use SegmentedControl for mutually exclusive choices. */
export function Toggle({ pressed, onPressedChange, children, className, icon }: {
  pressed: boolean
  onPressedChange: (p: boolean) => void
  children: ReactNode
  className?: string
  icon?: IconProps['name']
}) {
  return (
    <button
      type="button"
      aria-pressed={pressed}
      onClick={() => onPressedChange(!pressed)}
      className={cn('focus-ring inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-body-sm font-medium transition-colors', pressed ? 'border-ff-brand-500 bg-ff-brand-50 text-ff-brand-600' : 'border-strong bg-surface text-secondary hover:text-primary', className)}
    >
      {icon && <Icon name={icon} size={14} />}
      {children}
    </button>
  )
}
