import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Button } from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Avatar'
import { Icon, type IconProps } from '../../components/icons/Icon'
import { AgentCard, AgentLabel } from '../../components/ui/AgentCard'
import { Badge, StatusBadge, type Tone } from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { DataTable, type Column } from '../../components/ui/DataTable'
import { PageHeader } from '../../components/ui/PageHeader'
import { KpiStrip, Pager } from '../../components/ui/Stats'
import { ImportCustomersFlow } from '../../components/network/customers-dialogs'
import { CUSTOMERS, CUSTOMER_AGENT_CARDS, type CustomerRow } from '../../data/network'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { cn } from '../../lib/cn'

const ICON_NAME: Record<CustomerRow['icon'], IconProps['name']> = { box: 'package', star: 'star', bolt: 'ai', building: 'building', layers: 'layers' }
const TAG_TONE: Record<'risk' | 'growth' | 'service', Tone> = { risk: 'warning', growth: 'lime', service: 'ai' }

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

  const columns: Column<CustomerRow>[] = [
    {
      key: 'company',
      header: t('network.customers.col.company'),
      cell: (c) => (
        <Link to={`/customers/${c.id}`} className="focus-ring flex items-center gap-3 rounded-md">
          <span className={cn('inline-flex size-9 shrink-0 items-center justify-center rounded-md text-white', c.tint)}>
            <Icon name={ICON_NAME[c.icon]} size={16} />
          </span>
          <span className="min-w-0">
            <span className="block truncate font-medium text-primary">{c.company}</span>
            <span className="block truncate text-caption text-tertiary">{c.segment}</span>
          </span>
        </Link>
      ),
    },
    {
      key: 'contact',
      header: t('network.customers.col.contact'),
      cell: (c) => (
        <div className="flex items-center gap-3">
          <Avatar name={c.contact} size={32} />
          <div className="min-w-0">
            <div className="truncate text-body-md text-primary">{c.contact}</div>
            <div className="truncate text-caption text-tertiary">{c.contactRole}</div>
          </div>
        </div>
      ),
    },
    { key: 'active', header: t('network.customers.col.active'), cell: (c) => <span className="tabular">{c.active}</span> },
    { key: 'completed', header: t('network.customers.col.completed'), cell: (c) => <span className="tabular">{c.completed}</span> },
    { key: 'onTime', header: t('network.customers.col.onTime'), cell: (c) => <span className={cn('tabular', c.onTime < 95 ? 'text-ff-warning-700' : 'text-primary')}>{c.onTime.toFixed(1)}%</span> },
    { key: 'revenue', header: t('network.customers.col.revenue'), cell: (c) => <span className="tabular">{c.revenue}</span> },
    {
      key: 'last',
      header: t('network.customers.col.last'),
      cell: (c) => (
        <>
          <div className="text-body-md text-primary">{c.lastWhen === 'Today' ? t('network.customers.today') : t('network.customers.yesterday')}</div>
          <div className={cn('text-caption', c.lastAi ? 'text-ff-brand-500' : 'text-tertiary')}>{c.lastChannel}</div>
        </>
      ),
    },
    { key: 'status', header: t('network.customers.col.status'), cell: (c) => <StatusBadge status={c.status}>{t(`network.customers.status.${c.status}`)}</StatusBadge> },
  ]

  return (
    <>
      <PageHeader
        breadcrumb={t('network.customers.crumb')}
        title={t('network.customers.title')}
        search={{ placeholder: t('network.header.searchPlaceholder') }}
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
              <Badge tone={TAG_TONE[c.key as 'risk' | 'growth' | 'service']} className="uppercase">{t(`network.customers.agent.tags.${c.key}`)}</Badge>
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

      <Card tone="surface" padded={false} className="overflow-hidden">
        <DataTable caption={t('network.customers.tableCaption')} columns={columns} rows={CUSTOMERS} rowKey={(c) => c.id} />
        <div className="flex items-center justify-end border-t border-line px-4 py-3">
          <Pager pages={6} current={page} onChange={setPage} />
        </div>
      </Card>

      <ImportCustomersFlow open={modal.isOpen('import')} onOpenChange={(o) => !o && modal.close()} />
    </>
  )
}
