import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router'
import { Button, IconButton } from '../../components/ui/Button'
import { EmptyState } from '../../components/ui/EmptyState'
import { PageHeader } from '../../components/ui/PageHeader'
import { MonitoringPill } from '../../components/ui/MonitoringPill'
import { UnderlineTabs } from '../../components/ui/Tabs'
import { KpiStrip, type DeltaTone } from '../../components/ui/Stats'
import { DataTable } from '../../components/ui/DataTable'
import { Badge, StatusBadge, type Tone } from '../../components/ui/Badge'
import { AgentTag } from '../../components/ui/AgentCard'
import { Avatar } from '../../components/ui/Avatar'
import { ExceptionRulesFlow, LogExceptionFlow } from '../../components/operations/OpsModals'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { useScreenState } from '../../hooks/useScreenState'
import { EXCEPTIONS } from '../../data/operations'
import { cn } from '../../lib/cn'
import { Icon } from '../../components/icons/Icon'

type Tab = 'open' | 'critical' | 'high' | 'medium' | 'low' | 'resolved'
type ExceptionRow = (typeof EXCEPTIONS)[number]

const SEVERITY_TONE: Record<ExceptionRow['severity'], Tone> = { critical: 'danger', high: 'danger', medium: 'warning' }

export function ExceptionsPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const modal = useOverlayParam('modal')
  const state = useScreenState()
  const empty = state === 'empty'
  const [tab, setTab] = useState<Tab>('open')

  const counts: Record<Tab, number> = empty
    ? { open: 0, critical: 0, high: 0, medium: 0, low: 0, resolved: 31 }
    : { open: 24, critical: 4, high: 7, medium: 9, low: 4, resolved: 31 }

  type Kpi = { k: string; v: string; delta?: string; deltaTone?: DeltaTone; sub: string }
  const kpis: Kpi[] = empty
    ? [
        { k: 'open', v: '0', sub: t('operations.exceptions.kpi.open.emptySub') },
        { k: 'auto', v: '31', delta: '+12', deltaTone: 'lime', sub: t('operations.exceptions.kpi.auto.sub') },
        { k: 'avg', v: '18m', delta: '−6 min', deltaTone: 'lime', sub: t('operations.exceptions.kpi.avg.sub') },
        { k: 'customers', v: '42', delta: '38 by AI', deltaTone: 'neutral', sub: t('operations.exceptions.kpi.customers.sub') },
        { k: 'approval', v: '0', sub: t('operations.exceptions.kpi.approval.emptySub') },
        { k: 'cost', v: '$4.2k', delta: '−$1.1k', deltaTone: 'lime', sub: t('operations.exceptions.kpi.cost.sub') },
      ]
    : [
        { k: 'open', v: '24', delta: '4 critical', deltaTone: 'down', sub: t('operations.exceptions.kpi.open.sub') },
        { k: 'auto', v: '31', delta: '+12', deltaTone: 'lime', sub: t('operations.exceptions.kpi.auto.sub') },
        { k: 'avg', v: '18m', delta: '−6 min', deltaTone: 'lime', sub: t('operations.exceptions.kpi.avg.sub') },
        { k: 'customers', v: '42', delta: '38 by AI', deltaTone: 'neutral', sub: t('operations.exceptions.kpi.customers.sub') },
        { k: 'approval', v: '3', delta: 'AI drafted', deltaTone: 'ai', sub: t('operations.exceptions.kpi.approval.sub') },
        { k: 'cost', v: '$4.2k', delta: '−$1.1k', deltaTone: 'lime', sub: t('operations.exceptions.kpi.cost.sub') },
      ]

  return (
    <>
      <PageHeader
        breadcrumb={t('operations.exceptions.crumb')}
        title={t('operations.exceptions.title')}
        search={{ placeholder: t('header.search') }}
        actions={
          <>
            <MonitoringPill approvals={empty ? 0 : 3} />
            <Button variant="secondary" icon="settings" onClick={() => modal.open('rules')}>{t('operations.exceptions.rules')}</Button>
            <Button variant="primary" icon="plus" onClick={() => modal.open('log-exception')}>{t('operations.exceptions.log')}</Button>
          </>
        }
      />

      <KpiStrip
        label={t('operations.exceptions.title')}
        items={kpis.map((k) => ({
          label: t(`operations.exceptions.kpi.${k.k}.label`),
          value: k.v,
          delta: k.delta,
          deltaTone: k.deltaTone,
          sub: k.sub,
        }))}
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line">
        <UnderlineTabs
          label={t('operations.exceptions.title')}
          value={tab}
          onChange={setTab}
          items={(['open', 'critical', 'high', 'medium', 'low', 'resolved'] as const).map((k) => ({
            value: k,
            label: t(`operations.exceptions.tabs.${k}`),
            count: counts[k],
          }))}
        />
        <div className="mb-3 flex items-center gap-2">
          <AgentTag>{t('operations.exceptions.sorted')}</AgentTag>
          <IconButton icon="filter" label={t('operations.common.filter')} className="size-9" />
          <IconButton icon="sliders" label={t('operations.shipments.columns')} className="size-9" />
        </div>
      </div>

      {empty ? (
        <div className="rounded-card border border-line bg-surface">
          <EmptyState
            icon="checkCircle"
            title={t('operations.exceptions.empty.title')}
            description={t('operations.exceptions.empty.body')}
            action={<Button variant="secondary" onClick={() => navigate('/exceptions')}>{t('operations.exceptions.empty.resolved')}</Button>}
          />
        </div>
      ) : (
        <div className="rounded-card border border-line bg-surface">
          <DataTable<ExceptionRow>
            caption={t('operations.exceptions.title')}
            rows={[...EXCEPTIONS]}
            rowKey={(e) => e.id}
            columns={[
              {
                key: 'severity',
                header: t('operations.exceptions.cols.severity'),
                cell: (e) => <Badge tone={SEVERITY_TONE[e.severity]} dot className="font-semibold uppercase">{t(`operations.severity.${e.severity}`)}</Badge>,
              },
              { key: 'time', header: t('operations.exceptions.cols.time'), cell: (e) => <span className="whitespace-nowrap text-body-sm tabular text-secondary">{e.time}</span> },
              { key: 'shipment', header: t('operations.exceptions.cols.shipment'), cell: (e) => <span className="whitespace-nowrap text-body-sm font-medium tabular text-primary">{e.shipment}</span> },
              {
                key: 'exception',
                header: t('operations.exceptions.cols.exception'),
                cell: (e) => (
                  <>
                    <Link to={`/exceptions/${e.id}`} className="focus-ring text-body-md font-medium text-primary hover:underline">{e.title}</Link>
                    <div className="text-caption text-secondary">{e.customer}</div>
                  </>
                ),
              },
              {
                key: 'impact',
                header: t('operations.exceptions.cols.impact'),
                cell: (e) => (
                  <>
                    <div className={cn('text-body-md font-medium tabular', e.severity === 'medium' ? 'text-ff-warning-700' : 'text-ff-danger-700')}>{e.impact}</div>
                    <div className="text-caption text-secondary">{e.impactSub}</div>
                  </>
                ),
              },
              {
                key: 'ai',
                header: t('operations.exceptions.cols.ai'),
                cell: (e) => (
                  <>
                    <Badge tone="ai" icon="ai">{t(`operations.agents.${e.agent}`)}</Badge>
                    <div className="mt-1 max-w-64 truncate text-caption text-secondary">{e.recommendation}</div>
                  </>
                ),
              },
              {
                key: 'owner',
                header: t('operations.exceptions.cols.owner'),
                cell: (e) => (
                  <span className="flex items-center gap-2 whitespace-nowrap text-body-sm text-primary">
                    <Avatar name={e.owner.replace('.', '')} size={28} tone="neutral" />
                    {e.owner}
                  </span>
                ),
              },
              { key: 'status', header: t('operations.exceptions.cols.status'), cell: (e) => <StatusBadge status={e.status}>{t(`operations.exceptions.status.${e.status}`)}</StatusBadge> },
            ]}
          />
        </div>
      )}

      {empty && (
        <div role="status" className="fixed bottom-6 start-1/2 z-30 flex w-[calc(100%-2rem)] max-w-105 -translate-x-1/2 items-start gap-3 rounded-card bg-inverse p-4 text-white shadow-drop-lg rtl:translate-x-1/2">
          <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ff-success-500"><Icon name="check" size={12} /></span>
          <div className="min-w-0 flex-1">
            <div className="text-body-sm font-semibold">{t('operations.exceptions.toast.title')}</div>
            <div className="text-caption text-white/70">{t('operations.exceptions.toast.body')}</div>
          </div>
          <Button variant="ghost" size="sm" className="text-ff-lime-400 hover:bg-inverse-2 hover:text-ff-lime-400">{t('operations.common.undo')}</Button>
        </div>
      )}

      <ExceptionRulesFlow open={modal.isOpen('rules')} onOpenChange={(o) => !o && modal.close()} />
      <LogExceptionFlow open={modal.isOpen('log-exception')} onOpenChange={(o) => !o && modal.close()} />
    </>
  )
}
