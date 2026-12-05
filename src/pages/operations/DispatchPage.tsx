import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { useState } from 'react'
import { Button, IconButton } from '../../components/ui/Button'
import { PageHeader } from '../../components/ui/PageHeader'
import { MonitoringPill } from '../../components/ui/MonitoringPill'
import { Badge, StatusBadge } from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { AgentCard, AiOrb } from '../../components/ui/AgentCard'
import { Avatar } from '../../components/ui/Avatar'
import { SegmentedControl } from '../../components/ui/Controls'
import { NetworkMap, type MapPin } from '../../components/ui/NetworkMap'
import { CustomerTile, RiskMeter } from '../../components/operations/domain'
import { AssignLoadFlow, AutoAssignFlow } from '../../components/operations/OpsModals'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { CUSTOMERS, DISPATCH_QUEUE, type ShipmentStatus } from '../../data/operations'
import { cn } from '../../lib/cn'
import { Icon } from '../../components/icons/Icon'

const MAP_PINS: MapPin[] = [
  { id: 'oak', x: 390, y: 330, kind: 'warehouse' },
  { id: 'stk', x: 720, y: 170, kind: 'warehouse' },
  { id: 'v1', x: 340, y: 240, kind: 'vehicle', tone: 'ontime' },
  { id: 'v2', x: 560, y: 380, kind: 'vehicle', tone: 'danger' },
  { id: 'v3', x: 760, y: 300, kind: 'vehicle', tone: 'ontime' },
  { id: 'warn', x: 300, y: 420, kind: 'alert', tone: 'danger' },
  { id: 'sf48291', x: 500, y: 270, kind: 'vehicle', tone: 'ai' },
]

const AGENT_ACTIONS = [
  { n: '01', key: 'reroute', chip: 'etaMinus' },
  { n: '02', key: 'move', chip: 'saves' },
  { n: '03', key: 'assign', chip: 'onTime' },
] as const

const TIMELINE = [
  { driver: 'Marcus J.', code: 'SF-48291', initials: 'Marcus Johnson', pre: '48117', blocks: [{ from: 9.4, to: 15.8, label: '48291', tone: 'brand' }] },
  { driver: 'Emily R.', code: 'SF-49281', initials: 'Emily Rodriguez', pre: '49102', blocks: [{ from: 9.6, to: 13.2, label: '49281', tone: 'danger' }, { from: 13.4, to: 14.6, label: 'R', tone: 'ai' }] },
  { driver: 'Luis H.', code: 'Available', initials: 'Luis Hernandez', pre: '48874', blocks: [{ from: 10.5, to: 13.4, label: '49305', tone: 'ai' }, { from: 13.8, to: 15.2, label: '4…', tone: 'ai' }] },
] as const

