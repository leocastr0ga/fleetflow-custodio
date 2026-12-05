import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Button } from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Avatar'
import { Icon } from '../../components/icons/Icon'
import { AiOrb } from '../../components/ui/AgentCard'
import { StatusBadge } from '../../components/ui/Badge'
import { Bar } from '../../components/ui/Bar'
import { Card } from '../../components/ui/Card'
import { SegmentedControl } from '../../components/ui/Controls'
import { DataTable, type Column } from '../../components/ui/DataTable'
import { PageHeader } from '../../components/ui/PageHeader'
import { KpiStrip, Pager } from '../../components/ui/Stats'
import { UnderlineTabs } from '../../components/ui/Tabs'
import { DRIVERS, DRIVER_TABS, type DriverRow, type DriverStatus } from '../../data/network'
import { NetworkMap, type MapPin } from '../../components/ui/NetworkMap'
import { cn } from '../../lib/cn'

/** Map positions for the driver pins (same 1000x600 space as the operations map). */
const PIN_POS: [number, number][] = [[690, 330], [600, 470], [520, 300], [760, 380], [880, 90], [920, 240], [450, 420], [640, 190]]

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

  const columns: Column<DriverRow>[] = [
    {
      key: 'driver',
      header: t('network.drivers.col.driver'),
      cell: (d) => (
        <div className="flex items-center gap-3">
          <Avatar name={d.name} size={36} />
          <div className="min-w-0">
            <div className="truncate font-medium text-primary">{d.name}</div>
            <div className="truncate text-caption text-tertiary">{d.code}</div>
          </div>
        </div>
      ),
    },
    { key: 'status', header: t('network.drivers.col.status'), cell: (d) => <StatusBadge status={d.status}>{t(`network.drivers.status.${d.status}`)}</StatusBadge> },
    {
      key: 'location',
      header: t('network.drivers.col.location'),
      cell: (d) => (
        <>
          <div className="text-body-md text-primary">{d.location}</div>
          <div className={d.locationNoteTone === 'danger' ? 'text-caption text-ff-danger-500' : 'text-caption text-tertiary'}>{d.locationNote}</div>
        </>
      ),
    },
    { key: 'shipment', header: t('network.drivers.col.shipment'), cell: (d) => <Link to="/shipments" className="focus-ring font-medium text-ff-brand-500 hover:underline">{d.shipment}</Link> },
    {
      key: 'onTime',
      header: t('network.drivers.col.onTime'),
      width: '10rem',
      cell: (d) => (
        <>
          <div className="text-body-md tabular text-primary">{d.onTime.toFixed(1)}%</div>
          <Bar value={d.onTime} tone={d.onTime >= 95 ? 'ok' : 'warn'} className="mt-2 w-24" />
        </>
      ),
    },
    {
      key: 'hours',
      header: t('network.drivers.col.hours'),
      width: '10rem',
      cell: (d) => (
        <>
          <div className="text-body-md tabular text-primary">
            {d.hours} <span className="text-secondary">/ {d.hoursLimit}</span>
          </div>
          <Bar value={d.hoursPct} tone={d.hoursPct >= 80 ? 'warn' : 'ink'} className="mt-2 w-24" />
        </>
      ),
    },
    {
      key: 'vehicle',
      header: t('network.drivers.col.vehicle'),
      cell: (d) => (
        <>
          <div className="font-medium text-primary">{d.vehicle}</div>
          <div className="text-caption text-tertiary">{d.vehicleType}</div>
        </>
      ),
    },
    {
      key: 'rating',
      header: t('network.drivers.col.rating'),
      cell: (d) => (
        <span className="inline-flex items-center gap-1.5 text-body-md tabular text-primary">
          <Icon name="star" size={14} className="text-ff-warning-500" />
          {d.rating}
        </span>
      ),
    },
  ]

  return (
    <>
      <PageHeader
        breadcrumb={t('network.drivers.crumb')}
        title={t('network.drivers.title')}
        search={{ placeholder: t('network.header.searchPlaceholder') }}
        actions={
          <>
            <SegmentedControl
              label={t('network.drivers.viewLabel')}
              value={view}
              onValueChange={setView}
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
          <AiOrb size={20} />
          <span className="min-w-0 truncate">{t('network.drivers.agentHint')}</span>
        </div>
      </div>

      {view === 'map' && (
        <div className="relative h-140 overflow-hidden rounded-card border border-line bg-surface">
          <NetworkMap
            label={t('network.drivers.view.map')}
            pins={rows.map((d, i): MapPin => ({ id: d.id, x: PIN_POS[i % PIN_POS.length][0], y: PIN_POS[i % PIN_POS.length][1], kind: 'vehicle', icon: 'steering', tone: d.status === 'loading' ? 'warn' : d.status === 'available' ? 'ontime' : 'brand', label: `${d.name} · ${d.vehicle}` }))}
            height="h-full"
          />
        </div>
      )}

      {view === 'cards' && (
        <ul className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {rows.map((d) => (
            <li key={d.id}>
              <Card tone="surface" className="flex h-full flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <Avatar name={d.name} size={44} />
                  <div className="min-w-0">
                    <Link to={`/drivers/${d.id}`} className="focus-ring block truncate font-medium text-primary hover:underline">{d.name}</Link>
                    <div className="truncate text-caption text-tertiary">{d.code} · {d.vehicle}</div>
                  </div>
                </div>
                <StatusBadge status={d.status}>{t(`network.drivers.status.${d.status}`)}</StatusBadge>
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
              </Card>
            </li>
          ))}
        </ul>
      )}

      {view === 'table' && (
        <Card tone="surface" padded={false} className="overflow-hidden">
          <DataTable caption={t('network.drivers.tableCaption')} columns={columns} rows={rows} rowKey={(d) => d.id} />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-4 py-3">
            <span className="text-caption text-secondary">{t('network.drivers.pageSummary', { from: 1, to: rows.length, total: 64 })}</span>
            <Pager pages={7} current={page} onChange={setPage} />
          </div>
        </Card>
      )}
    </>
  )
}
