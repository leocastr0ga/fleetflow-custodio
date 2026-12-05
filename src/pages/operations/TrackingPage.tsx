import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, IconButton } from '../../components/ui/Button'
import { OpsHeader, SearchPill, MonitoringPill } from '../../components/operations/OpsHeader'
import { OpsMap, type OpsPath, type OpsPin } from '../../components/operations/OpsMap'
import { AgentTag, AiOrb, Bar, Chip, Initials, Segmented } from '../../components/operations/primitives'
import { ShipmentStatusChip } from '../../components/operations/status'
import { TruckArt } from '../../components/operations/TruckArt'
import { useScreenState } from '../../hooks/useScreenState'
import { ACTIVE_VEHICLES, TRACKING_FILTERS, type ShipmentStatus } from '../../data/operations'
import { cn } from '../../lib/cn'
import { Icon } from '../../components/icons/Icon'

const PINS: OpsPin[] = [
  { id: 'sf48291', x: 430, y: 300, kind: 'vehicle', tone: 'danger', label: 'SF-48291' },
  { id: 'v118', x: 290, y: 420, kind: 'vehicle', tone: 'danger' },
  { id: 'v162', x: 720, y: 430, kind: 'vehicle', tone: 'ontime' },
  { id: 'v231', x: 120, y: 260, kind: 'vehicle', tone: 'ontime' },
  { id: 'alert', x: 650, y: 330, kind: 'alert', tone: 'danger' },
  { id: 'wh', x: 470, y: 220, kind: 'warehouse' },
  { id: 'ai', x: 360, y: 140, kind: 'vehicle', tone: 'ai' },
]

const PATHS: OpsPath[] = [
  { d: 'M430 300 L300 430 L250 520', tone: 'delayed' },
  { d: 'M430 300 L460 170 L560 110', tone: 'ai' },
  { d: 'M430 300 L620 420 L720 430', tone: 'current' },
]