export function DispatchPage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')

  return (
    <>
      <PageHeader
        breadcrumb={t('operations.dispatch.crumb')}
        title={t('operations.dispatch.title')}
        search={{ placeholder: t('header.search') }}
        actions={
          <>
            <MonitoringPill />
            <Button variant="secondary" onClick={() => modal.open('auto-assign')}>{t('operations.dispatch.autoAssign', { count: 12 })}</Button>
            <Link to="/shipments/new" className="focus-ring inline-flex h-10 items-center gap-2 rounded-full bg-ff-brand-500 px-4 text-body-md font-medium text-white shadow-brand hover:bg-ff-brand-600">
              <Icon name="plus" size={14} />
              {t('operations.common.newShipment')}
            </Link>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[18.75rem_minmax(0,1fr)_20rem]">
        <Queue />

        <div className="flex min-w-0 flex-col gap-6">
          <section className="relative h-82.5 overflow-hidden rounded-card">
            <NetworkMap
              label={t('operations.dispatch.map')}
              pins={MAP_PINS}
              height="h-full"
              legend={
                <>
                  <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-inverse" />{t('operations.legend.onTime')}</span>
                  <span className="inline-flex items-center gap-1.5"><span className="size-2 rounded-full bg-ff-danger-500" />{t('operations.legend.delayed')}</span>
                  <span className="inline-flex items-center gap-1.5"><span className="w-4 border-t-2 border-dashed border-ff-brand-500" />{t('operations.legend.aiProposed')}</span>
                </>
              }
            />
            <div className="absolute start-3 top-3 flex flex-wrap gap-2">
              <span className="inline-flex h-8 items-center gap-2 rounded-full bg-inverse px-3 text-body-sm font-medium text-white">
                <Icon name="check" size={12} />{t('operations.dispatch.filters.vehicles')}<span className="tabular text-white/60">214</span>
              </span>
              <span className="inline-flex h-8 items-center gap-2 rounded-full bg-surface px-3 text-body-sm text-primary shadow-drop-sm">{t('operations.dispatch.filters.delayed')}<span className="tabular text-tertiary">37</span></span>
              <span className="inline-flex h-8 items-center gap-2 rounded-full bg-surface px-3 text-body-sm text-primary shadow-drop-sm">{t('operations.dispatch.filters.atRisk')}<span className="tabular text-tertiary">18</span></span>
              <span className="inline-flex h-8 items-center gap-2 rounded-full bg-surface px-3 text-body-sm text-primary shadow-drop-sm">{t('operations.dispatch.filters.warehouses')}<span className="tabular text-tertiary">3</span></span>
            </div>
            <div className="absolute end-3 top-16 w-64 rounded-card bg-surface p-4 shadow-drop-lg">
              <div className="flex items-center gap-2">
                <AiOrb size={22} />
                <span className="text-overline uppercase text-ff-brand-600">{t('operations.dispatch.route.agent')} · SF-48291</span>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-md bg-subtle px-3 py-2">
                <div>
                  <div className="text-caption text-secondary">I-80 E · {t('operations.dispatch.route.current')}</div>
                  <div className="text-caption font-medium text-ff-danger-700">+47 min</div>
                </div>
                <div className="text-metric-md tabular text-primary">15:49</div>
              </div>
              <div className="mt-2 flex items-center justify-between rounded-md bg-ff-ai-50 px-3 py-2">
                <div>
                  <div className="text-caption text-secondary">I-680 · {t('operations.dispatch.route.proposed')}</div>
                  <div className="text-caption font-medium text-ff-success-700">−31 min</div>
                </div>
                <div className="text-metric-md tabular text-ff-brand-600">15:18</div>
              </div>
              <div className="mt-3 flex gap-2">
                <Button variant="dark" size="sm" icon="check">{t('operations.detail.approve')}</Button>
                <Button variant="secondary" size="sm">{t('operations.dispatch.route.compare')}</Button>
              </div>
            </div>
          </section>

          <Card
            tone="surface"
            title={t('operations.dispatch.timeline.title')}
            description={t('operations.dispatch.timeline.sub')}
            action={<Button variant="ghost" size="sm" icon="plus" className="text-ff-brand-600" onClick={() => modal.open('assign-load')}>{t('operations.common.assignNext')}</Button>}
          >
            <div className="grid grid-cols-[7.5rem_1fr] gap-x-3 gap-y-3 text-caption">
              <div className="text-overline uppercase text-tertiary">{t('operations.dispatch.timeline.driver')}</div>
              <div className="relative flex justify-between text-tertiary tabular">
                {['08:00', '10:00', '11:58', '14:00', '16:00'].map((h) => (
                  <span key={h} className={cn(h === '11:58' && 'rounded-full bg-inverse px-2 py-0.5 text-white')}>{h}</span>
                ))}
              </div>
              {TIMELINE.map((row) => (
                <TimelineRow key={row.driver} row={row} />
              ))}
            </div>
          </Card>
        </div>

        <AgentRail />
      </div>

      <AutoAssignFlow open={modal.isOpen('auto-assign')} onOpenChange={(o) => !o && modal.close()} />
      <AssignLoadFlow open={modal.isOpen('assign-load')} onOpenChange={(o) => !o && modal.close()} />
    </>
  )
}

