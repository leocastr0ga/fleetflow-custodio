import type { CSSProperties } from 'react'
import type { IconWeight } from '@phosphor-icons/react'
import { ICON_MAP, type IconName } from './icon-map'
import { cn } from '../../lib/cn'

export interface IconProps {
  name: IconName
  size?: number
  /** Accessible name. Without it the icon is decorative (aria-hidden). */
  label?: string
  /** Flip horizontally in RTL, as the original does. Default true. */
  mirror?: boolean
  /** Phosphor weight. The original glyph set is filled, so the default is 'fill'. */
  weight?: IconWeight
  className?: string
  style?: CSSProperties
}

export function Icon({ name, size = 16, label, mirror = true, weight = 'fill', className, style }: IconProps) {
  const Cmp = ICON_MAP[name]
  return (
    <Cmp
      size={size}
      weight={weight}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      className={cn('shrink-0', mirror && 'rtl:-scale-x-100', className)}
      style={style}
    />
  )
}
