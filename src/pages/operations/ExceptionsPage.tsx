import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router'
import { Button, IconButton } from '../../components/ui/Button'
import { EmptyState } from '../../components/ui/EmptyState'
import { OpsHeader, SearchPill, MonitoringPill } from '../../components/operations/OpsHeader'
import { AgentTag, Chip, Initials, KpiBand, type ChipTone } from '../../components/operations/primitives'
import { ExceptionRulesModal, LogExceptionModal } from '../../components/operations/OpsModals'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { useScreenState } from '../../hooks/useScreenState'
import { EXCEPTIONS } from '../../data/operations'
import { cn } from '../../lib/cn'
import { Icon } from '../../components/icons/Icon'

type Severity = 'critical' | 'high' | 'medium'
type Tab = 'open' | 'critical' | 'high' | 'medium' | 'low' | 'resolved'

const SEVERITY: Record<Severity, { chip: string; dot: string }> = {
  critical: { chip: 'bg-ff-danger-50 text-ff-danger-700', dot: 'bg-ff-danger-500' },
  high: { chip: 'bg-ff-danger-50 text-ff-danger-700', dot: 'bg-ff-danger-500' },
  medium: { chip: 'bg-ff-warning-50 text-ff-warning-700', dot: 'bg-ff-warning-500' },
}

const STATUS: Record<string, { tone: ChipTone }> = {
  needsApproval: { tone: 'warning' },
  inReview: { tone: 'neutral' },
  monitoring: { tone: 'neutral' },
  autoResolving: { tone: 'ai' },
}

