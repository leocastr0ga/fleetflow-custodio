import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Button } from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Avatar'
import { Icon, type IconProps } from '../../components/icons/Icon'
import { AgentCard, AgentLabel, Chip, KpiStrip, NetHeader, Pager, type ChipTone } from '../../components/network/primitives'
import { ImportCustomersDialog } from '../../components/network/customers-dialogs'
import { CUSTOMERS, CUSTOMER_AGENT_CARDS, type CustomerRow } from '../../data/network'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { cn } from '../../lib/cn'

const ICON_NAME: Record<CustomerRow['icon'], IconProps['name']> = { box: 'package', star: 'star', bolt: 'ai', building: 'building', layers: 'layers' }
const TAG_TONE: Record<'risk' | 'growth' | 'service', ChipTone> = { risk: 'warn', growth: 'lime', service: 'ai' }
const STATUS_CHIP: Record<CustomerRow['status'], { tone: ChipTone; className?: string }> = {
  active: { tone: 'ok' },
  atRisk: { tone: 'warn' },
  growing: { tone: 'neutral', className: 'bg-ff-lime-50 text-ff-lime-700' },
}

export function CustomersPage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')
  const [page, setPage] = useState(1)

  const kpis = [
    { label: t('network.customers.kpi.accounts'), value: '48', delta: '+3', sub: t('network.customers.kpi.thisQuarter') },
    { label: t('network.customers.kpi.revenue'), value: '$2.31M', delta: '+9.2%', sub: t('network.customers.kpi.vsPrior') },
    { label: t('network.customers.kpi.onTime'), value: '95.2%', delta: '+0.8 pts', sub: t('network.customers.kpi.last30') },
    { label: t('network.customers.kpi.conversations'), value: '128', delta: t('network.customers.kpi.byAi', { count: 38 }), deltaTone: 'neutral' as const, sub: t('network.customers.kpi.avgReply') },
    { label: t('network.customers.kpi.atRisk'), value: '2', delta: t('network.customers.kpi.aiFlagged'), deltaTone: 'ai' as const, sub: 'Atlas, Summit' },
    { label: t('network.customers.kpi.nps'), value: '62', delta: '+4', sub: t('network.customers.kpi.responses', { count: 42 }) },
  ]

  return (
    <>
      <NetHeader
        crumb={t('network.customers.crumb')}
        title={t('network.customers.title')}
        search={t('network.header.searchPlaceholder')}
        actions={
          <>
            <Button variant="secondary" icon="upload" onClick={() => modal.open('import')}>{t('network.customers.importButton')}</Button>
            <Link to="/customers/new" className="focus-ring inline-flex h-10 items-center gap-2 whitespace-nowrap rounded-full bg-ff-brand-500 px-4 text-body-md font-medium text-white shadow-brand transition-colors hover:bg-ff-brand-600 active:bg-ff-brand-700">
              <Icon name="plus" size={16} />
              {t('network.customers.newCustomer')}
            </Link>
          </>
        }
      />

      <KpiStrip label={t('network.customers.kpiLabel')} items={kpis} />

      <div className="mb-7 grid gap-4 md:grid-cols-3">
        {CUSTOMER_AGENT_CARDS.map((c) => (
          <AgentCard key={c.key} className="flex flex-col gap-3 p-5">
            <div className="flex items-center gap-2">
              <AgentLabel>{t('network.customers.agent.label')}</AgentLabel>
              <Chip tone={TAG_TONE[c.key as 'risk' | 'growth' | 'service']} className="uppercase">{t(`network.customers.agent.tags.${c.key}`)}</Chip>
            </div>
            <div className="flex items-start gap-3">
              <span className={cn('inline-flex size-9 shrink-0 items-center justify-center rounded-md text-white', c.tint)}>
                <Icon name={c.icon} size={16} />
              </span>
              <div className="min-w-0">
                <div className="text-body-md font-medium text-primary">{c.customer}</div>
                <p className="mt-0.5 text-caption text-secondary">{t(`network.customers.agent.text.${c.key}`)}</p>
              </div>
            </div>
            <Link to={`/customers/${c.to}`} className="focus-ring mt-auto inline-flex items-center gap-1.5 self-start text-body-sm font-medium text-primary hover:underline">
              {t(`network.customers.agent.action.${c.action}`)}
              <Icon name="arrowRight" size={14} />
            </Link>
          </AgentCard>
        ))}
      </div>

      <div className="overflow-hidden rounded-card border border-line bg-surface">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] border-collapse text-start">
            <caption className="sr-only">{t('network.customers.tableCaption')}</caption>
            <thead className="bg-subtle">
              <tr>
                {(['company', 'contact', 'active', 'completed', 'onTime', 'revenue', 'last', 'status'] as const).map((c) => (
                  <th key={c} scope="col" className="px-4 py-3 text-start text-overline font-medium uppercase text-tertiary">{t(`network.customers.col.${c}`)}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CUSTOMERS.map((c) => (
                <tr key={c.id} className="border-t border-line hover:bg-subtle">
                  <td className="px-4 py-3">
                    <Link to={`/customers/${c.id}`} className="focus-ring flex items-center gap-3 rounded-md">
                      <span className={cn('inline-flex size-9 shrink-0 items-center justify-center rounded-md text-white', c.tint)}>
                        <Icon name={ICON_NAME[c.icon]} size={16} />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate font-medium text-primary">{c.company}</span>
                        <span className="block truncate text-caption text-tertiary">{c.segment}</span>
                      </span>
                    </Link>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={c.contact} size={32} />
                      <div className="min-w-0">
                        <div className="truncate text-body-md text-primary">{c.contact}</div>
                        <div className="truncate text-caption text-tertiary">{c.contactRole}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 tabular text-primary">{c.active}</td>
                  <td className="px-4 py-3 tabular text-primary">{c.completed}</td>
                  <td className={cn('px-4 py-3 tabular', c.onTime < 95 ? 'text-ff-warning-700' : 'text-primary')}>{c.onTime.toFixed(1)}%</td>
                  <td className="px-4 py-3 tabular text-primary">{c.revenue}</td>
                  <td className="px-4 py-3">
                    <div className="text-body-md text-primary">{c.lastWhen === 'Today' ? t('network.customers.today') : t('network.customers.yesterday')}</div>
                    <div className={cn('text-caption', c.lastAi ? 'text-ff-brand-500' : 'text-tertiary')}>{c.lastChannel}</div>
                  </td>
                  <td className="px-4 py-3">
                    <Chip tone={STATUS_CHIP[c.status].tone} className={STATUS_CHIP[c.status].className}>{t(`network.customers.status.${c.status}`)}</Chip>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex items-center justify-end border-t border-line px-4 py-3">
          <Pager pages={6} current={page} onChange={setPage} />
        </div>
      </div>

      <ImportCustomersDialog open={modal.isOpen('import')} onOpenChange={(o) => !o && modal.close()} />
    </>
  )
}
