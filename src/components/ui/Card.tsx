import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '../../lib/cn'

export interface CardProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** subtle = grey panel (default); surface = white with hairline border; inverse = dark; brand = AI tint. */
  tone?: 'subtle' | 'surface' | 'inverse' | 'brand'
  padded?: boolean
  /** Header slot: title on the left. */
  title?: ReactNode
  description?: ReactNode
  /** Header slot: action on the right. */
  action?: ReactNode
  children?: ReactNode
}

const TONE = {
  subtle: 'bg-subtle',
  surface: 'bg-surface border border-line',
  inverse: 'bg-inverse text-inverse-text',
  brand: 'bg-ff-ai-50 border border-ff-brand-100',
} as const

/** The one content card. Panels, metric blocks and detail cards are all Cards. */
export function Card({ tone = 'subtle', padded = true, title, description, action, className, children, ...rest }: CardProps) {
  const header = title || action
  return (
    <div className={cn('rounded-card', TONE[tone], padded && 'p-5', className)} {...rest}>
      {header && (
        <div className="mb-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            {title && <h2 className="text-h2 text-primary">{title}</h2>}
            {description && <p className="mt-0.5 text-body-sm text-secondary">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </div>
  )
}

/** Header row for a Card whose header is rendered outside the Card props. Prefer the title/action props. */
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
