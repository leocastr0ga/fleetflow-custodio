import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router'
import { Button, IconButton } from '../../components/ui/Button'
import { Checkbox } from '../../components/ui/Checkbox'
import { Skeleton } from '../../components/ui/Skeleton'
import { OpsHeader, SearchPill } from '../../components/operations/OpsHeader'
import { AgentTag, CustomerTile, Initials, RiskMeter, Segmented } from '../../components/operations/primitives'
import { ShipmentStatusChip } from '../../components/operations/status'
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
  const [selected, setSelected] = useState<Record<string, boolean>>(() =>
    state === 'selected' ? { 'SF-48291': true, 'SF-49281': true } : ({} as Record<string, boolean>),
  )
  const selectedCount = Object.values(selected).filter(Boolean).length
  const loading = state === 'loading'
  const empty = state === 'empty'

  return (
    <>
      <OpsHeader
        breadcrumb={t('operations.shipments.crumb')}
        title={t('operations.shipments.title')}
        actions={
          <>
            <SearchPill value={query} onChange={setQuery} />
            <Segmented
              label={t('operations.shipments.view')}
              value={view}
              onChange={setView}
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
        <div role="tablist" aria-label={t('operations.shipments.title')} className="-mb-px flex gap-6 overflow-x-auto">
          {TABS.map((tb) => (
            <button
              key={tb.key}
              role="tab"
              aria-selected={tab === tb.key}
              type="button"
              onClick={() => setTab(tb.key)}
              className={cn(
                'focus-ring flex items-center gap-2 whitespace-nowrap border-b-2 pb-3 text-body-md transition-colors',
                tab === tb.key ? 'border-inverse font-medium text-primary' : 'border-transparent text-secondary hover:text-primary',
              )}
            >
              {t(`operations.shipments.tabs.${tb.key}`)}
              <span className={cn('tabular rounded-full px-1.5 text-caption', tab === tb.key ? 'bg-inverse text-white' : 'bg-muted text-tertiary')}>{empty ? '0' : tb.count}</span>
            </button>
          ))}
        </div>
        <AgentTag className="mb-3">{t('operations.shipments.watching')}</AgentTag>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <FilterPill key={f} label={t(`operations.shipments.filters.${f}.label`)} value={t(`operations.shipments.filters.${f}.value`)} />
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
          <EmptyResults query={query} onClear={() => setQuery('')} onNew={() => navigate('/shipments/new')} />
        ) : (
          <table className="w-full border-collapse text-start">
            <caption className="sr-only">{t('operations.shipments.title')}</caption>
            <thead>
              <tr className="border-b border-line text-overline uppercase text-tertiary">
                <th scope="col" className="w-12 px-4 py-3 text-start font-medium">
                  <Checkbox hideLabel label={t('operations.shipments.selectAll')} checked={selectedCount > 0 && selectedCount === SHIPMENTS.length} onCheckedChange={(v) => setSelected(v ? Object.fromEntries(SHIPMENTS.map((s) => [s.id, true])) : {})} />
                </th>
                <th scope="col" className="px-4 py-3 text-start font-medium">{t('operations.shipments.cols.shipment')}</th>
                <th scope="col" className="px-4 py-3 text-start font-medium">{t('operations.shipments.cols.customer')}</th>
                <th scope="col" className="px-4 py-3 text-start font-medium">{t('operations.shipments.cols.route')}</th>
                <th scope="col" className="px-4 py-3 text-start font-medium">{t('operations.shipments.cols.driver')}</th>
                <th scope="col" className="px-4 py-3 text-start font-medium">{t('operations.shipments.cols.status')}</th>
                <th scope="col" className="px-4 py-3 text-start font-medium">{t('operations.shipments.cols.eta')}</th>
                <th scope="col" className="px-4 py-3 text-start font-medium">{t('operations.shipments.cols.risk')}</th>
                <th scope="col" className="w-12 px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {loading
                ? Array.from({ length: 8 }).map((_, i) => (
                    <tr key={i} className="border-b border-line last:border-b-0">
                      <td colSpan={9} className="px-4 py-4">
                        <Skeleton className="h-9 w-full rounded-md" />
                      </td>
                    </tr>
                  ))
                : SHIPMENTS.map((s) => (
                    <ShipmentRow
                      key={s.id}
                      s={s}
                      checked={!!selected[s.id]}
                      onCheck={(v) => setSelected((c) => ({ ...c, [s.id]: v }))}
                      onOpen={() => navigate(`/shipments/${s.id}`)}
                    />
                  ))}
            </tbody>
          </table>
        )}
      </div>

      {selectedCount > 0 && !loading && !empty && (
        <div role="region" aria-label={t('operations.shipments.bulk.label')} className="fixed bottom-6 start-1/2 z-30 flex -translate-x-1/2 items-center gap-2 rounded-full bg-inverse p-1.5 text-white shadow-drop-lg rtl:translate-x-1/2">
          <span className="px-3 text-body-sm font-medium">{t('operations.shipments.bulk.selected', { count: selectedCount })}</span>
          <BulkAction icon="steering" label={t('operations.shipments.bulk.reassign')} />
          <BulkAction icon="send" label={t('operations.shipments.bulk.notify')} />
          <BulkAction icon="download" label={t('operations.common.export')} />
          <button type="button" className="focus-ring inline-flex h-9 items-center gap-2 rounded-full bg-ff-brand-500 px-4 text-body-sm font-medium text-white">
            <Icon name="ai" size={14} />
            {t('operations.shipments.bulk.ask')}
          </button>
          <button type="button" aria-label={t('operations.common.close')} onClick={() => setSelected({})} className="focus-ring inline-flex size-8 items-center justify-center rounded-full text-white/70 hover:text-white">
            <Icon name="close" size={14} />
          </button>
        </div>
      )}
    </>
  )
}

