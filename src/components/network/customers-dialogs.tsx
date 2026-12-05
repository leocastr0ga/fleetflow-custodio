import { useTranslation } from 'react-i18next'
import { useState } from 'react'
import { Button } from '../ui/Button'
import { AgentCard, AgentLabel, AgentTag } from '../ui/AgentCard'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { DataTable, type Column } from '../ui/DataTable'
import { Modal } from '../ui/Modal'
import { Select } from '../ui/Select'
import { Icon } from '../icons/Icon'
import { cn } from '../../lib/cn'

type Mapping = { from: string; to: string; match: number }

const MAPPING: Mapping[] = [
  { from: 'Company name', to: 'Legal name', match: 99 },
  { from: 'Website', to: 'Website', match: 99 },
  { from: 'Billing contact', to: 'Accounts payable contact', match: 91 },
  { from: 'Terms', to: 'Payment terms', match: 88 },
  { from: 'Ship from', to: 'Locations', match: 84 },
]

export function ImportCustomersFlow({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t } = useTranslation()
  const columns: Column<Mapping>[] = [
    { key: 'from', header: t('network.customers.import.yourColumn'), cell: (m) => m.from },
    { key: 'to', header: t('network.customers.import.mapsTo'), cell: (m) => <MapsTo m={m} /> },
    { key: 'match', header: t('network.customers.import.match'), align: 'end', cell: (m) => <span className={cn('tabular', m.match >= 80 ? 'text-ff-success-700' : 'text-ff-warning-700')}>{m.match}%</span> },
  ]
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      label={t('network.customers.import.title')}
      size="lg"
      eyebrow={<AgentTag className="normal-case">{t('network.customers.agent.name')}</AgentTag>}
      title={t('network.customers.import.title')}
      description={t('network.customers.import.description')}
      footer={
        <>
          <span className="me-auto flex min-w-0 items-center gap-2 text-caption text-secondary">
            <Icon name="shield" size={14} />
            {t('network.customers.import.undo')}
          </span>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('common.cancel')}</Button>
          <Button variant="primary" onClick={() => onOpenChange(false)}>{t('network.customers.import.submit', { count: 231 })}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <Card className="flex items-center gap-4 p-4">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-surface text-ff-success-700">
            <Icon name="file" size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-body-md font-medium text-primary">crm_accounts_oct.csv</div>
            <div className="text-caption text-secondary">{t('network.customers.import.fileMeta')}</div>
          </div>
          <Button variant="secondary" size="sm">{t('network.customers.import.replace')}</Button>
        </Card>

        <div className="flex flex-wrap gap-2">
          <Badge tone="lime">{t('network.customers.import.new', { count: 231 })}</Badge>
          <Badge>{t('network.customers.import.existing', { count: 14 })}</Badge>
          <Badge tone="warning">{t('network.customers.import.fix', { count: 3 })}</Badge>
        </div>

        <Card tone="surface" padded={false} className="overflow-hidden">
          <DataTable caption={t('network.customers.import.mapping')} columns={columns} rows={MAPPING} rowKey={(m) => m.from} />
        </Card>
      </div>
    </Modal>
  )
}

/** Agent-suggested target column; the agent's pick is marked with a check on the ai tint. */
function MapsTo({ m }: { m: Mapping }) {
  const [to, setTo] = useState(m.to)
  return (
    <div className="flex max-w-xs items-center gap-2">
      <Icon name="check" size={14} className="shrink-0 text-ff-brand-500" />
      <Select value={to} onValueChange={setTo} label={`${m.from} → ${m.to}`} options={[{ value: m.to, label: m.to }]} className="h-9 w-full min-w-0 border-ff-brand-200! bg-ff-ai-50! text-body-sm" />
    </div>
  )
}

export function CustomerBriefFlow({ open, onOpenChange, customer }: { open: boolean; onOpenChange: (open: boolean) => void; customer: string }) {
  const { t } = useTranslation()
  const metrics = [
    { key: 'revenue', value: '$412.8k', sub: t('network.customers.brief.revenueSub'), tone: 'ok' as const },
    { key: 'onTime', value: '93.6%', sub: t('network.customers.brief.onTimeSub'), tone: 'warn' as const },
    { key: 'exceptions', value: '3', sub: t('network.customers.brief.exceptionsSub'), tone: 'neutral' as const },
    { key: 'health', value: '86', sub: t('network.customers.brief.healthSub'), tone: 'ok' as const },
  ]
  const going = ['volume', 'cost', 'damage'] as const
  const watch = ['onTime', 'receiving', 'invoice'] as const
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      label={t('network.customers.brief.title', { customer })}
      size="xl"
      eyebrow={<AgentTag className="normal-case">{t('network.customers.agent.name')}</AgentTag>}
      title={t('network.customers.brief.title', { customer })}
      description={t('network.customers.brief.description')}
      footer={
        <>
          <span className="me-auto flex min-w-0 items-center gap-2 text-caption text-secondary">
            <Icon name="shield" size={14} />
            {t('network.customers.brief.sourceNote')}
          </span>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('common.close')}</Button>
          <Button variant="primary" onClick={() => onOpenChange(false)}>{t('network.customers.brief.export')}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {metrics.map((m) => (
            <Card key={m.key} className="p-4">
              <div className="text-overline uppercase text-tertiary">{t(`network.customers.brief.metrics.${m.key}`)}</div>
              <div className="mt-2 text-metric-md tabular text-primary">{m.value}</div>
              <div className={cn('mt-1 text-caption', m.tone === 'ok' ? 'text-ff-success-700' : m.tone === 'warn' ? 'text-ff-warning-700' : 'text-secondary')}>{m.sub}</div>
            </Card>
          ))}
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <Card tone="surface" className="p-4">
            <h3 className="mb-3 text-h2 text-primary">{t('network.customers.brief.goingWell')}</h3>
            <ul className="flex flex-col gap-3 text-body-sm text-primary">
              {going.map((k) => (
                <li key={k} className="flex items-start gap-2">
                  <Icon name="checkCircle" size={16} className="mt-0.5 shrink-0 text-ff-success-500" />
                  {t(`network.customers.brief.going.${k}`)}
                </li>
              ))}
            </ul>
          </Card>
          <Card tone="surface" className="p-4">
            <h3 className="mb-3 text-h2 text-primary">{t('network.customers.brief.watch')}</h3>
            <ul className="flex flex-col gap-3 text-body-sm text-primary">
              {watch.map((k) => (
                <li key={k} className="flex items-start gap-2">
                  <Icon name="alert" size={16} className="mt-0.5 shrink-0 text-ff-warning-500" />
                  {t(`network.customers.brief.watchItems.${k}`)}
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <AgentCard>
          <div className="flex items-center justify-between gap-3">
            <AgentLabel>{t('network.customers.brief.recommendation')}</AgentLabel>
            <span className="text-caption text-secondary">{t('network.customers.brief.confidence', { value: 92 })}</span>
          </div>
          <p className="mt-3 text-body-md text-primary">{t('network.customers.brief.recommendationBody')}</p>
          <div className="mt-3 flex flex-wrap items-center gap-2 text-caption text-secondary">
            <Icon name="file" size={14} />
            {t('network.customers.brief.sources')}
            <Button variant="ghost" size="sm">{t('network.customers.brief.viewSources')}</Button>
          </div>
        </AgentCard>
      </div>
    </Modal>
  )
}
