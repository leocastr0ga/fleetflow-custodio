import * as RadixDialog from '@radix-ui/react-dialog'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from '../icons/Icon'

export interface DialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  title: ReactNode
  description?: ReactNode
  /** Footer buttons, right-aligned. */
  footer?: ReactNode
  size?: 'sm' | 'md' | 'lg'
  children?: ReactNode
}

const WIDTH = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl' } as const

export function Dialog({ open, onOpenChange, title, description, footer, size = 'md', children }: DialogProps) {
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="fixed inset-0 z-40 bg-black/30 animate-fade-in" />
        <RadixDialog.Content className={cn('fixed start-1/2 top-1/2 z-50 flex max-h-[85vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col rounded-panel bg-surface shadow-drop-lg animate-scale-in rtl:translate-x-1/2', WIDTH[size])}>
          <div className="flex items-start justify-between gap-4 px-6 pb-2 pt-6">
            <div className="min-w-0">
              <RadixDialog.Title className="text-h2 text-primary">{title}</RadixDialog.Title>
              {description && <RadixDialog.Description className="mt-1 text-body-sm text-secondary">{description}</RadixDialog.Description>}
            </div>
            <RadixDialog.Close aria-label="Close" className="focus-ring inline-flex size-8 shrink-0 items-center justify-center rounded-full text-secondary hover:bg-muted">
              <Icon name="close" size={16} />
            </RadixDialog.Close>
          </div>
          <div className="overflow-y-auto px-6 py-3">{children}</div>
          {footer && <div className="flex flex-wrap items-center justify-end gap-2 px-6 pb-6 pt-3">{footer}</div>}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  )
}
