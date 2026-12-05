import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Button } from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Avatar'
import { Icon } from '../../components/icons/Icon'
import { AgentMark, Bar, Chip, KpiStrip, NetHeader, Pager, Segmented, UnderlineTabs, type ChipTone } from '../../components/network/primitives'
import { DRIVERS, DRIVER_TABS, type DriverRow, type DriverStatus } from '../../data/network'
import { OpsMap, type OpsPin } from '../../components/operations/OpsMap'
import { cn } from '../../lib/cn'

/** Map positions for the driver pins (same 1000x600 space as the operations map). */
const PIN_POS: [number, number][] = [[690, 330], [600, 470], [520, 300], [760, 380], [880, 90], [920, 240], [450, 420], [640, 190]]

const STATUS_TONE: Record<DriverStatus, ChipTone> = { driving: 'ai', loading: 'warn', available: 'ok', break: 'neutral', offDuty: 'neutral' }

export function DriversPage() {
  const { t } = useTranslation()
  const [view, setView] = useState<'table' | 'cards' | 'map'>('table')
  const [tab, setTab] = useState<'all' | DriverStatus>('all')
  const [page, setPage] = useState(1)

  const rows = tab === 'all' ? DRIVERS : DRIVERS.filter((d) => d.status === tab)

  const kpis = [
    { label: t('network.drivers.kpi.drivers'), value: '64', delta: '+4', sub: t('network.drivers.kpi.sinceAugust') },
    { label: t('network.drivers.kpi.onDuty'), value: '48', delta: '75%', deltaTone: 'neutral' as const, sub: t('network.drivers.kpi.ofRoster') },
    { label: t('network.drivers.kpi.available'), value: '9', delta: t('network.drivers.kpi.nearStockton'), sub: t('network.drivers.kpi.readyForLoads') },
    { label: t('network.drivers.kpi.onTime'), value: '95.8%', delta: '+1.2 pts', sub: t('network.drivers.kpi.fleetAverage') },
    { label: t('network.drivers.kpi.hoursRisk'), value: '1', delta: t('network.drivers.kpi.aiWatching'), deltaTone: 'ai' as const, sub: t('network.drivers.kpi.underBuffer') },
    { label: t('network.drivers.kpi.avgRating'), value: '4.8', delta: '+0.1', sub: t('network.drivers.kpi.deliveries') },
  ]

  const columns = [
    t('network.drivers.col.driver'),
    t('network.drivers.col.status'),
    t('network.drivers.col.location'),
    t('network.drivers.col.shipment'),
    t('network.drivers.col.onTime'),
    t('network.drivers.col.hours'),
    t('network.drivers.col.vehicle'),
    t('network.drivers.col.rating'),
  ]

  return (
    <>
      <NetHeader
        crumb={t('network.drivers.crumb')}
        title={t('network.drivers.title')}
        search={t('network.header.searchPlaceholder')}
        actions={
          <>
            <Segmented
              label={t('network.drivers.viewLabel')}
              value={view}
              onChange={setView}
              options={[
                { value: 'table', label: t('network.drivers.view.table') },
                { value: 'cards', label: t('network.drivers.view.cards') },
                { value: 'map', label: t('network.drivers.view.map') },
              ]}
            />
            <Button variant="secondary" icon="download">{t('common.export')}</Button>
            <Link to="/drivers/new" className="focus-ring inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-ff-brand-500 px-4 text-body-md font-medium text-white shadow-brand transition-colors hover:bg-ff-brand-600 active:bg-ff-brand-700">
              <Icon name="plus" size={16} />
              {t('network.drivers.addDriver')}
            </Link>
          </>
        }
      />

      <KpiStrip label={t('network.drivers.kpiLabel')} items={kpis} />

      <div className="mb-4 flex flex-wrap items-end justify-between gap-4 border-b border-line">
        <UnderlineTabs
          label={t('network.drivers.tabsLabel')}
          value={tab}
          onChange={(v) => {
            setTab(v)
            setPage(1)
          }}
          items={DRIVER_TABS.map((x) => ({ value: x.key, label: t(`network.drivers.status.${x.key}`), count: x.count }))}
        />
        <div className="mb-3 inline-flex max-w-full items-center gap-2 rounded-full bg-ff-ai-50 px-3 py-1.5 text-body-sm text-primary">
          <AgentMark size={20} />
          <span className="min-w-0 truncate">{t('network.drivers.agentHint')}</span>
        </div>
      </div>

      {view === 'map' && (
        <div className="relative h-[560px] overflow-hidden rounded-card border border-line bg-surface">
          <OpsMap
            label={t('network.drivers.view.map')}
            pins={rows.map((d, i): OpsPin => ({ id: d.id, x: PIN_POS[i % PIN_POS.length][0], y: PIN_POS[i % PIN_POS.length][1], kind: 'vehicle', icon: 'steering', tone: d.status === 'loading' ? 'warn' : d.status === 'available' ? 'ontime' : 'brand', label: `${d.name} · ${d.vehicle}` }))}
            height="h-full"
          />
        </div>
      )}

      {view === 'cards' && (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((d) => (
            <li key={d.id} className="flex flex-col gap-4 rounded-card border border-line bg-surface p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar name={d.name} size={44} />
                  <div className="min-w-0">
                    <Link to={`/drivers/${d.id}`} className="focus-ring block truncate font-medium text-primary hover:underline">{d.name}</Link>
                    <div className="truncate text-caption text-tertiary">{d.code} · {d.vehicle}</div>
                  </div>
                </div>
                <Chip tone={STATUS_TONE[d.status]} dot>{t(`network.drivers.status.${d.status}`)}</Chip>
              </div>
              <div>
                <div className="text-body-md text-primary">{d.location}</div>
                <div className={cn('text-caption', d.locationNoteTone === 'danger' ? 'text-ff-danger-500' : 'text-tertiary')}>{d.locationNote}</div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-body-sm">
                <div>
                  <div className="text-caption text-tertiary">{t('network.drivers.col.onTime')}</div>
                  <div className="tabular text-primary">{d.onTime.toFixed(1)}%</div>
                  <Bar value={d.onTime} tone={d.onTime >= 95 ? 'ok' : 'warn'} className="mt-2" />
                </div>
                <div>
                  <div className="text-caption text-tertiary">{t('network.drivers.col.hours')}</div>
                  <div className="tabular text-primary">{d.hours} <span className="text-secondary">/ {d.hoursLimit}</span></div>
                  <Bar value={d.hoursPct} tone={d.hoursPct >= 80 ? 'warn' : 'ink'} className="mt-2" />
                </div>
              </div>
              <div className="mt-auto flex items-center justify-between text-body-sm">
                <Link to="/shipments" className="focus-ring font-medium text-ff-brand-500 hover:underline">{d.shipment}</Link>
                <span className="inline-flex items-center gap-1 tabular text-primary"><Icon name="star" size={14} className="text-ff-warning-500" />{d.rating}</span>
              </div>
            </li>
          ))}
        </ul>
      )}

      {view === 'table' && (
      <div className="overflow-hidden rounded-card border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[960px] border-collapse text-start">
            <caption className="sr-only">{t('network.drivers.tableCaption')}</caption>
            <thead className="bg-subtle">
              <tr>
                {columns.map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 text-start text-overline font-medium uppercase text-tertiary">{c}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((d) => (
                <DriverTableRow key={d.id} d={d} />
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
          <span className="text-caption text-secondary">{t('network.drivers.pageSummary', { from: 1, to: rows.length, total: 64 })}</span>
          <Pager pages={7} current={page} onChange={setPage} />
        </div>
      </div>
      )}
    </>
  )
}

