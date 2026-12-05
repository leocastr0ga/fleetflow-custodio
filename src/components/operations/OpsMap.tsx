import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'
import type { IconName } from '../icons/icon-map'
import { Icon } from '../icons/Icon'

/**
 * Static Bay Area surface: water, land, highways and local roads drawn as SVG, pins and vehicle
 * markers placed in a 1000 x 600 coordinate space. No map library, no tiles.
 */
export interface OpsPin {
  id: string
  x: number
  y: number
  kind: 'warehouse' | 'drop' | 'vehicle' | 'alert' | 'stop' | 'aiStop'
  tone?: 'ontime' | 'warn' | 'danger' | 'ai' | 'brand' | 'neutral'
  num?: number
  icon?: IconName
  label?: string
}

export interface OpsPath {
  d: string
  tone: 'current' | 'ai' | 'delayed' | 'optimized' | 'plan'
}

const TONE_FILL: Record<NonNullable<OpsPin['tone']>, string> = {
  ontime: 'bg-ff-success-500',
  warn: 'bg-ff-warning-500',
  danger: 'bg-ff-danger-500',
  ai: 'bg-ff-brand-500',
  brand: 'bg-ff-brand-500',
  neutral: 'bg-inverse',
}

const PIN_ICON: Record<OpsPin['kind'], IconName> = {
  warehouse: 'warehouse',
  drop: 'package',
  vehicle: 'truck',
  alert: 'alert',
  stop: 'pin',
  aiStop: 'pin',
}

export function OpsMap({
  pins = [],
  paths = [],
  height = 'h-full',
  controls = true,
  legend,
  children,
  className,
  label,
}: {
  pins?: OpsPin[]
  paths?: OpsPath[]
  height?: string
  controls?: boolean
  legend?: ReactNode
  children?: ReactNode
  className?: string
  label: string
}) {
  return (
    <div role="img" aria-label={label} className={cn('relative overflow-hidden bg-[#eeeeec]', height, className)}>
      <svg viewBox="0 0 1000 600" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden>
        {/* land blocks */}
        <rect width="1000" height="600" fill="#eeeeec" />
        <path d="M0 0H300V120L260 170L300 260L240 340L270 430L210 600H0Z" fill="#e7e7e4" />
        {/* water: the bay */}
        <path d="M300 170C360 150 420 190 430 250C440 320 400 360 430 420C460 470 420 540 360 600H210L240 340L300 260Z" fill="#dfe4e6" />
        <path d="M600 0C640 60 630 120 680 170C720 210 700 260 740 300C770 330 790 380 800 420L820 600H520C540 520 560 480 560 420C560 360 520 320 540 270C560 220 520 160 540 110C560 60 560 30 600 0Z" fill="#dfe4e6" />
        {/* local roads */}
        <g stroke="#ffffff" strokeWidth="5" fill="none" vectorEffect="non-scaling-stroke">
          <path d="M0 210H1000" />
          <path d="M0 470H1000" />
          <path d="M120 0V600" />
          <path d="M460 0V600" />
          <path d="M700 0V600" />
          <path d="M880 0V600" />
          <path d="M0 80L1000 120" />
          <path d="M0 360L1000 420" />
        </g>
        {/* highways */}
        <g stroke="#55565c" strokeWidth="3" fill="none" strokeLinecap="round" vectorEffect="non-scaling-stroke" opacity="0.8">
          <path d="M80 60L330 260L470 380L690 330L960 360" />
          <path d="M200 0L330 260L380 560" />
          <path d="M500 40L540 260L600 470L640 600" />
          <path d="M120 300L470 170L1000 180" />
          <path d="M700 0L690 330" />
        </g>
        {/* routes */}
        {paths.map((p, i) => (
          <path
            key={i}
            d={p.d}
            vectorEffect="non-scaling-stroke"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            className={cn(
              p.tone === 'current' && 'stroke-ff-neutral-500',
              p.tone === 'plan' && 'stroke-ff-neutral-500',
              p.tone === 'ai' && 'stroke-ff-brand-500',
              p.tone === 'optimized' && 'stroke-ff-brand-500',
              p.tone === 'delayed' && 'stroke-ff-danger-500',
            )}
            strokeWidth={p.tone === 'ai' || p.tone === 'optimized' ? 4 : 3.5}
            strokeDasharray={p.tone === 'ai' ? '2 9' : p.tone === 'current' || p.tone === 'plan' ? '1 7' : undefined}
          />
        ))}
      </svg>

      {pins.map((p) => (
        <Pin key={p.id} pin={p} />
      ))}

      {controls && (
        <div className="absolute end-3 top-3 flex flex-col overflow-hidden rounded-full border border-line bg-surface shadow-drop-sm">
          <ControlButton icon="plus" label="Zoom in" />
          <span className="h-px bg-line" />
          <ControlButton icon="minus" label="Zoom out" />
        </div>
      )}
      {controls && (
        <div className="absolute end-3 top-[calc(50%-40px)] flex flex-col gap-1.5">
          <ControlButton icon="gps" label="Recenter" round />
          <ControlButton icon="layers" label="Layers" round />
          <ControlButton icon="expand" label="Full screen" round />
        </div>
      )}

      {legend && <div className="absolute bottom-3 start-3 flex flex-wrap items-center gap-3 rounded-full bg-surface/95 px-3 py-1.5 text-caption text-primary shadow-drop-sm">{legend}</div>}
      {children}
    </div>
  )
}