function Queue() {
  const { t } = useTranslation()
  const [queueTab, setQueueTab] = useState<'all' | 'atRisk' | 'priority'>('all')
  return (
    <section className="flex min-w-0 flex-col gap-4">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-h2 text-primary">{t('operations.dispatch.queue.title')}</h2>
          <p className="text-caption text-secondary">{t('operations.dispatch.queue.sub')}</p>
        </div>
        <IconButton icon="sliders" label={t('operations.common.filter')} className="size-9" />
      </div>
      <SegmentedControl
        label={t('operations.dispatch.queue.title')}
        value={queueTab}
        onValueChange={setQueueTab}
        className="self-start"
        options={(['all', 'atRisk', 'priority'] as const).map((k) => ({
          value: k,
          label: t(`operations.dispatch.queue.tabs.${k}`),
          count: k === 'all' ? 46 : k === 'atRisk' ? 18 : 9,
        }))}
      />
      {DISPATCH_QUEUE.map((q, i) => {
        const c = CUSTOMERS[q.customer]
        return (
          <article key={q.id} className={cn('rounded-card border bg-surface p-4', i === 0 ? 'border-ff-brand-500 shadow-brand' : 'border-line')}>
            <div className="flex items-center justify-between gap-2">
              <span className="font-medium tabular text-primary">{q.id}</span>
              <StatusBadge status={q.status as ShipmentStatus}>{t(`operations.status.${q.status}`)}</StatusBadge>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <CustomerTile color={c.color} icon={c.icon} size={24} />
              <span className="text-body-sm font-medium text-primary">{c.short}</span>
              <span className="text-caption text-secondary">· {t('operations.shipments.pallets', { count: q.pallets })}</span>
            </div>
            <div className="mt-3 rounded-md bg-subtle p-3 text-body-sm">
              <div className="flex items-center justify-between"><span className="text-primary">{q.origin}</span><span className="tabular text-secondary">{q.t1}</span></div>
              <div className="mt-1.5 flex items-center justify-between"><span className="text-primary">{q.destination}</span><span className={cn('tabular', q.status === 'delayed' ? 'text-ff-danger-700' : 'text-ff-warning-700')}>{q.t2}</span></div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2 text-body-sm">
              {q.driver ? (
                <span className="flex min-w-0 items-center gap-2"><Avatar name={q.driver} size={24} tone="neutral" /><span className="truncate text-primary">{q.driver}</span></span>
              ) : (
                <span className="flex items-center gap-2 text-ff-brand-600"><Icon name="ai" size={14} />{t('operations.dispatch.queue.unassigned')}</span>
              )}
              <RiskMeter level={q.risk} label={t(`operations.risk.${q.risk}`)} />
            </div>
          </article>
        )
      })}
      <Link to="/shipments" className="focus-ring inline-flex items-center gap-1 self-center text-body-sm font-medium text-ff-brand-600">
        {t('operations.dispatch.queue.viewAll')}
        <Icon name="chevronRight" size={12} />
      </Link>
    </section>
  )
}

function TimelineRow({ row }: { row: (typeof TIMELINE)[number] }) {
  return (
    <>
      <div className="flex min-w-0 items-center gap-2">
        <Avatar name={row.initials} size={28} tone="neutral" />
        <span className="min-w-0">
          <span className="block truncate text-body-sm font-medium text-primary">{row.driver}</span>
          <span className="block text-tertiary">{row.code}</span>
        </span>
      </div>
      <div className="relative h-9 rounded-md bg-subtle">
        <span className="absolute inset-y-1.5 start-1 flex w-[15%] items-center justify-center rounded-sm bg-muted text-tertiary tabular">{row.pre}</span>
        {row.blocks.map((b) => (
          <span
            key={b.label + b.from}
            style={{ insetInlineStart: `${((b.from - 8) / 9) * 100}%`, width: `${((b.to - b.from) / 9) * 100}%` }}
            className={cn(
              'absolute inset-y-1.5 flex items-center justify-center rounded-sm text-caption tabular',
              b.tone === 'danger' ? 'bg-ff-danger-500 text-white' : b.tone === 'ai' ? 'border border-dashed border-ff-brand-500 bg-ff-ai-50 text-ff-brand-600' : 'bg-ff-brand-500 text-white',
            )}
          >
            {b.label}
          </span>
        ))}
      </div>
    </>
  )
}

function AgentRail() {
  const { t } = useTranslation()
  return (
    <AgentCard className="flex min-w-0 flex-col gap-4 self-start">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <AiOrb size={36} />
          <div>
            <div className="text-body-md font-medium text-primary">{t('operations.agents.dispatch')}</div>
            <div className="whitespace-nowrap text-overline uppercase text-ff-brand-600">{t("operations.dispatch.agent.need", { count: 3 })}</div>
          </div>
        </div>
        <Badge tone="neutral" icon="lock">{t('operations.dispatch.agent.approveFirst')}</Badge>
      </div>
      {AGENT_ACTIONS.map((a) => (
        <article key={a.n} className="rounded-card bg-surface p-4">
          <div className="flex items-start gap-3">
            <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-ff-brand-500 text-caption font-semibold text-white tabular">{a.n}</span>
            <div className="min-w-0">
              <h3 className="text-body-md font-medium text-primary">{t(`operations.dispatch.agent.${a.key}.title`)}</h3>
              <p className="mt-1 text-body-sm text-secondary">{t(`operations.dispatch.agent.${a.key}.body`)}</p>
            </div>
          </div>
          <Badge tone="success" className="mt-3">{t(`operations.dispatch.agent.chips.${a.chip}`)}</Badge>
          <div className="mt-3 flex items-center gap-2">
            <Button size="sm" variant="dark">{t('operations.common.approve')}</Button>
            <Button size="sm" variant="secondary">{t('operations.common.review')}</Button>
            <Button size="sm" variant="ghost">{t('operations.common.dismiss')}</Button>
          </div>
        </article>
      ))}
    </AgentCard>
  )
}