export function TrackingPage() {
  const { t } = useTranslation()
  const rerouted = useScreenState() === 'rerouted'
  const [view, setView] = useState<'map' | 'split' | 'list'>('map')
  const [active, setActive] = useState('V-204')
  const [filter, setFilter] = useState<'all' | 'drivers' | 'shipments' | 'delayed' | 'atRisk' | 'completed'>('all')

  return (
    <>
      <OpsHeader
        breadcrumb={t('operations.tracking.crumb')}
        title={t('operations.tracking.title')}
        actions={
          <>
            <SearchPill />
            <Segmented
              label={t('operations.tracking.layout')}
              value={view}
              onChange={setView}
              options={[
                { value: 'map', label: t('operations.tracking.views.map') },
                { value: 'split', label: t('operations.tracking.views.split') },
                { value: 'list', label: t('operations.tracking.views.list') },
              ]}
            />
            <MonitoringPill />
            <Button variant="secondary" icon="tracking">{t('operations.tracking.shareEta')}</Button>
          </>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[300px_minmax(0,1fr)_340px]">
        <section className="flex min-w-0 flex-col gap-4">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-h2 text-primary">{t('operations.tracking.road.title')}</h2>
              <p className="text-caption text-secondary">{t('operations.tracking.road.sub', { count: TRACKING_FILTERS.all })}</p>
            </div>
            <IconButton icon="sliders" label={t('operations.common.filter')} className="size-9" />
          </div>
          <div className="flex flex-wrap gap-2">
            {(['all', 'moving', 'alerts'] as const).map((k) => (
              <button key={k} type="button" className={cn('focus-ring inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-body-sm', k === 'all' ? 'bg-inverse font-medium text-white' : 'bg-subtle text-primary')}>
                {t(`operations.tracking.road.tabs.${k}`)}
                <span className="tabular opacity-70">{TRACKING_FILTERS[k]}</span>
              </button>
            ))}
          </div>
          <ul className="flex flex-col gap-3">
            {ACTIVE_VEHICLES.map((v) => {
              const on = v.id === active
              return (
                <li key={v.id}>
                  <button
                    type="button"
                    onClick={() => setActive(v.id)}
                    className={cn('focus-ring w-full rounded-card border bg-surface p-4 text-start', on ? 'border-ff-brand-500' : 'border-transparent bg-subtle')}
                  >
                    <div className="flex items-start gap-3">
                      <Initials name={v.driver} size={36} />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-body-md font-medium text-primary">{v.driver}</div>
                        <div className="text-caption text-secondary">{v.id} · {v.shipment}</div>
                      </div>
                      <div className="text-end">
                        <div className="text-body-sm font-medium tabular text-primary">{t('operations.tracking.vehicle.speedValue', { value: v.mph })}</div>
                        <div className={cn('text-caption', v.status === 'delayed' || v.status === 'atRisk' ? 'text-ff-danger-700' : 'text-ff-success-700')}>{v.vs}</div>
                      </div>
                    </div>
                    <div className="mt-3 flex items-center justify-between gap-2">
                      <ShipmentStatusChip status={v.status as ShipmentStatus} />
                      <span className="inline-flex items-center gap-1 text-caption text-secondary"><Icon name="pin" size={12} />{v.place}</span>
                    </div>
                    <Bar value={v.progress} tone={v.status === 'delayed' ? 'danger' : 'brand'} className="mt-3" />
                  </button>
                </li>
              )
            })}
          </ul>
        </section>

        <section className="relative min-h-[640px] overflow-hidden rounded-card">
          <OpsMap
            label={t('operations.tracking.map')}
            pins={PINS}
            paths={PATHS}
            height="h-full"
            legend={
              <>
                <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-inverse" />{t('operations.legend.onTime')}</span>
                <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-ff-warning-500" />{t('operations.legend.atRisk')}</span>
                <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-ff-danger-500" />{t('operations.legend.delayed')}</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-4 border-t-2 border-dashed border-ff-brand-500" />{t('operations.legend.aiProposed')}</span>
                <span className="inline-flex items-center gap-1.5"><span className="w-4 border-t-2 border-ff-danger-500" />{t('operations.legend.congestion')}</span>
              </>
            }
          >
            <div className="absolute start-3 top-3 flex max-w-[calc(100%-5rem)] flex-wrap gap-2">
              {(['all', 'drivers', 'shipments', 'delayed', 'atRisk', 'completed'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setFilter(k)}
                  className={cn('focus-ring inline-flex h-8 items-center gap-2 rounded-full px-3 text-body-sm shadow-drop-sm', filter === k ? 'bg-inverse text-white' : 'bg-surface text-primary')}
                >
                  {filter === k && <Icon name="check" size={12} />}
                  {t(`operations.tracking.map_filters.${k}`)}
                  <span className={cn('tabular', filter === k ? 'text-white/60' : 'text-tertiary')}>{t(`operations.tracking.map_counts.${k}`)}</span>
                </button>
              ))}
            </div>
            <div className="absolute start-[58%] top-[43%] flex items-center gap-2 rounded-md bg-surface px-3 py-2 shadow-drop-md">
              <span className="size-6 rounded-full bg-muted" aria-hidden />
              <div>
                <div className="text-caption font-medium text-primary">SF-48291</div>
                <div className={cn('text-caption', rerouted ? 'text-ff-success-700' : 'text-ff-danger-700')}>{rerouted ? t('operations.tracking.onTimeI680') : t('operations.tracking.lateI80')}</div>
              </div>
            </div>
          </OpsMap>
        </section>

        <aside className="flex min-w-0 flex-col gap-4 self-start rounded-card border border-line bg-surface p-5 shadow-drop-md">
          <div className="flex items-start justify-between gap-3">
            <div>
              <div className="flex items-center gap-2 text-overline uppercase text-ff-success-700">
                <span className="size-1.5 rounded-full bg-ff-success-500" />
                {t('operations.tracking.live', { id: 'SF-48291' })}
              </div>
              <h2 className="mt-1 text-h2 text-primary">{t('operations.tracking.vehicle.title', { id: 'V-204' })}</h2>
              <p className="text-caption text-secondary">{t('operations.tracking.vehicle.route')}</p>
            </div>
            <IconButton icon="close" label={t('operations.common.close')} className="size-8 border-0 bg-transparent shadow-none" />
          </div>

          <div className="relative rounded-card bg-subtle p-3">
            <TruckArt className="h-auto w-full" />
            <Chip tone={rerouted ? 'ai' : 'warning'} icon={rerouted ? 'truck' : 'alert'} className="absolute start-3 top-3">{t(rerouted ? 'operations.status.inTransit' : 'operations.status.atRisk')}</Chip>
          </div>

          <div className="flex items-center gap-3">
            <Initials name={t('operations.tracking.vehicle.driverName')} size={40} />
            <div className="min-w-0 flex-1">
              <div className="font-medium text-primary">{t('operations.tracking.vehicle.driverName')}</div>
              <div className="truncate text-caption text-secondary">{t('operations.tracking.vehicle.driverMeta')}</div>
            </div>
            <IconButton icon="chatDots" label={t('operations.common.message')} className="size-9" />
            <IconButton icon="phone" label={t('operations.common.call')} className="size-9" />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            <Tile label={t('operations.tracking.vehicle.speed')} value={t('operations.tracking.vehicle.speedValue', { value: 38 })} sub={t('operations.tracking.vehicle.speedSub')} tone="danger" />
            <Tile label={t('operations.tracking.vehicle.reefer')} value={t('operations.tracking.vehicle.reeferValue', { value: '34.1' })} sub={t('operations.tracking.vehicle.reeferSub')} tone="success" />
            <Tile label={t('operations.tracking.vehicle.fuel')} value={t('operations.tracking.vehicle.fuelValue', { value: 64 })} sub={t('operations.tracking.vehicle.fuelSub')} />
            <Tile label={t('operations.tracking.vehicle.hours')} value={t('operations.tracking.vehicle.hoursValue', { value: '4h 48m' })} sub={t('operations.tracking.vehicle.hoursSub')} />
          </div>

          <div className="flex items-center justify-between text-body-sm">
            <span className="text-secondary">{t('operations.tracking.vehicle.origin', { time: '09:48' })}</span>
            <span className={cn('font-medium tabular', rerouted ? 'text-ff-success-700' : 'text-ff-warning-700')}>{t(rerouted ? 'operations.tracking.vehicle.etaRerouted' : 'operations.tracking.vehicle.eta', { time: rerouted ? '3:18 PM' : '3:49 PM' })}</span>
          </div>

          {!rerouted ? (
            <div className="rounded-card border border-ff-brand-100 bg-ff-ai-50 p-4">
              <AgentTag>{t('operations.tracking.vehicle.agent')}</AgentTag>
              <p className="mt-2 text-body-md font-medium text-primary">{t('operations.tracking.vehicle.aiTitle')}</p>
              <div className="mt-3 flex gap-2">
                <Button variant="dark" size="sm" icon="check">{t('operations.detail.approve')}</Button>
                <Button variant="secondary" size="sm">{t('operations.dispatch.route.compare')}</Button>
              </div>
            </div>
          ) : (
            <div className="flex items-start gap-2 rounded-card bg-ff-success-50 p-4 text-body-sm text-ff-success-700">
              <AiOrb size={18} />
              {t('operations.tracking.vehicle.approved')}
            </div>
          )}
        </aside>
      </div>
    </>
  )
}

function Tile({ label, value, sub, tone }: { label: string; value: string; sub: string; tone?: 'danger' | 'success' }) {
  return (
    <div className="rounded-md bg-subtle p-3">
      <div className="text-overline uppercase text-tertiary">{label}</div>
      <div className="mt-1 text-metric-md tabular text-primary">{value}</div>
      <div className={cn('text-caption', tone === 'danger' ? 'text-ff-danger-700' : tone === 'success' ? 'text-ff-success-700' : 'text-secondary')}>{sub}</div>
    </div>
  )
}
