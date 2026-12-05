import { cn } from '../../lib/cn'

export function Skeleton({ className }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn('rounded-sm bg-[linear-gradient(90deg,var(--color-muted)_25%,var(--color-subtle)_50%,var(--color-muted)_75%)] bg-[length:200%_100%] animate-shimmer', className)}
    />
  )
}
