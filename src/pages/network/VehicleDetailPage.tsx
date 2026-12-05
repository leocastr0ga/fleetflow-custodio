import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Avatar'
import { Icon } from '../../components/icons/Icon'
import { AgentCard, AgentLabel } from '../../components/ui/AgentCard'
import { StatusBadge } from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { KeyValueRow } from '../../components/ui/KeyValueRow'
import { PageHeader } from '../../components/ui/PageHeader'
import { EngineHoursChart } from '../../components/network/charts'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { V204 } from '../../data/network'
import { cn } from '../../lib/cn'
import { ScheduleServiceFlow } from '../../components/network/ScheduleServiceFlow'

const HISTORY_ICON = { calendar: 'calendar', check: 'checkCircle', shield: 'shield' } as const

export function VehicleDetailPage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')
  const e = V204.engine
  const idx = e.labels.indexOf('Sep 28')

  return (
    <>
      <PageHeader
        back={{ to: '/vehicles', label: t('network.vehicles.backToList') }}
        breadcrumb={t('network.vehicles.detail.crumb')}
        title={t('network.vehicles.detail.title', { unit: V204.unit })}
        actions={
          <>
            <Button variant="secondary" icon="file">{t('network.vehicles.detail.report')}</Button>
            <Button variant="secondary" icon="userGear">{t('network.vehicles.detail.reassign')}</Button>
            <Button variant="primary" icon="wrench" onClick={() => modal.open('schedule-service')}>{t('network.vehicles.detail.scheduleService')}</Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex min-w-0 flex-col gap-4">
          <Card className="grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <div className="relative flex min-h-56 items-center justify-center rounded-md bg-gradient-to-br from-ff-neutral-50 to-muted">
              <Icon name="truck" size={80} className="text-tertiary" />
            </div>
            <div className="flex min-w-0 flex-col">
              <div className="flex flex-wrap items-center gap-3 text-body-sm text-secondary">
                <StatusBadge status="inService">{t('network.vehicles.status.inService')}</StatusBadge>
                <span className="text-tertiary">{t('network.drivers.detail.updated')}</span>
              </div>
              <dl className="mt-4 flex flex-col">
                <KeyValueRow label={t('network.vehicles.detail.assignedDriver')} value={<span className="inline-flex items-center gap-2"><Avatar name={V204.driver} size={24} />{V204.driver}</span>} />
                <KeyValueRow label={t('network.vehicles.detail.currentLocation')} value={<span className="inline-flex items-center gap-1.5"><Icon name="pin" size={14} className="text-secondary" />{V204.location}</span>} />
                <KeyValueRow label={t('network.vehicles.detail.plateVin')} value={V204.plate} />
                <KeyValueRow label={t('network.vehicles.detail.modelClass')} value={V204.modelYear} />
                <KeyValueRow label={t('network.vehicles.detail.homeBase')} value={V204.homeBase} />
              </dl>
            </div>
          </Card>

          <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
            <Stat label={t('network.vehicles.detail.odometer')} value={V204.odometer} sub={V204.odometerNote} />
            <Stat label={t('network.vehicles.detail.fuel')} value={V204.fuel} sub={V204.fuelNote} />
            <Stat label={t('network.vehicles.detail.utilization')} value={V204.utilization} sub={V204.utilizationNote} subTone="ok" />
            <Stat label={t('network.vehicles.detail.costPerMile')} value={V204.costPerMile} sub={V204.costNote} subTone="ok" />
            <Stat label={t('network.vehicles.detail.nextService')} value={V204.nextService} sub={V204.nextServiceNote} subTone="warn" />
          </div>

          <Card>
            <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="text-h2 text-primary">{t('network.vehicles.detail.engineHours')}</h2>
                <p className="mt-0.5 text-caption text-secondary">{t('network.vehicles.detail.engineSub')}</p>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-caption text-secondary">
                <span className="flex items-center gap-1.5"><span className="size-2 bg-inverse" />{t('network.vehicles.detail.driving')}</span>
                <span className="flex items-center gap-1.5"><span className="size-2 bg-ff-neutral-50 ring-1 ring-strong" />{t('network.vehicles.detail.idle')}</span>
                <span className="flex items-center gap-1.5"><span className="size-2 bg-ff-brand-500" />{t('network.vehicles.detail.today')}</span>
                <span className="flex items-center gap-1.5"><span className="h-0 w-4 border-t-2 border-dashed border-ff-success-500" />{t('network.vehicles.detail.target')}</span>
              </div>
            </div>
            <EngineHoursChart
              ariaLabel={t('network.vehicles.detail.engineHours')}
              labels={e.labels}
              driving={e.driving}
              idle={e.idle}
              target={10}
              todayIndex={idx}
              tooltip={(i) => ({
                title: `${e.labels[i]}`,
                rows: [
                  { label: t('network.vehicles.detail.driving'), value: hm(e.driving[i]), tone: 'ink' },
                  { label: t('network.vehicles.detail.idle'), value: hm(e.idle[i]), tone: 'muted' },
                  { label: t('network.vehicles.detail.vsTarget'), value: `${e.driving[i] >= 10 ? '+' : '−'}${hm(Math.abs(e.driving[i] - 10))}`, tone: 'ok' },
                ],
              })}
            />
          </Card>
        </div>

        <aside className="flex min-w-0 flex-col gap-4">
          <AgentCard>
            <AgentLabel>{t('network.vehicles.detail.agentLabel')}</AgentLabel>
            <h2 className="mt-4 text-h2 text-primary">{t('network.vehicles.detail.agentTitle')}</h2>
            <dl className="mt-4 flex flex-col gap-3 rounded-card bg-surface p-4 text-body-sm">
              <div>
                <dt className="text-overline uppercase text-tertiary">{t('network.vehicles.detail.why')}</dt>
                <dd className="mt-1 text-primary">{t('network.vehicles.detail.whyBody')}</dd>
              </div>
              <div>
                <dt className="text-overline uppercase text-tertiary">{t('network.vehicles.detail.impact')}</dt>
                <dd className="mt-1 text-primary">{t('network.vehicles.detail.impactBody')}</dd>
              </div>
            </dl>
            <div className="mt-4 flex flex-wrap items-center gap-3">
              <Button variant="dark" size="sm" icon="calendar" onClick={() => modal.open('schedule-service')}>{t('network.vehicles.detail.scheduleService')}</Button>
              <Button variant="ghost" size="sm">{t('network.vehicles.detail.remind')}</Button>
            </div>
          </AgentCard>

          <Card>
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-h2 text-primary">{t('network.vehicles.detail.serviceHistory')}</h2>
              <span className="text-caption text-secondary">{t('network.vehicles.detail.lifetime', { amount: '$18.6k' })}</span>
            </div>
            <ul className="flex flex-col">
              {V204.history.map((h) => (
                <li key={h.key} className="flex items-center gap-3 border-t border-line py-3 first:border-t-0">
                  <span className={cn('inline-flex size-9 shrink-0 items-center justify-center rounded-full', h.tone === 'warn' ? 'bg-ff-warning-50 text-ff-warning-700' : 'bg-ff-success-50 text-ff-success-700')}>
                    <Icon name={HISTORY_ICON[h.icon]} size={16} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-body-md font-medium text-primary">{t(`network.vehicles.detail.history.${h.key}.title`)}</div>
                    <div className="text-caption text-secondary">{t(`network.vehicles.detail.history.${h.key}.meta`)}</div>
                  </div>
                  <span className="text-caption text-tertiary">{h.date}</span>
                </li>
              ))}
            </ul>
          </Card>
        </aside>
      </div>

      <ScheduleServiceFlow open={modal.isOpen('schedule-service')} onOpenChange={(o) => !o && modal.close()} />
    </>
  )
}

function hm(hours: number) {
  const m = Math.round(hours * 60)
  return `${Math.floor(m / 60)}h ${String(m % 60).padStart(2, '0')}m`
}

function Stat({ label, value, sub, subTone }: { label: string; value: string; sub: string; subTone?: 'ok' | 'warn' }) {
  return (
    <Card className="min-w-0">
      <div className="text-overline uppercase text-tertiary">{label}</div>
      <div className="mt-2 whitespace-nowrap text-metric-md leading-none font-light tabular text-primary">{value}</div>
      <div className={cn('mt-1 text-caption', subTone === 'ok' ? 'text-ff-success-700' : subTone === 'warn' ? 'text-ff-warning-700' : 'text-secondary')}>{sub}</div>
    </Card>
  )
}
