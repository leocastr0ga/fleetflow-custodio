import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

export function KeyValueRow({ label, value, className }: { label: ReactNode; value: ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-center justify-between gap-4 border-b border-line py-3 last:border-b-0', className)}>
      <dt className="text-body-md text-secondary">{label}</dt>
      <dd className="text-end text-body-md text-primary tabular">{value}</dd>
    </div>
  )
}
