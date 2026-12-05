import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { OpsHeader } from '../../components/operations/OpsHeader'
import { AgentKicker, AgentTag, AiOrb, Chip, Fact, Panel, AiPanel, Initials } from '../../components/operations/primitives'
import { TruckArt } from '../../components/operations/TruckArt'
import { ApproveRerouteModal, ReassignDriverModal, ShareTrackingModal } from '../../components/operations/OpsModals'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { useScreenState } from '../../hooks/useScreenState'
import { SHIPMENT_DETAIL } from '../../data/operations'
import { cn } from '../../lib/cn'
import { Icon } from '../../components/icons/Icon'

export function ShipmentDetailPage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')
  const rerouted = useScreenState() === 'rerouted'

  return (
    <>
      <OpsHeader
        back={{ to: '/shipments', label: t('operations.common.back') }}
        breadcrumb={t('operations.detail.crumb')}
        title={t('operations.detail.title', { id: SHIPMENT_DETAIL.id })}
        actions={
          <>
            <Button variant="secondary" icon="tracking" onClick={() => modal.open('share-tracking')}>{t('operations.detail.share')}</Button>
            <Button variant="secondary" icon="phone">{t('operations.detail.callDriver')}</Button>
            {rerouted ? (
              <Button variant="secondary" icon="check">{t('operations.detail.rerouteApproved')}</Button>
            ) : (
              <Button variant="dark" icon="check" onClick={() => modal.open('approve-reroute')}>{t('operations.detail.approve')}</Button>
            )}
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="flex min-w-0 flex-col gap-6">
          <Hero rerouted={rerouted} onReassign={() => modal.open('reassign-driver')} />
          <div className="grid gap-6 md:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
            <LoadPlan />
            <div className="flex flex-col gap-6">
              <Panel className="flex flex-col gap-4">
                <Fact label={t('operations.detail.poBol')} value={SHIPMENT_DETAIL.po} />
                <Fact label={t('operations.detail.pickup')} value={SHIPMENT_DETAIL.pickup} />
              </Panel>
              <Panel>
                <div className="mb-3 flex items-center justify-between">
                  <h2 className="text-h2 text-primary">{t('operations.detail.documents')}</h2>
                  <span className="text-caption tabular text-secondary">{SHIPMENT_DETAIL.documents}</span>
                </div>
                <ul className="flex flex-col divide-y divide-line text-body-sm">
                  {(['bol', 'rate', 'pod'] as const).map((d) => (
                    <li key={d} className="flex items-center gap-3 py-2.5">
                      <Icon name="fileText" size={16} className="text-ff-brand-500" />
                      <span className="min-w-0 flex-1 truncate text-primary">{t(`operations.detail.docs.${d}`)}</span>
                      <span className="text-caption text-tertiary">{t(`operations.detail.docs.${d}Status`)}</span>
                    </li>
                  ))}
                </ul>
              </Panel>
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-6">
          <RiskCard rerouted={rerouted} onApprove={() => modal.open('approve-reroute')} />
          <Panel tone="surface">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-h2 text-primary">{t('operations.detail.timeline.title')}</h2>
              <span className="text-overline uppercase text-tertiary">{t('operations.detail.timeline.zone')}</span>
            </div>
            <ol className="flex flex-col">
              {SHIPMENT_DETAIL.timeline.map((e, i) => (
                <li key={e.time} className="relative grid grid-cols-[3.5rem_1fr] gap-3 pb-5 last:pb-0">
                  <span className="pt-0.5 text-caption tabular text-tertiary">{e.time}</span>
                  <span className="relative ps-6">
                    <span className={cn('absolute start-0 top-1 size-3 rounded-full', e.state === 'done' ? 'bg-ff-success-500' : 'border-2 border-strong bg-surface')} />
                    {i < SHIPMENT_DETAIL.timeline.length - 1 && <span className="absolute start-[5px] top-4 -bottom-1 w-px bg-line" />}
                    <span className="block text-body-md text-primary">{t(`operations.detail.timeline.events.${i}`)}</span>
                  </span>
                </li>
              ))}
            </ol>
          </Panel>
        </div>
      </div>

      <ApproveRerouteModal open={modal.isOpen('approve-reroute')} onOpenChange={(o) => !o && modal.close()} />
      <ShareTrackingModal open={modal.isOpen('share-tracking')} onOpenChange={(o) => !o && modal.close()} />
      <ReassignDriverModal open={modal.isOpen('reassign-driver')} onOpenChange={(o) => !o && modal.close()} />
    </>
  )
}

