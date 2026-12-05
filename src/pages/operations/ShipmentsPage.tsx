import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router'
import { Button, IconButton } from '../../components/ui/Button'
import { Skeleton } from '../../components/ui/Skeleton'
import { PageHeader } from '../../components/ui/PageHeader'
import { SegmentedControl } from '../../components/ui/Controls'
import { UnderlineTabs } from '../../components/ui/Tabs'
import { DataTable } from '../../components/ui/DataTable'
import { StatusBadge } from '../../components/ui/Badge'
import { AgentTag } from '../../components/ui/AgentCard'
import { Avatar } from '../../components/ui/Avatar'
import { EmptyState } from '../../components/ui/EmptyState'
import { CustomerTile, RiskMeter } from '../../components/operations/domain'
import { useScreenState } from '../../hooks/useScreenState'
import { CUSTOMERS, SHIPMENTS, type Shipment } from '../../data/operations'
import { cn } from '../../lib/cn'
import { Icon } from '../../components/icons/Icon'

type View = 'list' | 'board' | 'map'
type Tab = 'all' | 'inTransit' | 'atRisk' | 'delayed' | 'delivered' | 'exceptions'

const TABS: { key: Tab; count: string }[] = [
  { key: 'all', count: '1,284' },
  { key: 'inTransit', count: '842' },
  { key: 'atRisk', count: '18' },
  { key: 'delayed', count: '37' },
  { key: 'delivered', count: '612' },
  { key: 'exceptions', count: '24' },
]

const FILTERS = ['date', 'customer', 'lane', 'driver', 'risk'] as const

