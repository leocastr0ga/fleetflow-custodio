import { useTranslation } from 'react-i18next'
import { Button } from '../ui/Button'
import { Icon } from '../icons/Icon'
import { AgentCard, AgentLabel, AgentMark, Chip, NetDialog } from './primitives'
import { cn } from '../../lib/cn'

const MAPPING = [
  { from: 'Company name', to: 'Legal name', match: 99 },
  { from: 'Website', to: 'Website', match: 99 },
  { from: 'Billing contact', to: 'Accounts payable contact', match: 91 },
  { from: 'Terms', to: 'Payment terms', match: 88 },
  { from: 'Ship from', to: 'Locations', match: 84 },
]

export function ImportCustomersDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t } = useTranslation()
  return (
    <NetDialog
      open={open}
      onOpenChange={onOpenChange}
      label={t('network.customers.import.title')}
      size="lg"
      eyebrow={
        <span className="inline-flex items-center gap-2 rounded-full bg-ff-ai-50 px-2.5 py-1 text-caption font-medium text-ff-brand-600">
          <AgentMark size={16} />
          {t('network.customers.agent.name')}
        </span>
      }
      title={t('network.customers.import.title')}
      description={t('network.customers.import.description')}
      footerNote={
        <>
          <Icon name="shield" size={14} />
          {t('network.customers.import.undo')}
        </>
      }
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('common.cancel')}</Button>
          <Button variant="primary" onClick={() => onOpenChange(false)}>{t('network.customers.import.submit', { count: 231 })}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="flex items-center gap-4 rounded-card bg-subtle p-4">
          <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-md bg-surface text-ff-success-700">
            <Icon name="file" size={18} />
          </span>
          <div className="min-w-0 flex-1">
            <div className="truncate text-body-md font-medium text-primary">crm_accounts_oct.csv</div>
            <div className="text-caption text-secondary">{t('network.customers.import.fileMeta')}</div>
          </div>
          <Button variant="secondary" size="sm">{t('network.customers.import.replace')}</Button>
        </div>

        <div className="flex flex-wrap gap-2">
          <Chip tone="lime">{t('network.customers.import.new', { count: 231 })}</Chip>
          <Chip>{t('network.customers.import.existing', { count: 14 })}</Chip>
          <Chip tone="warn">{t('network.customers.import.fix', { count: 3 })}</Chip>
        </div>

        <div className="overflow-hidden rounded-card border border-line">
          <table className="w-full border-collapse text-body-sm">
            <caption className="sr-only">{t('network.customers.import.mapping')}</caption>
            <thead className="bg-subtle">
              <tr>
                <th scope="col" className="px-4 py-2.5 text-start text-overline font-medium uppercase text-tertiary">{t('network.customers.import.yourColumn')}</th>
                <th scope="col" className="px-4 py-2.5 text-start text-overline font-medium uppercase text-tertiary">{t('network.customers.import.mapsTo')}</th>
                <th scope="col" className="px-4 py-2.5 text-end text-overline font-medium uppercase text-tertiary">{t('network.customers.import.match')}</th>
              </tr>
            </thead>
            <tbody>
              {MAPPING.map((m) => (
                <tr key={m.from} className="border-t border-line">
                  <td className="px-4 py-3 text-primary">{m.from}</td>
                  <td className="px-4 py-2.5">
                    <div className="flex h-9 max-w-xs items-center gap-2 rounded-md border border-ff-brand-200 bg-ff-ai-50 px-3">
                      <Icon name="check" size={14} className="text-ff-brand-500" />
                      <select aria-label={`${m.from} → ${m.to}`} defaultValue={m.to} className="focus-ring min-w-0 flex-1 appearance-none bg-transparent text-body-sm text-primary outline-none">
                        <option>{m.to}</option>
                      </select>
                      <Icon name="chevronDown" size={14} className="text-tertiary" />
                    </div>
                  </td>
                  <td className={cn('px-4 py-3 text-end tabular', m.match >= 80 ? 'text-ff-success-700' : 'text-ff-warning-700')}>{m.match}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </NetDialog>
  )
}

export function CustomerBriefDialog({ open, onOpenChange, customer }: { open: boolean; onOpenChange: (open: boolean) => void; customer: string }) {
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
    <NetDialog
      open={open}
      onOpenChange={onOpenChange}
      label={t('network.customers.brief.title', { customer })}
      size="xl"
      eyebrow={
        <span className="inline-flex items-center gap-2 rounded-full bg-ff-ai-50 px-2.5 py-1 text-caption font-medium text-ff-brand-600">
          <AgentMark size={16} />
          {t('network.customers.agent.name')}
        </span>
      }
      title={t('network.customers.brief.title', { customer })}
      description={t('network.customers.brief.description')}
      footerNote={
        <>
          <Icon name="shield" size={14} />
          {t('network.customers.brief.sourceNote')}
        </>
      }
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('common.close')}</Button>
          <Button variant="primary" onClick={() => onOpenChange(false)}>{t('network.customers.brief.export')}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
          {metrics.map((m) => (
            <div key={m.key} className="rounded-card bg-subtle p-4">
              <div className="text-overline uppercase text-tertiary">{t(`network.customers.brief.metrics.${m.key}`)}</div>
              <div className="mt-2 text-metric-md tabular text-primary">{m.value}</div>
              <div className={cn('mt-1 text-caption', m.tone === 'ok' ? 'text-ff-success-700' : m.tone === 'warn' ? 'text-ff-warning-700' : 'text-secondary')}>{m.sub}</div>
            </div>
          ))}
        </div>

        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-card border border-line p-4">
            <h3 className="mb-3 text-h2 text-primary">{t('network.customers.brief.goingWell')}</h3>
            <ul className="flex flex-col gap-3 text-body-sm text-primary">
              {going.map((k) => (
                <li key={k} className="flex items-start gap-2">
                  <Icon name="checkCircle" size={16} className="mt-0.5 shrink-0 text-ff-success-500" />
                  {t(`network.customers.brief.going.${k}`)}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-card border border-line p-4">
            <h3 className="mb-3 text-h2 text-primary">{t('network.customers.brief.watch')}</h3>
            <ul className="flex flex-col gap-3 text-body-sm text-primary">
              {watch.map((k) => (
                <li key={k} className="flex items-start gap-2">
                  <Icon name="alert" size={16} className="mt-0.5 shrink-0 text-ff-warning-500" />
                  {t(`network.customers.brief.watchItems.${k}`)}
                </li>
              ))}
            </ul>
          </div>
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
            <button type="button" className="focus-ring font-medium text-ff-brand-500 hover:underline">{t('network.customers.brief.viewSources')}</button>
          </div>
        </AgentCard>
      </div>
    </NetDialog>
  )
}
