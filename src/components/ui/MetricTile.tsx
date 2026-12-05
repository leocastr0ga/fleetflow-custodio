import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export function MetricTile({ label, value, sub, delta, className }: { label: ReactNode; value: ReactNode; sub?: ReactNode; delta?: ReactNode; className?: string }) {
  return (
    <div className={cn('min-w-0', className)}>
      <div className="text-overline uppercase text-tertiary">{label}</div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-metric-lg tabular text-primary">{value}</span>
        {delta}
      </div>
      {sub && <div className="mt-1 text-caption text-secondary">{sub}</div>}
    </div>
  )
}
