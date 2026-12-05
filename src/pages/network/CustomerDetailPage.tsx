import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate, useParams } from 'react-router'
import { Button } from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Avatar'
import { Icon } from '../../components/icons/Icon'
import { AgentCard, AgentLabel, Chip, NetHeader, Panel, Segmented, UnderlineTabs } from '../../components/network/primitives'
import { OnTimeLineChart } from '../../components/network/charts'
import { CustomerBriefDialog } from '../../components/network/customers-dialogs'
import { CUSTOMERS, customerDetail } from '../../data/network'
import { EmptyState } from '../../components/ui/EmptyState'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { cn } from '../../lib/cn'

type Tab = 'overview' | 'shipments' | 'communication' | 'documents' | 'contracts' | 'billing' | 'addresses'

export function CustomerDetailPage() {
  const { t } = useTranslation()
  const { id = 'acme-retail' } = useParams()
  const navigate = useNavigate()
  const modal = useOverlayParam('modal')
  const [tab, setTab] = useState<Tab>('overview')
  const [range, setRange] = useState<'30d' | '90d' | '1y'>('30d')
  const row = CUSTOMERS.find((c) => c.id === id)
  if (!row) {
    return (
      <>
        <NetHeader back={{ to: '/customers', label: t('network.customers.backToList') }} crumb={t('network.customers.title')} title={t('network.customers.notFound.title', 'Customer not found')} />
        <EmptyState
          icon="building"
          title={t('network.customers.notFound.title', 'Customer not found')}
          description={t('network.customers.notFound.body', 'No customer matches “{{id}}”. It may have been removed or the link is out of date.', { id })}
          action={<Button variant="secondary" icon="arrowLeft" onClick={() => navigate('/customers')}>{t('network.customers.backToList')}</Button>}
        />
      </>
    )
  }
  const ACME = customerDetail(row)
  const name = ACME.name
  const segment = ACME.segment

  const tabs: { value: Tab; label: string; count?: number }[] = [
    { value: 'overview', label: t('network.customers.detail.tabs.overview') },
    { value: 'shipments', label: t('network.customers.detail.tabs.shipments'), count: 296 },
    { value: 'communication', label: t('network.customers.detail.tabs.communication'), count: 48 },
    { value: 'documents', label: t('network.customers.detail.tabs.documents'), count: 36 },
    { value: 'contracts', label: t('network.customers.detail.tabs.contracts'), count: 2 },
    { value: 'billing', label: t('network.customers.detail.tabs.billing') },
    { value: 'addresses', label: t('network.customers.detail.tabs.addresses'), count: 6 },
  ]

  return (
    <>
      <NetHeader
        back={{ to: '/customers', label: t('network.customers.backToList') }}
        avatar={
          <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-md bg-ff-brand-500 text-white">
            <Icon name="package" size={26} />
          </span>
        }
        crumb={t('network.customers.detail.crumb', { name, segment: segment.split(' · ')[0] })}
        title={name}
        sub={
          <Chip tone="ok" icon="checkCircle">{t('network.customers.detail.activeAccount')}</Chip>
        }
        actions={
          <>
            <Button variant="secondary" icon="messages">{t('network.customers.detail.message')}</Button>
            <Button variant="secondary" icon="file" onClick={() => modal.open('brief')}>{t('network.customers.detail.accountBrief')}</Button>
            <Button variant="primary" icon="plus">{t('network.customers.detail.bookShipment')}</Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[320px_minmax(0,1fr)]">
        <aside className="flex min-w-0 flex-col gap-4">
          <section className="overflow-hidden rounded-card bg-subtle">
            <div className="border-b border-line p-5">
              <div className="text-overline uppercase text-tertiary">{t('network.customers.detail.health')}</div>
              <div className="mt-2 flex items-baseline gap-2">
                <span className="text-metric-xl tabular text-primary">{ACME.score}</span>
                <span className="text-body-md text-secondary">/ 100 · {t('network.customers.detail.healthy')}</span>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-1">
                {[0, 1, 2, 3].map((i) => (
                  <span key={i} className={cn('h-1.5 rounded-full', i < 3 ? 'bg-ff-lime-400' : 'bg-muted')} />
                ))}
              </div>
              <div className="mt-3 text-caption text-ff-success-700">{t('network.customers.detail.healthUp')}</div>
            </div>
            <dl className="px-5 py-1">
              <Row label={t('network.customers.detail.owner')}>
                <span className="inline-flex items-center gap-2"><Avatar name={ACME.owner} size={24} />{ACME.owner}</span>
              </Row>
              <Row label={t('network.customers.detail.customerSince')}>{ACME.customerSince}</Row>
              <Row label={t('network.customers.detail.contract')}>{ACME.contract}</Row>
              <Row label={t('network.customers.detail.paymentTerms')}>{ACME.paymentTerms}</Row>
              <Row label={t('network.customers.detail.locations')}>{ACME.locations}</Row>
              <Row label={t('network.customers.detail.prefers')}>{ACME.prefers}</Row>
            </dl>
            <div className="border-t border-line px-5 py-4">
              <div className="mb-3 text-overline uppercase text-tertiary">{t('network.customers.detail.contacts')}</div>
              <ul className="flex flex-col gap-3">
                {ACME.contacts.map((c) => (
                  <li key={c.name} className="flex items-center gap-3">
                    <Avatar name={c.name} size={36} />
                    <div className="min-w-0 flex-1">
                      <div className="truncate text-body-md font-medium text-primary">{c.name}</div>
                      <div className="truncate text-caption text-tertiary">{c.role}</div>
                    </div>
                    {c.primary ? (
                      <Chip>{t('network.customers.detail.primary')}</Chip>
                    ) : (
                      <span className="inline-flex size-8 items-center justify-center rounded-full text-secondary"><Icon name="mail" size={16} /></span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </aside>

        <div className="flex min-w-0 flex-col gap-4">
          <UnderlineTabs label={t('network.customers.detail.tabsLabel')} value={tab} onChange={setTab} items={tabs} />

          <AgentCard className="flex flex-col gap-4 p-6">
            <AgentLabel>{t('network.customers.detail.brief.label', { time: '11:56 AM' })}</AgentLabel>
            <p className="text-statement text-primary">{t('network.customers.detail.brief.statement')}</p>
            <div className="flex flex-wrap gap-2">
              <Chip>{t('network.customers.detail.brief.chips.active')}</Chip>
              <Chip tone="warn">{t('network.customers.detail.brief.chips.onTime')}</Chip>
              <Chip tone="danger">{t('network.customers.detail.brief.chips.exceptions')}</Chip>
              <Chip tone="ok">{t('network.customers.detail.brief.chips.volume')}</Chip>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-card bg-surface p-4">
              <div className="min-w-0">
                <div className="text-overline uppercase text-tertiary">{t('network.customers.detail.brief.opportunity')}</div>
                <div className="mt-1 text-body-md text-primary">{t('network.customers.detail.brief.opportunityBody')}</div>
              </div>
              <button type="button" onClick={() => modal.open('brief')} className="focus-ring inline-flex items-center gap-1.5 text-body-sm font-medium text-primary hover:underline">
                {t('network.customers.detail.brief.viewAnalysis')}
                <Icon name="arrowRight" size={14} />
              </button>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="dark" size="sm" icon="send">{t('network.customers.detail.brief.sendEta')}</Button>
              <Button variant="secondary" size="sm">{t('network.customers.detail.brief.dockSlots')}</Button>
              <Button variant="ghost" size="sm" icon="calendar">{t('network.customers.detail.brief.qbr')}</Button>
            </div>
          </AgentCard>

          <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_260px]">
            <Panel>
              <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-h2 text-primary">{t('network.customers.detail.chart.title')}</h2>
                  <p className="mt-0.5 text-caption text-secondary">{t('network.customers.detail.chart.sub')}</p>
                </div>
                <Segmented
                  size="sm"
                  label={t('network.customers.detail.chart.range')}
                  value={range}
                  onChange={setRange}
                  options={[
                    { value: '30d', label: '30d' },
                    { value: '90d', label: '90d' },
                    { value: '1y', label: '1y' },
                  ]}
                />
              </div>
              <OnTimeLineChart
                ariaLabel={t('network.customers.detail.chart.title')}
                points={ACME.onTime}
                target={95}
                xLabels={['Sep 4', 'Sep 11', 'Oct 3']}
              />
            </Panel>
            <div className="grid grid-cols-2 gap-3 lg:grid-cols-2">
              <Stat label={t('network.customers.detail.stats.active')} value="12" sub={t('network.customers.detail.stats.activeSub')} />
              <Stat label={t('network.customers.detail.stats.completed')} value="284" sub={t('network.customers.detail.stats.completedSub')} />
              <Stat label={t('network.customers.detail.stats.revenue')} value="$412.8k" sub={t('network.customers.detail.stats.revenueSub')} tone="ok" />
              <Stat label={t('network.customers.detail.stats.cost')} value="$1,453" sub={t('network.customers.detail.stats.costSub')} tone="ok" />
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <Panel>
              <h2 className="mb-4 text-h2 text-primary">{t('network.customers.detail.lanes.title')}</h2>
              <ul className="flex flex-col">
                {(['lane1', 'lane2'] as const).map((k) => (
                  <li key={k} className="flex items-center justify-between gap-3 border-t border-line py-3 first:border-t-0">
                    <span className="text-body-md text-primary">{t(`network.customers.detail.lanes.${k}`)}</span>
                    <span className="text-caption tabular text-secondary">{t(`network.customers.detail.lanes.${k}Meta`)}</span>
                  </li>
                ))}
              </ul>
            </Panel>
            <Panel>
              <h2 className="mb-4 text-h2 text-primary">{t('network.customers.detail.contracts.title', { count: 2 })}</h2>
              <ul className="flex flex-col">
                <li className="flex items-center justify-between gap-3 border-t border-line py-3 first:border-t-0">
                  <span className="text-body-md text-primary">{t('network.customers.detail.contracts.dedicated')}</span>
                  <span className="text-caption text-secondary">{t('network.customers.detail.contracts.renews')}</span>
                </li>
              </ul>
            </Panel>
          </div>
        </div>
      </div>

      <CustomerBriefDialog open={modal.isOpen('brief')} onOpenChange={(o) => !o && modal.close()} customer={ACME.name} />
    </>
  )
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-line py-3 last:border-b-0">
      <dt className="shrink-0 text-body-md text-secondary">{label}</dt>
      <dd className="min-w-0 text-end text-body-md text-primary">{children}</dd>
    </div>
  )
}

function Stat({ label, value, sub, tone }: { label: string; value: string; sub: string; tone?: 'ok' }) {
  return (
    <Panel className="min-w-0">
      <div className="text-overline uppercase text-tertiary">{label}</div>
      <div className="mt-2 text-metric-md tabular text-primary">{value}</div>
      <div className={cn('mt-1 text-caption', tone === 'ok' ? 'text-ff-success-700' : 'text-secondary')}>{sub}</div>
    </Panel>
  )
}
