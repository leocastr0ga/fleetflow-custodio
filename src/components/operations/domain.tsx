import { Icon } from '../icons/Icon'
import type { IconName } from '../icons/icon-map'
import { cn } from '../../lib/cn'

/** Three-bar shipment risk meter (Low / Medium / High). Operations-only domain mark. */
export function RiskMeter({ level, label }: { level: 'low' | 'medium' | 'high'; label: string }) {
  const lit = level === 'high' ? 3 : level === 'medium' ? 2 : 1
  const color = level === 'high' ? 'bg-ff-danger-500' : level === 'medium' ? 'bg-ff-warning-500' : 'bg-ff-success-500'
  const text = level === 'high' ? 'text-ff-danger-700' : level === 'medium' ? 'text-ff-warning-700' : 'text-ff-success-700'
  return (
    <span className={cn('inline-flex items-center gap-2 text-body-sm font-medium', text)}>
      <span aria-hidden className="inline-flex h-3 items-end gap-px">
        {[1, 2, 3].map((i) => (
          <span key={i} className={cn('w-1 rounded-sm', i === 1 ? 'h-1.5' : i === 2 ? 'h-2.5' : 'h-3', i <= lit ? color : 'bg-strong')} />
        ))}
      </span>
      {label}
    </span>
  )
}

/** Customer brand mark: colored square with a white glyph (data-driven color and size). */
export function CustomerTile({ color, icon, size = 28 }: { color: string; icon: IconName; size?: number }) {
  return (
    <span style={{ backgroundColor: color, width: size, height: size }} className="inline-flex shrink-0 items-center justify-center rounded-md text-white">
      <Icon name={icon} size={Math.round(size * 0.5)} />
    </span>
  )
}
