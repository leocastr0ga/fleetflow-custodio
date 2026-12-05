import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/**
 * Selectable card: one option of a card-style single choice (e.g. the AI autonomy level).
 * Put several inside an element with role="radiogroup" and an aria-label.
 */
export function ChoiceCard({ selected, onSelect, children, className }: {
  selected: boolean
  onSelect: () => void
  children: ReactNode
  className?: string
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={cn(
        'focus-ring flex flex-col items-start gap-2 rounded-card border p-4 text-start transition-colors',
        selected ? 'border-ff-brand-500 bg-ff-ai-50 shadow-brand' : 'border-line bg-subtle hover:bg-muted',
        className,
      )}
    >
      {children}
    </button>
  )
}
