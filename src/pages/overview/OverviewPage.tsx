import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import type { TFunction } from 'i18next'
import { Link } from 'react-router'
import { Button, IconButton } from '../../components/ui/Button'
import { Skeleton } from '../../components/ui/Skeleton'
import { PageHeader } from '../../components/ui/PageHeader'
import { MonitoringPill } from '../../components/ui/MonitoringPill'
import { StatusBadge } from '../../components/ui/Badge'
import { Card, CardHeader } from '../../components/ui/Card'
import { AgentCard, AgentKicker, AiOrb } from '../../components/ui/AgentCard'
import { Avatar } from '../../components/ui/Avatar'
import { Bar } from '../../components/ui/Bar'
import { KpiStrip, type DeltaTone } from '../../components/ui/Stats'
import { NetworkMap } from '../../components/ui/NetworkMap'
import { ReeferTruck } from '../../components/ui/ReeferTruck'
import { useScreenState } from '../../hooks/useScreenState'
import { BRIEF_CAUSES, DISPATCH_TIMELINE, KPI_OVERVIEW, NETWORK_PINS, ROUTE_STOPS_OVERVIEW } from '../../data/operations'
import { cn } from '../../lib/cn'
import { Icon } from '../../components/icons/Icon'

export function OverviewPage() {
  const { t } = useTranslation()
  const state = useScreenState()
  const loading = state === 'loading'
  const offline = state === 'offline'

  return (
    <>
      <PageHeader
        variant="overview"
        breadcrumb={t('operations.overview.date')}
        title={t('operations.overview.greeting')}
        subtitle={t('operations.overview.subtitle')}
        search={{ placeholder: t('header.search') }}
        actions={
          <>
            <MonitoringPill />
            <Link to="/shipments/new" className="focus-ring inline-flex h-10 items-center gap-2 rounded-full bg-ff-brand-500 px-4 text-body-md font-medium text-white shadow-brand hover:bg-ff-brand-600">
              <Icon name="plus" size={14} />
              {t('operations.common.newShipment')}
            </Link>
          </>
        }
      />

      {offline && (
        <div role="status" className="mb-6 flex items-start gap-3 rounded-card bg-ff-warning-50 px-5 py-4 text-ff-warning-700">
          <Icon name="wifiOff" size={16} className="mt-0.5" />
          <div className="min-w-0 text-body-sm">
            <div className="font-semibold">{t('operations.overview.offline.title')}</div>
            <div className="text-primary">{t('operations.overview.offline.body')}</div>
            <Button variant="ghost" size="sm" className="mt-1 h-auto px-0 font-medium text-ff-warning-700 underline hover:bg-transparent hover:text-ff-warning-700">{t('operations.overview.offline.retry')}</Button>
          </div>
        </div>
      )}

      {loading ? (
        <Skeleton className="mb-7 h-24 w-full rounded-card" />
      ) : (
        <KpiStrip
          label={t('operations.overview.greeting')}
          items={KPI_OVERVIEW.map((k) => ({
            label: t(`operations.kpi.${k.key}`),
            value: k.value,
            ...kpiDelta(k.delta, k.tone, t),
            sub: t(`operations.overview.kpiSub.${k.key}`),
          }))}
        />
      )}

      <div className="grid gap-5 xl:grid-cols-[minmax(0,3fr)_minmax(0,2.1fr)]">
        <div className="flex min-w-0 flex-col gap-6">
          {loading ? <Skeleton className="h-115 w-full rounded-card" /> : <RouteCard />}
          {loading ? (
            <Skeleton className="h-90 w-full rounded-card" />
          ) : (
            <Card padded={false}>
              <div className="px-5 pt-5">
                <CardHeader
                  title={t('operations.overview.network.title')}
                  description={t('operations.overview.network.items', { count: 18 })}
                  action={<Button variant="ghost" size="sm" iconEnd icon="chevronRight" className="text-ff-brand-600">{t('operations.overview.network.open')}</Button>}
                />
              </div>
              <div className="relative h-75 overflow-hidden rounded-b-card">
                <NetworkMap label={t('operations.overview.network.title')} pins={NETWORK_PINS} controls={false} height="h-full" />
              </div>
            </Card>
          )}
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          {loading ? <Skeleton className="h-105 w-full rounded-card" /> : <BriefCard />}
          {loading ? <Skeleton className="h-65 w-full rounded-card" /> : <DispatchTimeline />}
        </div>
      </div>
    </>
  )
}

