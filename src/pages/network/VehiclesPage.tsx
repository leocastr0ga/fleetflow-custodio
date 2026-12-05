import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Button } from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Avatar'
import { Icon } from '../../components/icons/Icon'
import { AgentCard, AgentMark, Bar, Chip, KpiStrip, NetHeader, Segmented, type ChipTone } from '../../components/network/primitives'
import { VEHICLES, VEHICLE_AGENT_ITEMS, VEHICLE_FILTERS, type VehicleCard } from '../../data/network'
import { cn } from '../../lib/cn'

const STATUS: Record<VehicleCard['status'], { tone: ChipTone; key: string }> = {
  needsCheck: { tone: 'warn', key: 'needsCheck' },
  inService: { tone: 'ok', key: 'inService' },
  inShop: { tone: 'neutral', key: 'inShop' },
}
const SERVICE_TEXT: Record<VehicleCard['serviceTone'], string> = { danger: 'text-ff-danger-500', warn: 'text-ff-warning-700', neutral: 'text-primary' }
const fuelTone = (p: number) => (p < 25 ? 'danger' : p < 50 ? 'warn' : 'ok') as 'danger' | 'warn' | 'ok'

export function VehiclesPage() {
  const { t } = useTranslation()
  const [view, setView] = useState<'cards' | 'table'>('cards')
  const [filter, setFilter] = useState('all')

  const kpis = [
    { label: t('network.vehicles.kpi.vehicles'), value: '86', delta: '+2', sub: t('network.drivers.kpi.sinceAugust') },
    { label: t('network.vehicles.kpi.inService'), value: '74', delta: '86%', sub: t('network.vehicles.kpi.availableNow') },
    { label: t('network.vehicles.kpi.inShop'), value: '5', delta: t('network.vehicles.kpi.unplanned', { count: 1 }), deltaTone: 'ai' as const, sub: t('network.vehicles.kpi.avgDays') },
    { label: t('network.vehicles.kpi.fuel'), value: '7.4', unit: 'mpg', delta: '+0.3', sub: t('network.vehicles.kpi.fleetAvg') },
    { label: t('network.vehicles.kpi.serviceDue'), value: '6', delta: t('network.vehicles.kpi.aiScheduled'), deltaTone: 'neutral' as const, sub: t('network.vehicles.kpi.booked', { count: 4 }) },
    { label: t('network.vehicles.kpi.utilization'), value: '82%', delta: '−2 pts', deltaTone: 'down' as const, sub: t('network.vehicles.kpi.target') },
  ]

  return (
    <>
      <NetHeader
        crumb={t('network.vehicles.crumb')}
        title={t('network.vehicles.title')}
        search={t('network.header.searchPlaceholder')}
        actions={
          <>
            <Segmented
              label={t('network.vehicles.viewLabel')}
              value={view}
              onChange={setView}
              options={[
                { value: 'cards', label: t('network.vehicles.view.cards') },
                { value: 'table', label: t('network.vehicles.view.table') },
              ]}
            />
            <Button variant="secondary" icon="wrench">{t('network.vehicles.serviceSchedule')}</Button>
            <Link to="/vehicles/new" className="focus-ring inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-ff-brand-500 px-4 text-body-md font-medium text-white shadow-brand transition-colors hover:bg-ff-brand-600 active:bg-ff-brand-700">
              <Icon name="plus" size={16} />
              {t('network.vehicles.addVehicle')}
            </Link>
          </>
        }
      />

      <KpiStrip label={t('network.vehicles.kpiLabel')} items={kpis} />

      <div className="mb-5 flex flex-wrap items-center gap-2">
        {VEHICLE_FILTERS.map((f) => {
          const active = f.key === filter
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.key)}
              className={cn('focus-ring inline-flex h-9 items-center gap-2 rounded-full border px-3.5 text-body-sm font-medium transition-colors', active ? 'border-inverse bg-inverse text-white' : 'border-strong bg-surface text-secondary hover:text-primary')}
            >
              {active && <Icon name="check" size={14} />}
              {t(`network.vehicles.filters.${f.key}`)}
              <span className={cn('tabular', active ? 'text-white/70' : 'text-tertiary')}>{f.count}</span>
            </button>
          )
        })}
        <span className="ms-auto text-caption text-secondary">{t('network.vehicles.sortedBy')}</span>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]">
        {view === 'cards' ? (
          <div className="grid min-w-0 gap-4 sm:grid-cols-2 2xl:grid-cols-3">
            {VEHICLES.map((v, i) => (
              <VehicleTile key={v.unit} v={v} tone={TILE_TONES[i % TILE_TONES.length]} />
            ))}
          </div>
        ) : (
          <VehicleTable />
        )}

        <AgentCard className="h-fit">
          <div className="flex items-start gap-3">
            <AgentMark size={32} />
            <div>
              <div className="text-body-md font-medium text-primary">{t('network.vehicles.agent.name')}</div>
              <div className="text-overline uppercase text-ff-brand-600">{t('network.vehicles.agent.kind')}</div>
            </div>
          </div>
          <p className="mt-4 text-body-md text-primary">{t('network.vehicles.agent.summary')}</p>
          <ol className="mt-4 flex flex-col gap-3">
            {VEHICLE_AGENT_ITEMS.map((it, i) => (
              <li key={it.unit} className="rounded-card bg-surface p-4">
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-ff-brand-500 px-1.5 text-caption font-medium text-white tabular">{String(i + 1).padStart(2, '0')}</span>
                  <div className="min-w-0">
                    <div className="text-body-md font-medium text-primary">{it.title}</div>
                    <p className="mt-1 text-caption text-secondary">{it.body}</p>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <Chip tone="ok">{it.impact}</Chip>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="dark" size="sm">{t('network.vehicles.agent.approve')}</Button>
                  <Button variant="secondary" size="sm">{t('network.vehicles.agent.review')}</Button>
                  <Button variant="ghost" size="sm">{t('network.common.dismiss')}</Button>
                </div>
              </li>
            ))}
          </ol>
        </AgentCard>
      </div>
    </>
  )
}

