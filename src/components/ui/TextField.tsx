import type { InputHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '../../lib/cn'

const CONTROL = 'focus-ring w-full rounded-md border border-strong bg-surface text-body-md text-primary placeholder:text-tertiary disabled:bg-subtle disabled:text-tertiary aria-[invalid=true]:border-ff-danger-500'

/** Single-line text input. Put it inside a Field for label and hint. */
export function TextField({ className, ...rest }: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(CONTROL, 'h-10 px-3', className)} {...rest} />
}

/** Multi-line text input. Put it inside a Field for label and hint. */
export function Textarea({ className, ...rest }: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(CONTROL, 'min-h-24 px-3 py-2', className)} {...rest} />
}
