import * as RadixSelect from '@radix-ui/react-select'
import { Icon } from '../icons/Icon'
import { cn } from '../../lib/cn'

export interface SelectOption { value: string; label: string }

export function Select({ value, onValueChange, options, label, className }: {
  value: string
  onValueChange: (v: string) => void
  options: SelectOption[]
  label: string
  className?: string
}) {
  return (
    <RadixSelect.Root value={value} onValueChange={onValueChange}>
      <RadixSelect.Trigger aria-label={label} className={cn('focus-ring inline-flex h-10 min-w-40 items-center justify-between gap-2 rounded-md border border-strong bg-surface px-3 text-body-md text-primary', className)}>
        <RadixSelect.Value />
        <RadixSelect.Icon><Icon name="chevronDown" size={14} className="text-tertiary" /></RadixSelect.Icon>
      </RadixSelect.Trigger>
      <RadixSelect.Portal>
        <RadixSelect.Content position="popper" sideOffset={4} className="z-50 overflow-hidden rounded-md border border-line bg-surface shadow-drop-md animate-scale-in">
          <RadixSelect.Viewport className="p-1">
            {options.map((o) => (
              <RadixSelect.Item key={o.value} value={o.value} className="focus-ring cursor-pointer rounded-sm px-3 py-2 text-body-md text-primary outline-none data-[highlighted]:bg-subtle">
                <RadixSelect.ItemText>{o.label}</RadixSelect.ItemText>
              </RadixSelect.Item>
            ))}
          </RadixSelect.Viewport>
        </RadixSelect.Content>
      </RadixSelect.Portal>
    </RadixSelect.Root>
  )
}
