import type { InputHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

export function TextField({ label, hint, className, id, ...rest }: InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string }) {
  return (
    <label className={cn('flex flex-col gap-1.5', className)}>
      <span className="text-body-sm font-medium text-primary">{label}</span>
      <input
        id={id}
        className="focus-ring h-10 rounded-md border border-strong bg-surface px-3 text-body-md text-primary placeholder:text-tertiary disabled:bg-subtle disabled:text-tertiary"
        {...rest}
      />
      {hint && <span className="text-caption text-secondary">{hint}</span>}
    </label>
  )
}
