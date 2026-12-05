import * as RadixRadio from '@radix-ui/react-radio-group'
import { cn } from '../../lib/cn'

export interface RadioOption { value: string; label: string; hint?: string; disabled?: boolean }

export function RadioGroup({ value, onValueChange, options, label, orientation = 'horizontal' }: {
  value: string
  onValueChange: (v: string) => void
  options: RadioOption[]
  label: string
  orientation?: 'horizontal' | 'vertical'
}) {
  return (
    <RadixRadio.Root aria-label={label} value={value} onValueChange={onValueChange} className={cn('flex gap-2', orientation === 'vertical' ? 'flex-col' : 'flex-wrap')}>
      {options.map((o) => (
        <label key={o.value} className={cn('focus-ring flex cursor-pointer items-center gap-2 rounded-full border border-strong bg-surface px-3 py-1.5 text-body-sm text-primary has-[[data-state=checked]]:border-ff-brand-500 has-[[data-state=checked]]:bg-ff-brand-50 has-[:disabled]:opacity-50')}>
          <RadixRadio.Item value={o.value} disabled={o.disabled} className="inline-flex size-4 items-center justify-center rounded-full border border-strong bg-surface data-[state=checked]:border-ff-brand-500">
            <RadixRadio.Indicator className="block size-2 rounded-full bg-ff-brand-500" />
          </RadixRadio.Item>
          <span>{o.label}</span>
          {o.hint && <span className="text-tertiary">{o.hint}</span>}
        </label>
      ))}
    </RadixRadio.Root>
  )
}