/** Tile backdrops that stand in for the original photos: warm dusk, sky and cool tones, with a tinted truck. */
const TILE_TONES = [
  { from: '#e7d9cc', to: '#b3a392', truck: '#c8382c' },
  { from: '#f2c79a', to: '#6f86a3', truck: '#2b3038' },
  { from: '#efcaa2', to: '#8d6a58', truck: '#26262a' },
  { from: '#a9cbd6', to: '#4f7f91', truck: '#f2f2f0' },
  { from: '#f3cfa6', to: '#5d7aa0', truck: '#e4e4e0' },
  { from: '#d4dccd', to: '#7d9687', truck: '#1f2a36' },
] as const

function MiniTruck({ color }: { color: string }) {
  return (
    <svg viewBox="0 0 200 90" aria-hidden className="h-auto w-[72%] max-w-[15rem]">
      <ellipse cx="100" cy="82" rx="92" ry="5" fill="#000" opacity="0.15" />
      <rect x="62" y="12" width="132" height="58" rx="5" fill={color} />
      <path d="M8 70 L8 40 Q8 26 22 22 L44 16 Q52 14 58 22 L66 40 L66 70 Z" fill={color} />
      <path d="M22 30 L42 24 L50 40 L22 40 Z" fill="#dfe6ee" opacity="0.75" />
      <circle cx="30" cy="72" r="10" fill="#111113" />
      <circle cx="30" cy="72" r="4" fill="#9a9aa2" />
      <circle cx="104" cy="72" r="10" fill="#111113" />
      <circle cx="104" cy="72" r="4" fill="#9a9aa2" />
      <circle cx="162" cy="72" r="10" fill="#111113" />
      <circle cx="162" cy="72" r="4" fill="#9a9aa2" />
    </svg>
  )
}

