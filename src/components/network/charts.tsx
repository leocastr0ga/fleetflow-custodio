import { useState } from 'react'
import { cn } from '../../lib/cn'

/** Stacked bars (driving + idle) with a dashed target line. Values in hours. */
export function EngineHoursChart({ labels, driving, idle, target, todayIndex, ariaLabel, tooltip }: {
  labels: string[]
  driving: number[]
  idle: number[]
  target: number
  todayIndex: number
  ariaLabel: string
  tooltip: (i: number) => { title: string; rows: { label: string; value: string; tone: 'ink' | 'muted' | 'ok' }[] }
}) {
  const [hover, setHover] = useState<number | null>(null)
  const W = 640
  const H = 220
  const padL = 36
  const padB = 22
  const max = 12
  const plotH = H - padB - 8
  const y = (v: number) => 8 + plotH - (v / max) * plotH
  const slot = (W - padL) / labels.length
  const barW = slot * 0.5
  const ticks = [8, 10, 12]
  const h = hover ?? null
  return (
    <div className="relative" role="img" aria-label={ariaLabel}>
      <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" aria-hidden="true">
        {ticks.map((tk) => (
          <g key={tk}>
            <line x1={padL} x2={W} y1={y(tk)} y2={y(tk)} className="stroke-line" strokeDasharray={tk === target ? '6 4' : undefined} stroke={tk === target ? '#18a058' : undefined} />
            <text x={0} y={y(tk) + 4} className="fill-tertiary text-overline">{tk}h</text>
          </g>
        ))}
        {labels.map((_, i) => {
          const cx = padL + slot * i + slot / 2
          const x = cx - barW / 2
          const isToday = i === todayIndex
          return (
            <g key={labels[i]} onMouseEnter={() => setHover(i)} onMouseLeave={() => setHover(null)}>
              <rect x={padL + slot * i} y={8} width={slot} height={plotH} fill="transparent" />
              <rect x={x} y={y(driving[i] + idle[i])} width={barW} height={(idle[i] / max) * plotH} rx={3} className="fill-ff-neutral-50" />
              <rect x={x} y={y(driving[i])} width={barW} height={(driving[i] / max) * plotH} rx={3} fill={isToday ? '#6c3bff' : '#111113'} />
            </g>
          )
        })}
        {labels.map((l, i) => (i % 2 === 0 ? <text key={`l-${l}`} x={padL + slot * i + slot / 2} y={H - 4} textAnchor="middle" className="fill-tertiary text-overline">{l}</text> : null))}
      </svg>
      {h !== null && (
        <div
          className="pointer-events-none absolute top-2 rounded-md bg-inverse px-3 py-2 text-caption text-inverse-text shadow-drop-md"
          style={{ left: `${Math.min(70, ((padL + slot * h + slot / 2) / W) * 100)}%` }}
        >
          <div className="mb-1 font-medium">{tooltip(h).title}</div>
          {tooltip(h).rows.map((r) => (
            <div key={r.label} className="flex items-center gap-2">
              <span className={cn('size-1.5 rounded-full', r.tone === 'ink' ? 'bg-white' : r.tone === 'ok' ? 'bg-ff-success-500' : 'bg-ff-neutral-500')} />
              <span className="flex-1 text-inverse-muted">{r.label}</span>
              <span className="tabular">{r.value}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

/** Single-series line chart with a dashed target line and the last point marked. */
export function OnTimeLineChart({ points, target, ariaLabel, xLabels }: { points: { d: string; v: number }[]; target: number; ariaLabel: string; xLabels: [string, string, string] }) {
  const W = 640
  const H = 200
  const padL = 40
  const min = 92
  const max = 98
  const x = (i: number) => padL + (i / (points.length - 1)) * (W - padL - 8)
  const y = (v: number) => 8 + (1 - (v - min) / (max - min)) * (H - 36)
  const d = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ')
  const area = `${d} L${x(points.length - 1).toFixed(1)},${H - 28} L${x(0).toFixed(1)},${H - 28} Z`
  const last = points.length - 1
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-label={ariaLabel}>
      {[94, 96, 98].map((g) => (
        <g key={g}>
          <line x1={padL} x2={W} y1={y(g)} y2={y(g)} className="stroke-line" />
          <text x={0} y={y(g) + 4} className="fill-tertiary text-overline">{g}%</text>
        </g>
      ))}
      <line x1={padL} x2={W} y1={y(target)} y2={y(target)} stroke="#18a058" strokeDasharray="5 4" />
      <path d={area} fill="#6c3bff" fillOpacity={0.06} />
      <path d={d} fill="none" stroke="#111113" strokeWidth={2} strokeLinejoin="round" />
      <circle cx={x(last)} cy={y(points[last].v)} r={4.5} fill="#fff" stroke="#111113" strokeWidth={2} />
      <text x={x(0)} y={H - 4} className="fill-tertiary text-overline">{xLabels[0]}</text>
      <text x={x(Math.round(last / 2))} y={H - 4} textAnchor="middle" className="fill-tertiary text-overline">{xLabels[1]}</text>
      <text x={W} y={H - 4} textAnchor="end" className="fill-tertiary text-overline">{xLabels[2]}</text>
    </svg>
  )
}
