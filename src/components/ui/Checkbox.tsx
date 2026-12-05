import * as RadixCheckbox from '@radix-ui/react-checkbox'
import { Icon } from '../icons/Icon'

/** Checkbox with its visible label. The label is clickable and is the accessible name. */
export function Checkbox({ checked, defaultChecked, onCheckedChange, label, disabled, className, hideLabel }: {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (v: boolean) => void
  label: string
  disabled?: boolean
  className?: string
  /** Keep the label as accessible name only (e.g. table row selection). */
  hideLabel?: boolean
}) {
  return (
    <label className={`inline-flex cursor-pointer items-start gap-2.5 text-body-sm text-primary has-[[data-disabled]]:cursor-not-allowed has-[[data-disabled]]:opacity-50 ${className ?? ''}`}>
      <RadixCheckbox.Root
        aria-label={hideLabel ? label : undefined}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={(v) => onCheckedChange?.(v === true)}
        disabled={disabled}
        className="focus-ring mt-0.5 inline-flex size-4 shrink-0 items-center justify-center rounded-xs border border-strong bg-surface data-[state=checked]:border-ff-brand-500 data-[state=checked]:bg-ff-brand-500 data-[state=checked]:text-white disabled:opacity-50"
      >
        <RadixCheckbox.Indicator>
          <Icon name="check" size={12} weight="bold" />
        </RadixCheckbox.Indicator>
      </RadixCheckbox.Root>
      {!hideLabel && <span>{label}</span>}
    </label>
  )
}