function DriverTableRow({ d }: { d: DriverRow }) {
  const { t } = useTranslation()
  const onTimeTone = d.onTime >= 95 ? 'ok' : 'warn'
  return (
    <tr className="border-t border-line hover:bg-subtle">
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar name={d.name} size={36} />
          <div className="min-w-0">
            <div className="truncate font-medium text-primary">{d.name}</div>
            <div className="truncate text-caption text-tertiary">{d.code}</div>
          </div>
        </div>
      </td>
      <td className="px-4 py-3"><Chip tone={STATUS_TONE[d.status]} dot>{t(`network.drivers.status.${d.status}`)}</Chip></td>
      <td className="px-4 py-3">
        <div className="text-body-md text-primary">{d.location}</div>
        <div className={d.locationNoteTone === 'danger' ? 'text-caption text-ff-danger-500' : 'text-caption text-tertiary'}>{d.locationNote}</div>
      </td>
      <td className="px-4 py-3"><Link to="/shipments" className="focus-ring font-medium text-ff-brand-500 hover:underline">{d.shipment}</Link></td>
      <td className="w-40 px-4 py-3">
        <div className="text-body-md tabular text-primary">{d.onTime.toFixed(1)}%</div>
        <Bar value={d.onTime} tone={onTimeTone} className="mt-2 w-24" />
      </td>
      <td className="w-40 px-4 py-3">
        <div className="text-body-md tabular text-primary">
          {d.hours} <span className="text-secondary">/ {d.hoursLimit}</span>
        </div>
        <Bar value={d.hoursPct} tone={d.hoursPct >= 80 ? 'warn' : 'ink'} className="mt-2 w-24" />
      </td>
      <td className="px-4 py-3">
        <div className="font-medium text-primary">{d.vehicle}</div>
        <div className="text-caption text-tertiary">{d.vehicleType}</div>
      </td>
      <td className="px-4 py-3">
        <span className="inline-flex items-center gap-1.5 text-body-md tabular text-primary">
          <Icon name="star" size={14} className="text-ff-warning-500" />
          {d.rating}
        </span>
      </td>
    </tr>
  )
}