function VehicleTile({ v, tone }: { v: VehicleCard; tone: (typeof TILE_TONES)[number] }) {
  const { t } = useTranslation()
  const status = STATUS[v.status]
  return (
    <article className="flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface">
      <div className="relative flex h-36 items-center justify-center" style={{ background: `linear-gradient(160deg, ${tone.from}, ${tone.to})` }}>
        <MiniTruck color={tone.truck} />
        <div className="absolute start-3 top-3 flex gap-2">
          <Chip tone={status.tone} dot>{t(`network.vehicles.status.${status.key}`)}</Chip>
          {v.health !== undefined && <Chip tone="ai" icon="magic">{t('network.vehicles.health', { score: v.health })}</Chip>}
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="text-h2 text-primary">{v.unit}</div>
            <div className="truncate text-caption text-secondary">{v.model}</div>
          </div>
          {v.driver ? <Avatar name={v.driver} size={32} /> : <span className="size-8 shrink-0" />}
        </div>
        <dl className="grid grid-cols-3 divide-x divide-line border-y border-line py-3">
          <div className="px-2 first:ps-0">
            <dt className="text-overline uppercase text-tertiary">{t('network.vehicles.card.fuel')}</dt>
            <dd className="mt-1 text-body-md tabular text-primary">{v.fuelPct}%</dd>
            <Bar value={v.fuelPct} tone={fuelTone(v.fuelPct)} className="mt-1.5 h-1 w-10" />
          </div>
          <div className="px-2">
            <dt className="text-overline uppercase text-tertiary">{t('network.vehicles.card.odometer')}</dt>
            <dd className="mt-1 text-body-md tabular text-primary">{v.odometer}</dd>
          </div>
          <div className="px-2">
            <dt className="text-overline uppercase text-tertiary">{t('network.vehicles.card.service')}</dt>
            <dd className={cn('mt-1 text-body-md font-medium', SERVICE_TEXT[v.serviceTone])}>{v.service}</dd>
          </div>
        </dl>
        <div className="mt-auto flex items-center justify-between gap-2 text-body-sm text-secondary">
          <span className="flex min-w-0 items-center gap-2">
            <Icon name="pin" size={14} className="shrink-0" />
            <span className="truncate">{v.location}</span>
          </span>
          <Icon name="chevronRight" size={14} className="shrink-0" />
        </div>
      </div>
    </article>
  )
}

function VehicleTable() {
  const { t } = useTranslation()
  const cols = ['unit', 'model', 'status', 'driver', 'fuel', 'odometer', 'service', 'location'] as const
  return (
    <div className="min-w-0 overflow-hidden rounded-card border border-line bg-surface">
      <div className="overflow-x-auto">
        <table className="w-full min-w-[860px] border-collapse text-start">
          <caption className="sr-only">{t('network.vehicles.tableCaption')}</caption>
          <thead className="bg-subtle">
            <tr>
              {cols.map((c) => (
                <th key={c} scope="col" className="px-4 py-3 text-start text-overline font-medium uppercase text-tertiary">{t(`network.vehicles.col.${c}`)}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {VEHICLES.map((v) => (
              <tr key={v.unit} className="border-t border-line hover:bg-subtle">
                <td className="px-4 py-3 font-medium text-primary">{v.unit}</td>
                <td className="px-4 py-3 text-secondary">{v.model}</td>
                <td className="px-4 py-3"><Chip tone={STATUS[v.status].tone} dot>{t(`network.vehicles.status.${STATUS[v.status].key}`)}</Chip></td>
                <td className="px-4 py-3 text-primary">{v.driver ?? '—'}</td>
                <td className="px-4 py-3 tabular text-primary">{v.fuelPct}%</td>
                <td className="px-4 py-3 tabular text-primary">{v.odometer}</td>
                <td className={cn('px-4 py-3 font-medium', SERVICE_TEXT[v.serviceTone])}>{v.service}</td>
                <td className="px-4 py-3 text-secondary">{v.location}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