function ControlButton({ icon, label, round }: { icon: IconName; label: string; round?: boolean }) {
  return (
    <button
      type="button"
      aria-label={label}
      className={cn('focus-ring inline-flex size-8 items-center justify-center bg-surface text-secondary hover:text-primary', round ? 'rounded-full border border-line shadow-drop-sm' : '')}
    >
      <Icon name={icon} size={14} />
    </button>
  )
}

function Pin({ pin }: { pin: OpsPin }) {
  const style = { left: `${pin.x / 10}%`, top: `${pin.y / 6}%` }
  const fill = TONE_FILL[pin.tone ?? 'neutral']

  if (pin.kind === 'stop' || pin.num !== undefined) {
    return (
      <span style={style} className={cn('absolute -translate-x-1/2 -translate-y-1/2 inline-flex size-6 items-center justify-center rounded-full text-caption font-semibold text-white ring-2 ring-white', fill === 'bg-inverse' ? 'bg-inverse' : fill)}>
        {pin.num}
      </span>
    )
  }

  if (pin.kind === 'vehicle') {
    return (
      <span style={style} className={cn('absolute -translate-x-1/2 -translate-y-1/2 inline-flex size-6 items-center justify-center rounded-full bg-surface text-primary shadow-drop-sm ring-2 ring-white')}>
        <span className={cn('absolute -top-0.5 -end-0.5 size-2 rounded-full ring-1 ring-white', fill)} />
        <Icon name="truck" size={12} />
      </span>
    )
  }

  if (pin.kind === 'alert') {
    return (
      <span style={style} className="absolute -translate-x-1/2 -translate-y-1/2 inline-flex size-8 items-center justify-center rounded-full bg-ff-danger-500 text-white shadow-drop-md ring-2 ring-white">
        <Icon name="alert" size={14} />
      </span>
    )
  }

  if (pin.kind === 'warehouse') {
    return (
      <span style={style} className="absolute -translate-x-1/2 -translate-y-1/2 inline-flex size-7 items-center justify-center rounded-full bg-inverse text-white shadow-drop-md ring-2 ring-white">
        <Icon name="warehouse" size={13} />
      </span>
    )
  }

  // drop-off: colored circle with a glyph
  return (
    <span style={style} className={cn('absolute -translate-x-1/2 -translate-y-1/2 inline-flex size-7 items-center justify-center rounded-full text-white shadow-drop-sm ring-2 ring-white', fill)}>
      <Icon name={PIN_ICON[pin.kind]} size={13} />
    </span>
  )
}
