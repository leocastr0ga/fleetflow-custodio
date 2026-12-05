import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Button } from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Avatar'
import { Icon } from '../../components/icons/Icon'
import { AgentCard, AgentLabel } from '../../components/ui/AgentCard'
import { Badge, StatusBadge } from '../../components/ui/Badge'
import { Bar } from '../../components/ui/Bar'
import { Card } from '../../components/ui/Card'
import { KeyValueRow } from '../../components/ui/KeyValueRow'
import { PageHeader } from '../../components/ui/PageHeader'
import { RouteTrack, type TrackStop } from '../../components/network/RouteTrack'
import { MARCUS } from '../../data/network'
import { cn } from '../../lib/cn'

const STOPS: TrackStop[] = [
  { name: 'Oakland DC', time: '09:48', pos: 0, state: 'done' },
  { name: 'Richmond', time: '10:41', pos: 22, state: 'done' },
  { name: 'I-80 E · Vallejo', time: '', pos: 46, state: 'current', note: '−24% speed', noteTone: 'danger' },
  { name: 'Fairfield', time: '12:55', pos: 72, state: 'todo' },
  { name: 'Sacramento', time: 'ETA 15:49', pos: 100, state: 'todo', note: undefined },
]

export function DriverDetailPage() {
  const { t } = useTranslation()
  return (
    <>
      <PageHeader
        back={{ to: '/drivers', label: t('network.drivers.backToList') }}
        avatar={<Avatar name={MARCUS.name} size={64} className="-ms-1" />}
        breadcrumb={t('network.drivers.detail.crumb', { code: MARCUS.code, license: MARCUS.license, base: MARCUS.homeBase })}
        title={MARCUS.name}
        actions={
          <>
            <Button variant="secondary" icon="messages">{t('network.drivers.detail.message')}</Button>
            <Button variant="secondary" icon="phone">{t('network.drivers.detail.call')}</Button>
            <Button variant="dark" icon="plus">{t('network.drivers.detail.assignLoad')}</Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-4">
          <Card className="p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 flex-wrap items-center gap-3 text-body-sm text-secondary">
                <StatusBadge status="driving">{t('network.drivers.status.driving')}</StatusBadge>
                <span className="min-w-0 truncate text-primary">{t('network.drivers.detail.onShipment', { shipment: MARCUS.shipment, customer: MARCUS.customer, pallets: MARCUS.pallets })}</span>
                <span className="text-tertiary">{t('network.drivers.detail.updated')}</span>
              </div>
              <StatusBadge status="atRisk">{t('network.drivers.detail.atRisk')}</StatusBadge>
            </div>
            <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-start">
              <div className="min-w-0 flex-1">
                <RouteTrack stops={STOPS} detourLabel={t('network.drivers.detail.detourPill', { minutes: MARCUS.detourMinutes })} detourFrom={46} detourTo={72} />
              </div>
              <div className="flex shrink-0 gap-8 md:flex-col md:items-end md:gap-4 md:text-end">
                <div>
                  <div className="text-overline uppercase text-tertiary">{t('network.drivers.detail.etaNow')}</div>
                  <div className="text-metric-lg tabular text-ff-danger-500">{MARCUS.etaNow}</div>
                </div>
                <div>
                  <div className="text-overline uppercase text-tertiary">{t('network.drivers.detail.withDetour')}</div>
                  <div className="text-metric-lg tabular text-ff-brand-500">{MARCUS.withDetour}</div>
                </div>
              </div>
            </div>
          </Card>

          <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_340px]">
            <Card>
              <div className="mb-5 flex items-center justify-between">
                <h2 className="text-h2 text-primary">{t('network.drivers.detail.hos')}</h2>
                <span className="text-caption text-tertiary">{t('network.drivers.detail.elds')}</span>
              </div>
              <div className="flex flex-col gap-5">
                {MARCUS.hos.map((h) => (
                  <div key={h.key}>
                    <div className="mb-2 flex items-baseline justify-between gap-3 text-body-sm">
                      <span className="text-primary">{t(`network.drivers.detail.hosRows.${h.key}`)}</span>
                      <span className="tabular text-primary">{h.value}</span>
                    </div>
                    <Bar value={h.pct} tone={h.tone === 'warn' ? 'warn' : 'ink'} className="h-2" />
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center gap-2 rounded-md bg-ff-warning-50 px-3 py-2.5 text-body-sm text-ff-warning-700">
                <Icon name="clock" size={14} />
                {t('network.drivers.detail.breakNote')}
              </div>
            </Card>
            <div className="grid grid-cols-2 gap-4">
              <Metric label={t('network.drivers.detail.onTime')} value={MARCUS.onTime} sub={t('network.drivers.detail.onTimeSub')} subTone="ok" />
              <Metric label={t('network.drivers.detail.rating')} value={MARCUS.rating} sub={t('network.drivers.detail.ratingSub')} />
              <Metric label={t('network.drivers.detail.deliveries')} value={MARCUS.deliveries} sub={t('network.drivers.detail.deliveriesSub')} />
              <Metric label={t('network.drivers.detail.safety')} value={MARCUS.safety} sub={t('network.drivers.detail.safetySub')} subTone="ok" />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-h2 text-primary">{t('network.drivers.detail.recent')}</h2>
                <Link to="/shipments" className="focus-ring inline-flex items-center gap-1 text-body-sm font-medium text-ff-brand-500 hover:underline">
                  {t('network.drivers.detail.allDeliveries', { count: 162 })}
                  <Icon name="arrowRight" size={14} />
                </Link>
              </div>
              <ul className="flex flex-col">
                {MARCUS.recent.map((r) => (
                  <li key={r.id} className="flex items-center gap-3 border-t border-line py-3">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-ff-brand-500 text-white"><Icon name="package" size={16} /></span>
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-body-md text-primary">{r.route}</div>
                      <div className="text-caption text-tertiary">{r.id} · {r.when}</div>
                    </div>
                    <Badge tone="success" icon="check">{t('network.drivers.detail.onTimeChip')}</Badge>
                  </li>
                ))}
              </ul>
            </Card>
            <AgentCard>
              <AgentLabel>{t('network.drivers.detail.insightLabel')}</AgentLabel>
              <h3 className="mt-4 text-h2 text-primary">{t('network.drivers.detail.insightTitle')}</h3>
              <p className="mt-2 text-body-md text-secondary">{t('network.drivers.detail.insightBody')}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                <Button variant="dark" size="sm">{t('network.drivers.detail.applySchedule')}</Button>
                <Button variant="ghost" size="sm">{t('network.common.dismiss')}</Button>
              </div>
            </AgentCard>
          </div>
        </div>

        <aside className="flex min-w-0 flex-col gap-4">
          <Card tone="surface" padded={false} className="overflow-hidden">
            <div className="relative flex h-48 items-center justify-center bg-gradient-to-br from-ff-neutral-50 to-muted">
              <Icon name="truck" size={64} className="text-tertiary" />
              <div className="absolute start-3 top-3 flex gap-2">
                <StatusBadge status="inService">{t('network.drivers.detail.inService')}</StatusBadge>
                <Badge tone="ai" icon="ai">{t('network.drivers.detail.health', { score: 86 })}</Badge>
              </div>
            </div>
            <div className="p-5">
              <div className="text-h2 text-primary">V-204</div>
              <div className="text-body-sm text-secondary">2023 Peterbilt 389 · Sleeper</div>
              <dl className="mt-4 grid grid-cols-3 divide-x divide-line border-y border-line py-3 text-center">
                <Stat label={t('network.drivers.detail.fuel')} value="64%" />
                <Stat label={t('network.drivers.detail.odometer')} value="82,420 mi" />
                <Stat label={t('network.drivers.detail.service')} value="PM-B in 12 d" tone="warn" />
              </dl>
              <div className="mt-4 flex items-center justify-between text-body-sm text-secondary">
                <span className="flex items-center gap-2"><Icon name="pin" size={14} />I-80 E · Vallejo · 38 mph</span>
                <Icon name="chevronRight" size={14} />
              </div>
            </div>
          </Card>
          <Card>
            <h2 className="mb-2 text-overline uppercase text-tertiary">{t('network.drivers.detail.profile')}</h2>
            <dl>
              {MARCUS.profile.map((p) => (
                <KeyValueRow key={p.key} label={t(`network.drivers.detail.profileRows.${p.key}`)} value={p.value} />
              ))}
            </dl>
          </Card>
        </aside>
      </div>
    </>
  )
}

function Metric({ label, value, sub, subTone }: { label: string; value: string; sub: string; subTone?: 'ok' }) {
  return (
    <Card className="flex flex-col justify-between">
      <div className="text-overline uppercase text-tertiary">{label}</div>
      <div className="mt-3 text-metric-lg tabular text-primary">{value}</div>
      <div className={cn('mt-1 text-caption', subTone === 'ok' ? 'text-ff-success-700' : 'text-secondary')}>{sub}</div>
    </Card>
  )
}

function Stat({ label, value, tone }: { label: string; value: string; tone?: 'warn' }) {
  return (
    <div className="px-2">
      <dt className="text-overline uppercase text-tertiary">{label}</dt>
      <dd className={cn('mt-1 text-body-sm font-medium tabular', tone === 'warn' ? 'text-ff-warning-700' : 'text-primary')}>{value}</dd>
    </div>
  )
}
