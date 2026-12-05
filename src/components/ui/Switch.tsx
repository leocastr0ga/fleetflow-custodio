import * as RadixSwitch from '@radix-ui/react-switch'
import { cn } from '../../lib/cn'

export function Switch({ checked, defaultChecked, onCheckedChange, disabled, label }: {
  checked?: boolean
  defaultChecked?: boolean
  onCheckedChange?: (v: boolean) => void
  disabled?: boolean
  label: string
}) {
  return (
    <RadixSwitch.Root
      aria-label={label}
      checked={checked}
      defaultChecked={defaultChecked}
      onCheckedChange={onCheckedChange}
      disabled={disabled}
      className={cn('focus-ring relative inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full bg-strong transition-colors data-[state=checked]:bg-ff-brand-500 disabled:cursor-not-allowed disabled:opacity-50')}
    >
      <RadixSwitch.Thumb className="block size-4 translate-x-0.5 rounded-full bg-white shadow-drop-sm transition-transform rtl:-translate-x-0.5 data-[state=checked]:translate-x-[18px] rtl:data-[state=checked]:-translate-x-[18px]" />
    </RadixSwitch.Root>
  )
}
