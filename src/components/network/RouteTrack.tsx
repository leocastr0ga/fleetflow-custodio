import { useTranslation } from 'react-i18next'
import { Icon } from '../icons/Icon'
import { cn } from '../../lib/cn'

export interface TrackStop { name: string; time: string; pos: number; state: 'done' | 'current' | 'todo'; note?: string; noteTone?: 'danger' | 'warn' }

/** Horizontal route track: completed stops in ink, the live position with a dashed detour arc, the rest in grey. */
export function RouteTrack({ stops, detourLabel, detourFrom, detourTo }: { stops: TrackStop[]; detourLabel: string; detourFrom: number; detourTo: number }) {
  const { t } = useTranslation()
  const current = stops.find((s) => s.state === 'current')
  return (
    <div className="relative mt-10 px-2" aria-label={t('network.drivers.detail.routeLabel')}>
      {/* detour arc */}
      <svg viewBox="0 0 100 30" preserveAspectRatio="none" className="pointer-events-none absolute inset-x-2 -top-6 h-14 w-[calc(100%-1rem)] overflow-visible" aria-hidden="true">
        <path d={`M${detourFrom},26 Q${(detourFrom + detourTo) / 2},-4 ${detourTo},26`} fill="none" stroke="#6c3bff" strokeWidth={0.6} strokeDasharray="1.2 1.2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="absolute start-1/2 -top-8 -translate-x-1/2 rtl:translate-x-1/2">
        <span className="inline-flex items-center gap-2 rounded-full bg-surface px-2.5 py-1 text-caption font-medium text-ff-brand-600 shadow-drop-sm">
          <Icon name="aiBrain" size={12} />
          {detourLabel}
        </span>
      </div>
      <div className="relative h-1.5">
        <div className="absolute inset-0 rounded-full bg-strong" />
        {current && <div className="absolute start-0 top-0 h-full rounded-full bg-inverse" style={{ width: `${current.pos}%` }} />}
        <div className="absolute top-0 h-full rounded-full bg-ff-danger-500" style={{ insetInlineStart: `${current?.pos ?? 0}%`, width: '20%' }} />
        {stops.map((s) => (
          <span
            key={s.name}
            className={cn('absolute top-1/2 size-3 -translate-x-1/2 -translate-y-1/2 rounded-full rtl:translate-x-1/2', s.state === 'todo' ? 'border-2 border-strong bg-surface' : 'bg-inverse', s.state === 'current' && 'size-7 border-2 border-surface bg-ff-brand-500 text-white')}
            style={{ insetInlineStart: `${s.pos}%` }}
          >
            {s.state === 'current' && <Icon name="truck" size={14} className="absolute inset-0 m-auto text-white" />}
          </span>
        ))}
      </div>
      <div className="relative mt-3 h-14">
        {stops.map((s) => (
          <div key={s.name} className={cn('absolute top-0 -translate-x-1/2 text-center rtl:translate-x-1/2', s.pos === 0 && 'translate-x-0 rtl:translate-x-0 text-start', s.pos === 100 && '-translate-x-full text-end rtl:translate-x-full')} style={{ insetInlineStart: `${s.pos}%` }}>
            <div className={cn('whitespace-nowrap text-body-sm', s.state === 'current' ? 'font-medium text-primary' : 'text-primary')}>{s.name}</div>
            <div className="whitespace-nowrap text-caption tabular text-tertiary">{s.time}</div>
            {s.note && <div className={cn('whitespace-nowrap text-caption', s.noteTone === 'danger' ? 'text-ff-danger-500' : 'text-ff-warning-700')}>{s.note}</div>}
          </div>
        ))}
      </div>
    </div>
  )
}
