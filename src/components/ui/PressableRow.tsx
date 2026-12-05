import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Row-like control (list item, table row trigger). The only kit element that stands in for a link-like button in pages. */
export function PressableRow({ children, className, ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button type="button" className={cn('focus-ring flex w-full items-center gap-3 rounded-md text-start transition-colors hover:bg-subtle', className)} {...rest}>
      {children}
    </button>
  )
}