/** Maps an overview KPI delta to the KpiStrip delta text and tone. */
function kpiDelta(delta: string, tone: string, t: TFunction): { delta: string; deltaTone: DeltaTone } {
  if (delta === 'aiWatching') return { delta: t('operations.overview.aiWatching'), deltaTone: 'ai' }
  if (delta === '4critical') return { delta: t('operations.overview.critical', { count: 4 }), deltaTone: 'down' }
  return { delta, deltaTone: tone === 'success' ? 'lime' : tone === 'danger' ? 'down' : 'neutral' }
}

function RouteCard() {
  const { t } = useTranslation()
  return (
    <Card className="relative overflow-hidden p-6">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="min-w-0">
          <AgentKicker>{t('operations.overview.route.flagged')}</AgentKicker>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h2 className="text-h1 text-primary">{t('operations.overview.route.title')}</h2>
            <StatusBadge status="atRisk">{t('operations.status.atRisk')}</StatusBadge>
          </div>
          <p className="mt-1 text-caption text-secondary">SF-48291 · Acme Retail · 14 pallets</p>
        </div>
        <div className="flex gap-7 text-end">
          <Stat label={t('operations.overview.route.window')} value="15:00–15:30" />
          <Stat label={t('operations.overview.route.etaNow')} value="15:49" tone="danger" sub={t('operations.overview.route.late')} />
          <Stat label={t('operations.overview.route.withDetour')} value="15:18" tone="brand" sub={t('operations.overview.route.inside')} />
        </div>
      </div>

      <div className="relative mt-4 h-57.5">
        <ReeferTruck className="absolute start-1/2 top-[52%] h-auto w-[60%] -translate-x-1/2 -translate-y-1/2" />
        <Callout className="start-0 top-[6%]">
          <div className="flex items-center gap-2">
            <Avatar name="Marcus Johnson" size={28} tone="neutral" />
            <div>
              <div className="text-body-sm font-medium text-primary">Marcus Johnson</div>
              <div className="text-caption text-secondary">{t('operations.overview.route.driverMeta')}</div>
            </div>
          </div>
        </Callout>
        <Callout className="end-[6%] top-[4%]">
          <Metric label={t('operations.overview.route.reefer')} value={t('operations.overview.route.reeferValue')} />
        </Callout>
        <Callout className="start-[2%] top-[46%]">
          <Metric label={t('operations.overview.route.speed')} value={t('operations.overview.route.speedValue')} tone="brand" />
        </Callout>
        <Callout className="end-[4%] top-[52%]">
          <Metric label={t('operations.overview.route.load')} value={t('operations.overview.route.loadValue')} />
        </Callout>
        <Callout className="start-[4%] bottom-[2%]">
          <Metric label={t('operations.overview.route.fuel')} value={t('operations.overview.route.fuelValue')} />
        </Callout>
      </div>

      <ol className="mt-5 grid grid-cols-5 items-start gap-2 text-body-sm">
        {ROUTE_STOPS_OVERVIEW.map((s) => (
          <li key={s.key} className={cn('flex flex-col gap-1', s.key === 'sacramento' ? 'text-end' : s.key === 'oakland' ? 'text-start' : 'text-center')}>
            <span className={cn('relative mx-auto h-2 w-full rounded-full', s.state === 'done' ? 'bg-inverse' : s.state === 'current' ? 'bg-ff-danger-500' : 'bg-strong')} aria-hidden />
            <span className="mt-1 min-h-5 font-medium text-primary">{s.state === 'current' ? '' : t(`operations.overview.stops.${s.key}`)}</span>
            <span className={cn('tabular text-caption', s.state === 'end' ? 'text-ff-warning-700' : 'text-tertiary')}>
              {s.state === 'current' ? t('operations.overview.stops.truckHere') : s.time}
            </span>
          </li>
        ))}
      </ol>
    </Card>
  )
}

function Stat({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: 'danger' | 'brand' }) {
  return (
    <div>
      <div className="text-overline uppercase text-tertiary">{label}</div>
      <div className={cn('mt-1 text-metric-lg tabular', tone === 'danger' ? 'text-ff-danger-500' : tone === 'brand' ? 'text-ff-brand-500' : 'text-primary')}>{value}</div>
      {sub && <div className={cn('text-caption', tone === 'danger' ? 'text-ff-danger-700' : tone === 'brand' ? 'text-ff-brand-600' : 'text-secondary')}>{sub}</div>}
    </div>
  )
}

function Metric({ label, value, tone }: { label: string; value: string; tone?: 'brand' }) {
  return (
    <div>
      <div className="text-overline uppercase text-tertiary">{label}</div>
      <div className={cn('mt-0.5 text-body-md font-medium tabular', tone === 'brand' ? 'text-ff-brand-600' : 'text-primary')}>{value}</div>
    </div>
  )
}

function Callout({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn('absolute rounded-md bg-surface px-3 py-2 shadow-drop-md', className)}>{children}</div>
}

