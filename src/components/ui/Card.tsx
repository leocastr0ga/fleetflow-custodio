import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  /** subtle = grey settings card; surface = white card with a hairline border; inverse = dark panel. */
  tone?: 'subtle' | 'surface' | 'inverse' | 'brand'
  padded?: boolean
  children?: ReactNode
}

const TONE = {
  subtle: 'bg-subtle',
  surface: 'bg-surface border border-line',
  inverse: 'bg-inverse text-inverse-text',
  brand: 'bg-ff-ai-50 border border-ff-brand-100',
} as const

export function Card({ tone = 'subtle', padded = true, className, children, ...rest }: CardProps) {
  return (
    <div className={cn('rounded-card', TONE[tone], padded && 'p-5', className)} {...rest}>
      {children}
    </div>
  )
}

/** Card header row: title on the left, optional action on the right. */
export function CardHeader({ title, description, action }: { title: ReactNode; description?: ReactNode; action?: ReactNode }) {
  return (
    <div className="mb-4 flex items-start justify-between gap-4">
      <div className="min-w-0">
        <h2 className="text-h2 text-primary">{title}</h2>
        {description && <p className="mt-0.5 text-body-sm text-secondary">{description}</p>}
      </div>
      {action}
    </div>
  )
}