function Hero({ rerouted, onReassign }: { rerouted: boolean; onReassign: () => void }) {
  const { t } = useTranslation()
  return (
    <section className="relative overflow-hidden rounded-card bg-subtle p-6">
      <div className="flex flex-wrap items-start justify-between gap-6">
        <div className="min-w-0">
          <AgentKicker>{rerouted ? t('operations.detail.hero.approved') : t('operations.detail.hero.flagged')}</AgentKicker>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <h2 className="text-h1 text-primary">{t('operations.overview.route.title')}</h2>
            <Chip tone={rerouted ? 'ai' : 'warning'} icon={rerouted ? 'truck' : 'alert'}>{t(rerouted ? 'operations.status.inTransit' : 'operations.status.atRisk')}</Chip>
          </div>
          <p className="mt-1 text-caption text-secondary">SF-48291 · Acme Retail · 14 pallets</p>
        </div>
        <div className="flex gap-7 text-end">
          <Stat label={t('operations.overview.route.window')} value="15:00–15:30" />
          {rerouted ? (
            <>
              <Stat label={t('operations.detail.hero.etaNow')} value="15:18" tone="lime" sub={t('operations.detail.hero.inside')} />
              <Stat label={t('operations.detail.hero.saved')} value="31 min" tone="brand" sub={t('operations.detail.hero.via')} />
            </>
          ) : (
            <>
              <Stat label={t('operations.overview.route.etaNow')} value="15:49" tone="danger" sub={t('operations.overview.route.late')} />
              <Stat label={t('operations.overview.route.withDetour')} value="15:18" tone="brand" sub={t('operations.overview.route.inside')} />
            </>
          )}
        </div>
      </div>

      <div className="relative mt-4 h-[250px]">
        <TruckArt className="absolute start-1/2 top-1/2 h-auto w-[90%] -translate-x-1/2 -translate-y-1/2" />
        <Callout className="start-0 top-[4%]">
          <div className="flex items-center gap-2">
            <Initials name="Marcus Johnson" size={28} />
            <div>
              <div className="text-body-sm font-medium text-primary">Marcus Johnson</div>
              <div className="text-caption text-secondary">{t('operations.overview.route.driverMeta')}</div>
            </div>
            <button type="button" onClick={onReassign} className="focus-ring ms-2 rounded-full px-2 py-0.5 text-caption font-medium text-ff-brand-600 hover:bg-ff-ai-50">{t('operations.detail.hero.reassign')}</button>
          </div>
        </Callout>
        <Callout className="end-0 top-[8%]">
          <Metric label={t('operations.overview.route.reefer')} value={t('operations.overview.route.reeferValue')} />
        </Callout>
        <Callout className="end-[2%] top-[56%]">
          <Metric label={t('operations.overview.route.load')} value={t('operations.overview.route.loadValue')} />
        </Callout>
        <Callout className="start-0 top-[44%]">
          <Metric label={t('operations.overview.route.speed')} value={t('operations.overview.route.speedValue')} tone="brand" />
        </Callout>
        <Callout className="start-0 top-[72%]">
          <Metric label={t('operations.overview.route.fuel')} value={t('operations.overview.route.fuelValue')} />
        </Callout>
      </div>

      <RouteProgress rerouted={rerouted} />
    </section>
  )
}

function RouteProgress({ rerouted }: { rerouted: boolean }) {
  const { t } = useTranslation()
  const stops = [
    { k: 'oakland', at: 0, time: '09:48', tone: 'done' },
    { k: 'richmond', at: 25, time: '10:41', tone: 'done' },
    { k: 'vallejo', at: 52, time: '', tone: 'current' },
    { k: 'fairfield', at: 78, time: '12:55', tone: 'todo' },
    { k: 'sacramento', at: 100, time: rerouted ? '15:18' : '15:49', tone: 'end' },
  ] as const
  return (
    <div className="relative mt-6 h-24">
      <div className="absolute inset-x-0 top-3 h-0.5 bg-strong" aria-hidden />
      <div className="absolute start-0 top-3 h-0.5 w-1/2 bg-inverse" aria-hidden />
      <span className="absolute top-0 h-12 w-[26%] start-[52%] -translate-x-1/2 rounded-t-full border-2 border-dashed border-ff-brand-500 border-b-0 opacity-70" aria-hidden />
      <div className="absolute start-[52%] top-[-10px] -translate-x-1/2 rounded-full bg-surface px-2.5 py-1 text-caption font-medium text-ff-brand-600 shadow-drop-sm">
        <span className="inline-flex items-center gap-1.5"><AiOrb size={14} />{t('operations.detail.hero.detour')}</span>
      </div>
      {stops.map((s) => (
        <div
          key={s.k}
          style={{ insetInlineStart: `${s.at}%` }}
          className={cn('absolute top-0 flex w-28 -translate-x-1/2 flex-col items-center text-center rtl:translate-x-1/2', s.at === 100 && 'end-0 start-auto translate-x-0 items-end text-end rtl:translate-x-0')}
        >
          <span className={cn('mt-2 size-3.5 rounded-full border-2', s.tone === 'done' || s.tone === 'end' ? 'border-inverse bg-inverse' : s.tone === 'current' ? 'border-ff-danger-500 bg-surface' : 'border-strong bg-surface')} />
          <span className="mt-2 text-body-sm font-medium text-primary">{t(`operations.detail.hero.stops.${s.k}`)}</span>
          <span className={cn('text-caption tabular', s.tone === 'end' ? 'text-ff-success-700' : 'text-tertiary')}>{s.time || t('operations.detail.hero.speed')}</span>
        </div>
      ))}
    </div>
  )
}