function BriefCard() {
  const { t } = useTranslation()
  return (
    <AgentCard className="p-6">
      <div className="flex items-start gap-3">
        <AiOrb size={36} />
        <div className="min-w-0 flex-1">
          <h2 className="text-h2 text-primary">{t('operations.overview.brief.title')}</h2>
          <p className="text-overline uppercase text-ff-brand-600">{t("operations.overview.brief.meta")}</p>
        </div>
        <IconButton icon="moreVertical" label={t('operations.common.more')} className="size-8 border-0 bg-transparent shadow-none" />
      </div>
      <p className="mt-4 text-statement text-primary">{t('operations.overview.brief.summary')}</p>

      <div className="mt-5">
        <div className="text-overline uppercase text-tertiary">{t('operations.overview.brief.why')}</div>
        <ul className="mt-2 flex flex-col gap-2.5">
          {BRIEF_CAUSES.map((c) => (
            <li key={c.key} className="grid grid-cols-[2rem_1fr_6rem] items-center gap-3 text-body-sm">
              <span className="tabular text-tertiary">{c.n}</span>
              <span className="text-primary">{t(`operations.overview.brief.causes.${c.key}`)}</span>
              <Bar value={c.pct} className="h-1.5" />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5">
        <div className="text-overline uppercase text-tertiary">{t('operations.overview.brief.proposed')}</div>
        <ul className="mt-2 flex flex-col gap-2">
          {(['reroute', 'reassign', 'notify'] as const).map((k) => (
            <li key={k} className="flex items-center gap-3 rounded-md bg-surface px-4 py-3">
              <Icon name={k === 'reroute' ? 'swap' : k === 'reassign' ? 'users' : 'send'} size={16} className="text-ff-brand-500" />
              <span className="text-body-md font-medium text-primary">{t(`operations.overview.brief.actions.${k}`)}</span>
              <span className="text-caption text-secondary">{t(`operations.overview.brief.actions.${k}Sub`)}</span>
              <Icon name="chevronRight" size={14} className="ms-auto text-tertiary" />
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-5 flex flex-wrap items-center gap-2">
        <Button variant="secondary">{t('operations.overview.brief.options')}</Button>
        <Button variant="primary" icon="check">{t('operations.overview.brief.review')}</Button>
        <Button variant="ghost" className="text-ff-brand-600">{t('operations.overview.brief.activity')}</Button>
      </div>
    </AgentCard>
  )
}

function DispatchTimeline() {
  const { t } = useTranslation()
  const hours = ['08:00', '10:00', '12:00', '14:00', '16:00']
  return (
    <Card
      tone="surface"
      title={t('operations.overview.timeline.title')}
      description={t('operations.overview.timeline.sub')}
      action={<Button variant="ghost" size="sm" icon="plus" className="text-ff-brand-600">{t('operations.common.assignNext')}</Button>}
    >
      <div className="grid grid-cols-[7rem_1fr] gap-x-3 gap-y-3 text-caption">
        <div />
        <div className="flex justify-between text-tertiary tabular">{hours.map((h) => <span key={h}>{h}</span>)}</div>
        {DISPATCH_TIMELINE.map((row) => (
          <Row key={row.driver} driver={row.driver} code={row.code} pre={row.pre} blocks={row.blocks} />
        ))}
      </div>
    </Card>
  )
}

function Row({ driver, code, pre, blocks }: { driver: string; code: string; pre: string; blocks: readonly { from: number; to: number; label: string; tone: string }[] }) {
  return (
    <>
      <div className="flex items-center gap-2 min-w-0">
        <span className="size-7 shrink-0 rounded-full bg-muted" aria-hidden />
        <span className="min-w-0">
          <span className="block truncate text-body-sm font-medium text-primary">{driver}</span>
          <span className="block text-tertiary">{code}</span>
        </span>
      </div>
      <div className="relative h-9 rounded-md bg-subtle">
        <span className="absolute inset-y-1.5 start-1 flex w-[18%] items-center justify-center rounded-sm bg-muted text-tertiary tabular">{pre}</span>
        {blocks.map((b) => (
          <span
            key={b.label}
            style={{ insetInlineStart: `${((b.from - 8) / 9) * 100}%`, width: `${((b.to - b.from) / 9) * 100}%` }}
            className={cn(
              'absolute inset-y-1.5 flex items-center justify-center rounded-sm text-white tabular',
              b.tone === 'danger' ? 'bg-ff-danger-500' : b.tone === 'ai' ? 'border border-dashed border-ff-brand-500 bg-ff-ai-50 text-ff-brand-600' : 'bg-ff-brand-500',
            )}
          >
            {b.label}
          </span>
        ))}
      </div>
    </>
  )
}