function FilterPill({ label, value }: { label: string; value: string }) {
  return (
    <button type="button" className="focus-ring inline-flex h-9 items-center gap-2 rounded-full bg-subtle ps-3.5 pe-3 text-body-sm">
      <span className="text-tertiary">{label}</span>
      <span className="font-medium text-primary">{value}</span>
      <Icon name="chevronDown" size={12} className="text-tertiary" />
    </button>
  )
}

function BulkAction({ icon, label }: { icon: 'steering' | 'send' | 'download'; label: string }) {
  return (
    <button type="button" className="focus-ring inline-flex h-9 items-center gap-2 rounded-full px-3 text-body-sm text-white/90 hover:bg-inverse-2">
      <Icon name={icon} size={14} />
      {label}
    </button>
  )
}

function ShipmentRow({ s, checked, onCheck, onOpen }: { s: Shipment; checked: boolean; onCheck: (v: boolean) => void; onOpen: () => void }) {
  const { t } = useTranslation()
  const c = CUSTOMERS[s.customer]
  const etaTone = s.status === 'delayed' ? 'text-ff-danger-500' : s.status === 'atRisk' ? 'text-ff-warning-700' : 'text-primary'
  return (
    <tr className={cn('cursor-pointer border-b border-line last:border-b-0 hover:bg-subtle', checked && 'bg-ff-ai-50 hover:bg-ff-ai-50')} onClick={onOpen}>
      <td className="px-4 py-3.5" onClick={(e) => e.stopPropagation()}>
        <Checkbox hideLabel label={s.id} checked={checked} onCheckedChange={onCheck} />
      </td>
      <td className="px-4 py-3.5">
        <div className="font-medium tabular text-primary">{s.id}</div>
        <div className="whitespace-nowrap text-caption tabular text-secondary">{t('operations.shipments.pallets', { count: s.pallets })} · {s.weightLb.toLocaleString('en-US')} lb</div>
      </td>
      <td className="px-4 py-3.5">
        <div className="flex min-w-0 items-center gap-2">
          <CustomerTile color={c.color} icon={c.icon} size={24} />
          <span className="truncate text-body-sm text-primary">{c.short}</span>
        </div>
      </td>
      <td className="px-4 py-3.5 whitespace-nowrap">
        <div className="text-body-sm text-primary">{s.origin} <span className="text-tertiary">→</span> {s.destination}</div>
        <div className="text-caption text-secondary">{s.lane} · {t('operations.common.miles', { count: s.miles })}</div>
      </td>
      <td className="px-4 py-3.5">
        <div className="flex items-center gap-2">
          <Initials name={s.driver} size={28} />
          <div className="min-w-0">
            <div className="truncate text-body-sm font-medium text-primary">{s.driver}</div>
            <div className="truncate text-caption text-secondary">{s.vehicle} · {s.vehicleType}</div>
          </div>
        </div>
      </td>
      <td className="px-4 py-3.5"><ShipmentStatusChip status={s.status} minutes={s.statusMinutes} /></td>
      <td className="px-4 py-3.5">
        <div className={cn('whitespace-nowrap tabular text-body-md font-medium', etaTone)}>{s.eta}</div>
        <div className="whitespace-nowrap text-caption tabular text-secondary">{t('operations.shipments.window', { window: s.window })}</div>
      </td>
      <td className="px-4 py-3.5"><RiskMeter level={s.risk} label={t(`operations.risk.${s.risk}`)} /></td>
      <td className="px-4 py-3.5 text-end" onClick={(e) => e.stopPropagation()}>
        <IconButton icon="more" label={t('operations.shipments.rowActions', { id: s.id })} className="size-8 border-0 bg-transparent shadow-none" />
      </td>
    </tr>
  )
}

function EmptyResults({ query, onClear, onNew }: { query: string; onClear: () => void; onNew: () => void }) {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-24 text-center">
      <span className="inline-flex size-14 items-center justify-center rounded-full bg-muted text-secondary">
        <Icon name="searchRemove" size={24} />
      </span>
      <h2 className="mt-2 text-h1 text-primary">{t('operations.shipments.empty.title', { query })}</h2>
      <p className="max-w-md text-body-md text-secondary">{t('operations.shipments.empty.body')}</p>
      <div className="mt-3 flex gap-2">
        <Button variant="secondary" onClick={onClear}>{t('operations.shipments.empty.clear')}</Button>
        <Button variant="primary" onClick={onNew}>{t('operations.common.newShipment')}</Button>
      </div>
    </div>
  )
}
