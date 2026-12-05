import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from '../icons/Icon'
import type { IconName } from '../icons/icon-map'
import { IconButton } from './Button'

export type MapPinKind = 'warehouse' | 'drop' | 'vehicle' | 'alert' | 'stop' | 'aiStop'
export type MapTone = 'ontime' | 'warn' | 'danger' | 'ai' | 'brand' | 'neutral'

/** A marker in the map's 1000 x 600 coordinate space. */
export interface MapPin {
  id: string
  x: number
  y: number
  kind: MapPinKind
  tone?: MapTone
  /** Number shown in a stop marker. */
  num?: number
  icon?: IconName
  label?: string
}

/** A route line. */
export interface MapRoute {
  d: string
  tone: 'current' | 'ai' | 'delayed' | 'optimized' | 'plan'
}

const TONE_FILL: Record<MapTone, string> = {
  ontime: 'bg-ff-success-500', warn: 'bg-ff-warning-500', danger: 'bg-ff-danger-500',
  ai: 'bg-ff-brand-500', brand: 'bg-ff-brand-500', neutral: 'bg-inverse',
}
const PIN_ICON: Record<MapPinKind, IconName> = { warehouse: 'warehouse', drop: 'package', vehicle: 'truck', alert: 'alert', stop: 'pin', aiStop: 'pin' }

/**
 * The one map. Static Bay Area surface drawn as SVG (no tiles, no map SDK). Pins, routes, a legend strip
 * under the surface (never over a pin) and zoom / recenter / layers controls.
 */
export function NetworkMap({ routes = [], pins = [], legend, controls = true, label, height = 'h-full', className, children }: {
  routes?: MapRoute[]
  pins?: MapPin[]
  legend?: ReactNode
  controls?: boolean
  label: string
  height?: string
  className?: string
  children?: ReactNode
}) {
  return (
    <figure aria-label={label} className={cn('flex flex-col overflow-hidden rounded-card bg-canvas', height, className)}>
      <div className="relative min-h-0 flex-1">
        <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden focusable="false">
          <rect width="1000" height="600" fill="#eeeeec" />
          <path d="M0 0H300V120L260 170L300 260L240 340L270 430L210 600H0Z" fill="#e7e7e4" />
          <path d="M300 170C360 150 420 190 430 250C440 320 400 360 430 420C460 470 420 540 360 600H210L240 340L300 260Z" fill="#dfe4e6" />
          <path d="M600 0C640 60 630 120 680 170C720 210 700 260 740 300C770 330 790 380 800 420L820 600H520C540 520 560 480 560 420C560 360 520 320 540 270C560 220 520 160 540 110C560 60 560 30 600 0Z" fill="#dfe4e6" />
          <g stroke="#ffffff" strokeWidth="5" fill="none" vectorEffect="non-scaling-stroke">
            <path d="M0 210H1000" /><path d="M0 470H1000" /><path d="M120 0V600" /><path d="M460 0V600" />
            <path d="M700 0V600" /><path d="M880 0V600" /><path d="M0 80L1000 120" /><path d="M0 360L1000 420" />
          </g>
          <g stroke="#55565c" strokeWidth="3" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity="0.8">
            <path d="M80 60L330 260L470 380L690 330L960 360" /><path d="M200 0L330 260L380 560" />
            <path d="M500 40L540 260L600 470L640 600" /><path d="M120 300L470 170L1000 180" /><path d="M700 0L690 330" />
          </g>
          {routes.map((r, i) => (
            <path
              key={i}
              d={r.d}
              vectorEffect="non-scaling-stroke"
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={cn(
                (r.tone === 'current' || r.tone === 'plan') && 'stroke-ff-neutral-500',
                (r.tone === 'ai' || r.tone === 'optimized') && 'stroke-ff-brand-500',
                r.tone === 'delayed' && 'stroke-ff-danger-500',
              )}
              strokeWidth={r.tone === 'ai' || r.tone === 'optimized' ? 4 : 3.5}
              strokeDasharray={r.tone === 'ai' ? '2 9' : r.tone === 'current' || r.tone === 'plan' ? '1 7' : undefined}
            />
          ))}
        </svg>

        {pins.map((p) => <Pin key={p.id} pin={p} />)}

        {controls && (
          <div className="absolute bottom-3 start-3 flex gap-1">
            <IconButton size="sm" icon="plus" label="Zoom in" />
            <IconButton size="sm" icon="minus" label="Zoom out" />
            <IconButton size="sm" icon="gps" label="Recenter" />
            <IconButton size="sm" icon="layers" label="Layers" />
            <IconButton size="sm" icon="expand" label="Full screen" />
          </div>
        )}
        {children}
      </div>

      {legend && <figcaption className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line bg-surface px-4 py-2 text-caption text-primary">{legend}</figcaption>}
    </figure>
  )
}

function Pin({ pin }: { pin: MapPin }) {
  const style = { left: `${pin.x / 10}%`, top: `${pin.y / 6}%` }
  const fill = TONE_FILL[pin.tone ?? 'neutral']
  if (pin.kind === 'stop' || pin.num !== undefined) {
    return <span style={style} className={cn('absolute -translate-x-1/2 -translate-y-1/2 inline-flex size-6 items-center justify-center rounded-full text-caption font-semibold text-white ring-2 ring-white', fill)}>{pin.num}</span>
  }
  if (pin.kind === 'vehicle') {
    return (
      <span style={style} className="absolute -translate-x-1/2 -translate-y-1/2 inline-flex size-6 items-center justify-center rounded-full bg-surface text-primary shadow-drop-sm ring-2 ring-white">
        <span className={cn('absolute -end-0.5 -top-0.5 size-2 rounded-full ring-1 ring-white', fill)} />
        <Icon name="truck" size={12} />
      </span>
    )
  }
  if (pin.kind === 'alert') {
    return <span style={style} className="absolute -translate-x-1/2 -translate-y-1/2 inline-flex size-8 items-center justify-center rounded-full bg-ff-danger-500 text-white shadow-drop-md ring-2 ring-white"><Icon name="alert" size={14} /></span>
  }
  if (pin.kind === 'warehouse') {
    return <span style={style} className="absolute -translate-x-1/2 -translate-y-1/2 inline-flex size-7 items-center justify-center rounded-full bg-inverse text-white shadow-drop-md ring-2 ring-white"><Icon name="warehouse" size={13} /></span>
  }
  return <span style={style} className={cn('absolute -translate-x-1/2 -translate-y-1/2 inline-flex size-7 items-center justify-center rounded-full text-white shadow-drop-sm ring-2 ring-white', fill)}><Icon name={PIN_ICON[pin.kind]} size={13} /></span>
}