export function ShipmentsPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const state = useScreenState()
  const [view, setView] = useState<View>('list')
  const [tab, setTab] = useState<Tab>('all')
  const [query, setQuery] = useState(state === 'empty' ? 'Reno, NV' : '')
  const [selected, setSelected] = useState<string[]>(() => (state === 'selected' ? ['SF-48291', 'SF-49281'] : []))
  const selectedCount = selected.length
  const loading = state === 'loading'
  const empty = state === 'empty'

  return (
    <>
      <PageHeader
        breadcrumb={t('operations.shipments.crumb')}
        title={t('operations.shipments.title')}
        search={{ placeholder: t('header.search'), value: query, onChange: setQuery }}
        actions={
          <>
            <SegmentedControl
              label={t('operations.shipments.view')}
              value={view}
              onValueChange={setView}
              options={[
                { value: 'list', label: t('operations.shipments.views.list') },
                { value: 'board', label: t('operations.shipments.views.board') },
                { value: 'map', label: t('operations.shipments.views.map') },
              ]}
            />
            <Button variant="secondary" icon="download">{t('operations.common.export')}</Button>
            <Link to="/shipments/new" className="focus-ring inline-flex h-10 items-center gap-2 rounded-full bg-ff-brand-500 px-4 text-body-md font-medium text-white shadow-brand hover:bg-ff-brand-600">
              <Icon name="plus" size={14} />
              {t('operations.common.newShipment')}
            </Link>
          </>
        }
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 border-b border-line">
        <UnderlineTabs
          label={t('operations.shipments.title')}
          value={tab}
          onChange={setTab}
          items={TABS.map((tb) => ({
            value: tb.key,
            label: (
              <>
                {t(`operations.shipments.tabs.${tb.key}`)}
                <span className={cn('tabular rounded-full px-1.5 text-caption', tab === tb.key ? 'bg-inverse text-white' : 'bg-muted text-tertiary')}>{empty ? '0' : tb.count}</span>
              </>
            ),
          }))}
        />
        <AgentTag className="mb-3">{t('operations.shipments.watching')}</AgentTag>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <Button key={f} variant="secondary" size="sm" iconEnd icon="chevronDown" className="h-9 border-0 bg-subtle">
            <span className="text-tertiary">{t(`operations.shipments.filters.${f}.label`)}</span>
            <span className="font-medium text-primary">{t(`operations.shipments.filters.${f}.value`)}</span>
          </Button>
        ))}
        <Button variant="secondary" size="sm" icon="plus" className="h-9">{t('operations.shipments.addFilter')}</Button>
        <div className="ms-auto flex items-center gap-2">
          <span className="text-caption text-secondary">{t('operations.shipments.sortedBy')}</span>
          <IconButton icon="sort" label={t('operations.shipments.sort')} className="size-9" />
          <IconButton icon="sliders" label={t('operations.shipments.columns')} className="size-9" />
        </div>
      </div>

      <div className="overflow-hidden rounded-card border border-line bg-surface">
        {empty ? (
          <EmptyState
            icon="searchRemove"
            title={t('operations.shipments.empty.title', { query })}
            description={t('operations.shipments.empty.body')}
            action={
              <>
                <Button variant="secondary" onClick={() => setQuery('')}>{t('operations.shipments.empty.clear')}</Button>
                <Button variant="primary" onClick={() => navigate('/shipments/new')}>{t('operations.common.newShipment')}</Button>
              </>
            }
          />
        ) : loading ? (
          <div className="flex flex-col divide-y divide-line" aria-busy="true">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="px-4 py-4">
                <Skeleton className="h-9 w-full rounded-md" />
              </div>
            ))}
          </div>
        ) : (
          <DataTable<Shipment>
            caption={t('operations.shipments.title')}
            rows={SHIPMENTS}
            rowKey={(s) => s.id}
            onRowClick={(s) => navigate(`/shipments/${s.id}`)}
            selection={{ selected, onChange: setSelected, label: t('operations.shipments.selectAll') }}
            columns={[
              {
                key: 'shipment',
                header: t('operations.shipments.cols.shipment'),
                cell: (s) => (
                  <>
                    <div className="font-medium tabular text-primary">{s.id}</div>
                    <div className="whitespace-nowrap text-caption tabular text-secondary">{t('operations.shipments.pallets', { count: s.pallets })} · {s.weightLb.toLocaleString('en-US')} lb</div>
                  </>
                ),
              },
              {
                key: 'customer',
                header: t('operations.shipments.cols.customer'),
                cell: (s) => {
                  const c = CUSTOMERS[s.customer]
                  return (
                    <div className="flex min-w-0 items-center gap-2">
                      <CustomerTile color={c.color} icon={c.icon} size={24} />
                      <span className="truncate text-body-sm text-primary">{c.short}</span>
                    </div>
                  )
                },
              },
              {
                key: 'route',
                header: t('operations.shipments.cols.route'),
                cell: (s) => (
                  <div className="whitespace-nowrap">
                    <div className="text-body-sm text-primary">{s.origin} <span className="text-tertiary">→</span> {s.destination}</div>
                    <div className="text-caption text-secondary">{s.lane} · {t('operations.common.miles', { count: s.miles })}</div>
                  </div>
                ),
              },
              {
                key: 'driver',
                header: t('operations.shipments.cols.driver'),
                cell: (s) => (
                  <div className="flex items-center gap-2">
                    <Avatar name={s.driver} size={28} tone="neutral" />
                    <div className="min-w-0">
                      <div className="truncate text-body-sm font-medium text-primary">{s.driver}</div>
                      <div className="truncate text-caption text-secondary">{s.vehicle} · {s.vehicleType}</div>
                    </div>
                  </div>
                ),
              },
              {
                key: 'status',
                header: t('operations.shipments.cols.status'),
                cell: (s) => (
                  <StatusBadge status={s.status}>
                    {t(`operations.status.${s.status}`)}
                    {s.statusMinutes !== undefined && ` · ${t('operations.common.minutes', { count: s.statusMinutes })}`}
                  </StatusBadge>
                ),
              },
              {
                key: 'eta',
                header: t('operations.shipments.cols.eta'),
                cell: (s) => (
                  <>
                    <div className={cn('whitespace-nowrap tabular text-body-md font-medium', s.status === 'delayed' ? 'text-ff-danger-500' : s.status === 'atRisk' ? 'text-ff-warning-700' : 'text-primary')}>{s.eta}</div>
                    <div className="whitespace-nowrap text-caption tabular text-secondary">{t('operations.shipments.window', { window: s.window })}</div>
                  </>
                ),
              },
              { key: 'risk', header: t('operations.shipments.cols.risk'), cell: (s) => <RiskMeter level={s.risk} label={t(`operations.risk.${s.risk}`)} /> },
              {
                key: 'actions',
                header: <span className="sr-only">{t('operations.common.more')}</span>,
                align: 'end',
                width: '3rem',
                cell: (s) => (
                  <span onClick={(e) => e.stopPropagation()}>
                    <IconButton icon="more" label={t('operations.shipments.rowActions', { id: s.id })} className="size-8 border-0 bg-transparent shadow-none" />
                  </span>
                ),
              },
            ]}
          />
        )}
      </div>

      {selectedCount > 0 && !loading && !empty && (
        <div role="region" aria-label={t('operations.shipments.bulk.label')} className="fixed bottom-6 start-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-inverse p-1.5 text-white shadow-drop-lg rtl:translate-x-1/2">
          <span className="px-3 text-body-sm font-medium">{t('operations.shipments.bulk.selected', { count: selectedCount })}</span>
          <Button variant="dark" size="sm" icon="steering" className="h-9 text-white/90">{t('operations.shipments.bulk.reassign')}</Button>
          <Button variant="dark" size="sm" icon="send" className="h-9 text-white/90">{t('operations.shipments.bulk.notify')}</Button>
          <Button variant="dark" size="sm" icon="download" className="h-9 text-white/90">{t('operations.common.export')}</Button>
          <Button variant="primary" size="sm" icon="ai" className="h-9">{t('operations.shipments.bulk.ask')}</Button>
          <IconButton icon="close" label={t('operations.common.close')} onClick={() => setSelected([])} className="size-8 border-0 bg-transparent text-white/70 hover:bg-inverse-2 hover:text-white" />
        </div>
      )}
    </>
  )
}