function Stat({ label, value, sub, tone }: { label: string; value: string; sub?: string; tone?: 'danger' | 'brand' | 'lime' }) {
  return (
    <div>
      <div className="text-overline uppercase text-tertiary">{label}</div>
      <div className={cn('mt-1 text-metric-lg tabular', tone === 'danger' ? 'text-ff-danger-500' : tone === 'brand' ? 'text-ff-brand-500' : tone === 'lime' ? 'text-ff-success-700' : 'text-primary')}>{value}</div>
      {sub && <div className={cn('text-caption', tone === 'danger' ? 'text-ff-danger-700' : tone === 'brand' ? 'text-ff-brand-600' : 'text-ff-success-700')}>{sub}</div>}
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

function LoadPlan() {
  const { t } = useTranslation()
  const { used, total } = SHIPMENT_DETAIL.positions
  return (
    <Panel>
      <div className="mb-1 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-h2 text-primary">{t('operations.detail.load.title', { trailer: SHIPMENT_DETAIL.trailer })}</h2>
          <p className="text-caption text-secondary">{t('operations.detail.load.sub', { used, total, weight: SHIPMENT_DETAIL.weight.used, max: SHIPMENT_DETAIL.weight.total })}</p>
        </div>
        <Chip tone="ai" icon="snowflake">{t('operations.detail.load.stable')}</Chip>
      </div>
      <div className="mt-5 grid grid-cols-[repeat(13,minmax(0,1fr))] gap-1.5" role="img" aria-label={t('operations.detail.load.title', { trailer: SHIPMENT_DETAIL.trailer })}>
        {Array.from({ length: total }).map((_, i) => (
          <span key={i} className={cn('aspect-[3/4] rounded-sm border', i < used ? 'border-ff-brand-200 bg-ff-brand-100' : 'border-line bg-surface')} />
        ))}
      </div>
    </Panel>
  )
}

function RiskCard({ rerouted, onApprove }: { rerouted: boolean; onApprove: () => void }) {
  const { t } = useTranslation()
  return (
    <AiPanel className="p-0">
      <div className="p-5">
        <div className="flex items-center justify-between gap-3">
          <AgentTag>{t('operations.agents.route')}</AgentTag>
          <span className="text-caption text-ff-brand-600">{t('operations.detail.risk.meta')}</span>
        </div>
        <h2 className="mt-4 text-h2 text-primary">{t('operations.detail.risk.title')}</h2>
        <dl className="mt-4 flex flex-col gap-4 text-body-sm">
          {(['what', 'why', 'rec'] as const).map((k) => (
            <div key={k}>
              <dt className="text-overline uppercase text-tertiary">{t(`operations.detail.risk.${k}Label`)}</dt>
              <dd className="mt-1 text-primary">{t(`operations.detail.risk.${k}Text`)}</dd>
            </div>
          ))}
        </dl>
        <div className="mt-5 grid grid-cols-3 gap-3 rounded-md bg-surface p-4">
          <Fig value={t('operations.detail.risk.timeSavedValue')} label={t('operations.detail.risk.timeSaved')} tone="success" />
          <Fig value="+4.2 mi" label={t('operations.detail.risk.extra')} />
          <Fig value={t('operations.detail.risk.kept')} label={t('operations.detail.risk.window')} tone="success" />
        </div>
      </div>
      <div className="border-t border-ff-brand-100 px-5 py-4">
        {rerouted ? (
          <p className="flex items-start gap-2 text-body-sm text-primary">
            <Icon name="checkCircle" size={16} className="mt-0.5 text-ff-success-500" />
            {t('operations.detail.risk.approvedBy')}
          </p>
        ) : (
          <p className="flex items-start gap-2 text-body-sm text-primary">
            <Icon name="lock" size={14} className="mt-0.5 text-ff-brand-500" />
            {t('operations.detail.risk.needs')}
          </p>
        )}
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {!rerouted && (
            <Button variant="dark" icon="check" onClick={onApprove}>{t('operations.detail.approve')}</Button>
          )}
          <Button variant="secondary" icon="view">{t('operations.detail.risk.view')}</Button>
          {!rerouted && <Button variant="ghost">{t('operations.common.dismiss')}</Button>}
        </div>
      </div>
    </AiPanel>
  )
}

function Fig({ value, label, tone }: { value: string; label: string; tone?: 'success' }) {
  return (
    <div className="min-w-0">
      <div className={cn('text-body-md font-medium tabular', tone === 'success' ? 'text-ff-success-700' : 'text-primary')}>{value}</div>
      <div className="text-caption text-secondary">{label}</div>
    </div>
  )
}
