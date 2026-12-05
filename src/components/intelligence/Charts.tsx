// Hand-built SVG charts (line, bars, donut). No chart library. Colors follow the FleetFlow tokens.
import { useLayoutEffect, useRef, useState } from 'react'
import type { KeyboardEvent, MouseEvent, ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** Measures the element's width so the SVG viewBox matches its pixels (text stays at 1:1 scale). */
function useMeasuredWidth<T extends HTMLElement>(fallback = 600) {
  const ref = useRef<T | null>(null)
  const [width, setWidth] = useState(fallback)
  useLayoutEffect(() => {
    const el = ref.current
    if (!el) return
    setWidth(Math.max(240, Math.round(el.clientWidth || fallback)))
    const ro = new ResizeObserver(([entry]) => setWidth(Math.max(240, Math.round(entry.contentRect.width))))
    ro.observe(el)
    return () => ro.disconnect()
  }, [fallback])
  return [ref, width] as const
}

const INK = '#111113'
const TERTIARY = '#909097'
const LINE = '#e9e9e6'
const SUCCESS = '#18a058'
const DANGER = '#f0484a'
const BAR = '#d6d6d2'

/** Line chart with an optional dashed target and a hover/focus tooltip. */
export function LineChart({ values, labels, min, max, ticks, target, targetLabel, initialIndex, tooltip, ariaLabel }: {
  values: number[]
  labels: { index: number; text: string }[]
  min: number
  max: number
  ticks: number[]
  target?: number
  targetLabel?: string
  initialIndex: number
  tooltip: (index: number) => ReactNode
  ariaLabel: string
}) {
  const [active, setActive] = useState(initialIndex)
  const [boxRef, W] = useMeasuredWidth<HTMLDivElement>()
  const H = 240, L = 36, R = 8, T = 10, B = 26
  const x = (i: number) => L + (i / (values.length - 1)) * (W - L - R)
  const y = (v: number) => T + (1 - (v - min) / (max - min)) * (H - T - B)
  const path = values.map((v, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')
  const area = `${path} L${x(values.length - 1).toFixed(1)},${y(min).toFixed(1)} L${x(0).toFixed(1)},${y(min).toFixed(1)} Z`
  const onMove = (e: MouseEvent<SVGSVGElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const px = ((e.clientX - rect.left) / rect.width) * W
    const i = Math.round(((px - L) / (W - L - R)) * (values.length - 1))
    setActive(Math.min(values.length - 1, Math.max(0, i)))
  }
  const onKey = (e: KeyboardEvent<SVGSVGElement>) => {
    if (e.key === 'ArrowRight') setActive((a) => Math.min(values.length - 1, a + 1))
    if (e.key === 'ArrowLeft') setActive((a) => Math.max(0, a - 1))
  }
  return (
    <div ref={boxRef} className="relative">
      <svg role="img" aria-label={ariaLabel} tabIndex={0} viewBox={`0 0 ${W} ${H}`} className="focus-ring block h-auto w-full rounded-sm" onMouseMove={onMove} onMouseLeave={() => setActive(initialIndex)} onKeyDown={onKey}>
        {ticks.map((t) => (
          <g key={t}>
            <line x1={L} x2={W - R} y1={y(t)} y2={y(t)} stroke={LINE} strokeDasharray="3 4" />
            <text x={0} y={y(t) + 4} fontSize="11" fill={TERTIARY}>{t}</text>
          </g>
        ))}
        {target !== undefined && (
          <>
            <line x1={L} x2={W - R} y1={y(target)} y2={y(target)} stroke={SUCCESS} strokeDasharray="4 4" />
            <text x={L + 4} y={y(target) - 5} fontSize="11" fill={SUCCESS}>{targetLabel}</text>
          </>
        )}
        <path d={area} fill="#f1f1ef" />
        <path d={path} fill="none" stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
        <line x1={x(active)} x2={x(active)} y1={T} y2={H - B} stroke={TERTIARY} strokeWidth="1" />
        <circle cx={x(active)} cy={y(values[active])} r="4" fill="#fff" stroke={INK} strokeWidth="2" />
        {labels.map((l) => (
          <text key={l.index} x={x(l.index)} y={H - 6} fontSize="11" fill={TERTIARY} textAnchor={l.index === 0 ? 'start' : l.index === values.length - 1 ? 'end' : 'middle'}>{l.text}</text>
        ))}
      </svg>
      <div className="pointer-events-none absolute" style={{ left: `${(x(active) / W) * 100}%`, top: `${(y(values[active]) / H) * 100}%`, transform: 'translate(-50%, -115%)' }}>
        {tooltip(active)}
      </div>
    </div>
  )
}

/** Vertical bars with a red "delayed" cap. The last bar is drawn in ink (today). */
export function BarChart({ data, ticks, max, ariaLabel, tooltip }: {
  data: { label: string; total: number; delayed: number }[]
  ticks: { value: number; text: string }[]
  max: number
  ariaLabel: string
  tooltip?: ReactNode
}) {
  const [boxRef, W] = useMeasuredWidth<HTMLDivElement>()
  const H = 220, L = 40, R = 4, T = 6, B = 24
  const n = data.length
  const slot = (W - L - R) / n
  const bw = slot * 0.66
  const y = (v: number) => T + (1 - v / max) * (H - T - B)
  return (
    <div ref={boxRef} className="relative">
      <svg role="img" aria-label={ariaLabel} viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full">
        {ticks.map((t) => (
          <g key={t.value}>
            <line x1={L} x2={W - R} y1={y(t.value)} y2={y(t.value)} stroke={LINE} strokeDasharray="3 4" />
            <text x={0} y={y(t.value) + 4} fontSize="11" fill={TERTIARY}>{t.text}</text>
          </g>
        ))}
        {data.map((d, i) => {
          const last = i === n - 1
          const x0 = L + i * slot + (slot - bw) / 2
          const h = (d.total / max) * (H - T - B)
          const capH = Math.max(3, (d.delayed / max) * (H - T - B))
          return (
            <g key={d.label}>
              <rect x={x0} y={y(d.total)} width={bw} height={h} rx="3" fill={last ? INK : BAR} />
              <rect x={x0} y={y(d.total)} width={bw} height={capH} rx="2" fill={DANGER} />
              {(i % 2 === 0 || last) && (
                <text x={x0 + bw / 2} y={H - 6} fontSize="11" fill={last ? INK : TERTIARY} textAnchor="middle">{d.label}</text>
              )}
            </g>
          )
        })}
      </svg>
      {tooltip}
    </div>
  )
}

/** Donut with the central figure. Segments are {count,color}. */
export function Donut({ segments, children, size = 150, stroke = 22 }: { segments: { count: number; color: string }[]; children?: ReactNode; size?: number; stroke?: number }) {
  const total = segments.reduce((a, s) => a + s.count, 0)
  const r = (size - stroke) / 2
  const c = 2 * Math.PI * r
  let acc = 0
  return (
    <div className="relative inline-flex shrink-0 items-center justify-center" style={{ width: size, height: size }}>
      <svg viewBox={`0 0 ${size} ${size}`} width={size} height={size} className="-rotate-90" aria-hidden="true">
        {segments.map((s) => {
          const len = (s.count / total) * c
          const el = (
            <circle key={s.color} cx={size / 2} cy={size / 2} r={r} fill="none" stroke={s.color} strokeWidth={stroke} strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-acc} />
          )
          acc += len
          return el
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">{children}</div>
    </div>
  )
}

export function ChartLegendDot({ color, className }: { color: string; className?: string }) {
  return <span className={cn('inline-block size-2.5 shrink-0 rounded-full', className)} style={{ background: color }} aria-hidden="true" />
}
