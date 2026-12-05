import * as RadixDialog from '@radix-ui/react-dialog'
import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from '../icons/Icon'

export type ModalSize = 'sm' | 'md' | 'lg' | 'xl'
/** center = dialog; end = full-height side sheet; top-end = floating panel under the header. */
export type ModalPlacement = 'center' | 'end' | 'top-end'

export interface ModalProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  /** Header slot: title (required), optional eyebrow above it and description below it. */
  title: ReactNode
  eyebrow?: ReactNode
  description?: ReactNode
  /** Body slot. */
  children?: ReactNode
  /** Footer slot, right-aligned. */
  footer?: ReactNode
  size?: ModalSize
  placement?: ModalPlacement
  /** Accessible name when the visible title is not enough. */
  label?: string
}

const WIDTH: Record<ModalSize, string> = { sm: 'max-w-md', md: 'max-w-lg', lg: 'max-w-2xl', xl: 'max-w-4xl' }
const PLACEMENT: Record<ModalPlacement, string> = {
  center: 'start-1/2 top-1/2 max-h-[85vh] w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2 rounded-panel',
  end: 'inset-y-2 end-2 max-h-none w-[min(28rem,calc(100%-1rem))] rounded-panel',
  'top-end': 'end-4 top-16 max-h-[70vh] w-[min(22rem,calc(100%-2rem))] rounded-card',
}

/** The one modal of the app (Radix Dialog). Every dialog and overlay form uses it. */
export function Modal({ open, onOpenChange, title, eyebrow, description, children, footer, size = 'md', placement = 'center', label }: ModalProps) {
  return (
    <RadixDialog.Root open={open} onOpenChange={onOpenChange}>
      <RadixDialog.Portal>
        <RadixDialog.Overlay className="fixed inset-0 z-40 bg-black/30 animate-fade-in" />
        <RadixDialog.Content
          aria-label={label}
          className={cn('fixed z-50 flex flex-col bg-surface shadow-drop-lg animate-scale-in', PLACEMENT[placement], placement === 'center' && WIDTH[size])}
        >
          <header className="flex items-start justify-between gap-4 px-6 pb-2 pt-6">
            <div className="min-w-0">
              {eyebrow && <div className="mb-1 text-overline uppercase text-tertiary">{eyebrow}</div>}
              <RadixDialog.Title className="text-h2 text-primary">{title}</RadixDialog.Title>
              {description && <RadixDialog.Description className="mt-1 text-body-sm text-secondary">{description}</RadixDialog.Description>}
            </div>
            <RadixDialog.Close aria-label="Close" className="focus-ring inline-flex size-8 shrink-0 items-center justify-center rounded-full text-secondary hover:bg-muted">
              <Icon name="close" size={16} />
            </RadixDialog.Close>
          </header>
          <div className="min-h-0 overflow-y-auto px-6 py-3">{children}</div>
          {footer && <footer className="flex flex-wrap items-center justify-end gap-2 px-6 pb-6 pt-3">{footer}</footer>}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  )
}