export function ExceptionsPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const modal = useOverlayParam('modal')
  const state = useScreenState()
  const empty = state === 'empty'
  const [tab, setTab] = useState<Tab>('open')

  const counts: Record<Tab, number | string> = empty
    ? { open: 0, critical: 0, high: 0, medium: 0, low: 0, resolved: 31 }
    : { open: 24, critical: 4, high: 7, medium: 9, low: 4, resolved: 31 }

  type Kpi = { k: string; v: string; delta?: string; chip?: string; chipTone?: ChipTone; sub: string }
  const kpis: Kpi[] = empty
    ? [
        { k: 'open', v: '0', sub: t('operations.exceptions.kpi.open.emptySub') },
        { k: 'auto', v: '31', delta: '+12', sub: t('operations.exceptions.kpi.auto.sub') },
        { k: 'avg', v: '18m', delta: '−6 min', sub: t('operations.exceptions.kpi.avg.sub') },
        { k: 'customers', v: '42', chip: '38 by AI', sub: t('operations.exceptions.kpi.customers.sub') },
        { k: 'approval', v: '0', sub: t('operations.exceptions.kpi.approval.emptySub') },
        { k: 'cost', v: '$4.2k', delta: '−$1.1k', sub: t('operations.exceptions.kpi.cost.sub') },
      ]
    : [
        { k: 'open', v: '24', chip: '4 critical', chipTone: 'danger' as const, sub: t('operations.exceptions.kpi.open.sub') },
        { k: 'auto', v: '31', delta: '+12', sub: t('operations.exceptions.kpi.auto.sub') },
        { k: 'avg', v: '18m', delta: '−6 min', sub: t('operations.exceptions.kpi.avg.sub') },
        { k: 'customers', v: '42', chip: '38 by AI', sub: t('operations.exceptions.kpi.customers.sub') },
        { k: 'approval', v: '3', chip: 'AI drafted', chipTone: 'ai' as const, sub: t('operations.exceptions.kpi.approval.sub') },
        { k: 'cost', v: '$4.2k', delta: '−$1.1k', sub: t('operations.exceptions.kpi.cost.sub') },
      ]

  return (
    <>
      <OpsHeader
        breadcrumb={t('operations.exceptions.crumb')}
        title={t('operations.exceptions.title')}
        actions={
          <>
            <SearchPill />
            <MonitoringPill approvals={empty ? 0 : 3} />
            <Button variant="secondary" icon="settings" onClick={() => modal.open('rules')}>{t('operations.exceptions.rules')}</Button>
            <Button variant="primary" icon="plus" onClick={() => modal.open('log-exception')}>{t('operations.exceptions.log')}</Button>
          </>
        }
      />

      <KpiBand
        className="mb-8"
        items={kpis.map((k) => ({
          label: t(`operations.exceptions.kpi.${k.k}.label`),
          value: k.v,
          delta: k.chip ? <Chip tone={k.chipTone ?? 'neutral'}>{k.chip}</Chip> : k.delta ? <Chip tone={k.delta.startsWith('+') || k.delta.startsWith('−$') || k.delta.startsWith('−6') ? 'lime' : 'neutral'} className="tabular">{k.delta}</Chip> : undefined,
          sub: k.sub,
        }))}
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-line">
        <div role="tablist" aria-label={t('operations.exceptions.title')} className="-mb-px flex gap-6 overflow-x-auto">
          {(['open', 'critical', 'high', 'medium', 'low', 'resolved'] as const).map((k) => (
            <button
              key={k}
              role="tab"
              type="button"
              aria-selected={tab === k}
              onClick={() => setTab(k)}
              className={cn('focus-ring flex items-center gap-2 whitespace-nowrap border-b-2 pb-3 text-body-md', tab === k ? 'border-inverse font-medium text-primary' : 'border-transparent text-secondary hover:text-primary')}
            >
              {t(`operations.exceptions.tabs.${k}`)}
              <span className={cn('tabular rounded-full px-1.5 text-caption', tab === k ? 'bg-inverse text-white' : 'text-tertiary')}>{counts[k]}</span>
            </button>
          ))}
        </div>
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
        <div className="overflow-x-auto rounded-card border border-line bg-surface">
          <table className="w-full min-w-[1040px] border-collapse text-start">
            <caption className="sr-only">{t('operations.exceptions.title')}</caption>
            <thead>
              <tr className="border-b border-line text-overline uppercase text-tertiary">
                {(['severity', 'time', 'shipment', 'exception', 'impact', 'ai', 'owner', 'status'] as const).map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 text-start font-medium">{t(`operations.exceptions.cols.${c}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {EXCEPTIONS.map((e, i) => (
                <tr key={e.id} className={cn('border-b border-line last:border-b-0 hover:bg-subtle', i === 0 && 'bg-ff-ai-50 hover:bg-ff-ai-50')}>
                  <td className="px-4 py-4">
                    <span className={cn('inline-flex h-6 items-center gap-2 rounded-full px-2.5 text-caption font-semibold uppercase', SEVERITY[e.severity].chip)}>
                      <span className={cn('size-1.5 rounded-full', SEVERITY[e.severity].dot)} />
                      {t(`operations.severity.${e.severity}`)}
                    </span>
                  </td>
                  <td className="whitespace-nowrap px-4 py-4 text-body-sm tabular text-secondary">{e.time}</td>
                  <td className="whitespace-nowrap px-4 py-4 text-body-sm font-medium tabular text-primary">{e.shipment}</td>
                  <td className="px-4 py-4">
                    <Link to={`/exceptions/${e.id}`} className="focus-ring text-body-md font-medium text-primary hover:underline">{e.title}</Link>
                    <div className="text-caption text-secondary">{e.customer}</div>
                  </td>
                  <td className="px-4 py-4">
                    <div className={cn('text-body-md font-medium tabular', e.severity === 'medium' ? 'text-ff-warning-700' : 'text-ff-danger-700')}>{e.impact}</div>
                    <div className="text-caption text-secondary">{e.impactSub}</div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="inline-flex h-6 items-center gap-1.5 rounded-full bg-ff-ai-50 px-2.5 text-caption font-medium text-ff-brand-600">
                      <Icon name="ai" size={12} />
                      {t(`operations.agents.${e.agent}`)}
                    </span>
                    <div className="mt-1 max-w-[16rem] truncate text-caption text-secondary">{e.recommendation}</div>
                  </td>
                  <td className="px-4 py-4">
                    <span className="flex items-center gap-2 text-body-sm text-primary">
                      <Initials name={e.owner.replace('.', '')} size={28} />
                      {e.owner}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <Chip tone={STATUS[e.status].tone}>{t(`operations.exceptions.status.${e.status}`)}</Chip>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {empty && (
        <div role="status" className="fixed bottom-6 start-1/2 z-30 flex w-[min(420px,calc(100%-2rem))] -translate-x-1/2 items-start gap-3 rounded-card bg-inverse p-4 text-white shadow-drop-lg rtl:translate-x-1/2">
          <span className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-ff-success-500"><Icon name="check" size={12} /></span>
          <div className="min-w-0 flex-1">
            <div className="text-body-sm font-semibold">{t('operations.exceptions.toast.title')}</div>
            <div className="text-caption text-white/70">{t('operations.exceptions.toast.body')}</div>
          </div>
          <button type="button" className="focus-ring text-body-sm font-medium text-ff-lime-400">{t('operations.common.undo')}</button>
        </div>
      )}

      <ExceptionRulesModal open={modal.isOpen('rules')} onOpenChange={(o) => !o && modal.close()} />
      <LogExceptionModal open={modal.isOpen('log-exception')} onOpenChange={(o) => !o && modal.close()} />
    </>
  )
}
