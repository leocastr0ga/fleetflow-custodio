import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../components/shell/PageHeader'
import { Button } from '../../components/ui/Button'
import { Select } from '../../components/ui/Select'
import { Table, type Column } from '../../components/ui/Table'
import { Badge, type Tone } from '../../components/ui/Badge'
import { Avatar } from '../../components/ui/Avatar'
import { Icon } from '../../components/icons/Icon'
import { AgentTag } from '../../components/intelligence/AgentTag'
import { ACTIVITY_ROWS } from '../../data/intelligence'
import { cn } from '../../lib/cn'

type Row = (typeof ACTIVITY_ROWS)[number]

export function ActivityLogPage() {
  const { t } = useTranslation()
  const [page, setPage] = useState(1)
  const [rows, setRows] = useState('25')
  const any = { value: 'any', label: t('intelligence.activity.any') }

  const columns: Column<Row>[] = [
    { key: 'time', header: t('intelligence.activity.time'), width: '110px', cell: (r) => <span className="tabular text-secondary">{r.time}</span> },
    { key: 'agent', header: t('intelligence.activity.agent'), cell: (r) => <AgentTag name={r.agentName} className="h-6" /> },
    {
      key: 'action',
      header: t('intelligence.activity.action'),
      cell: (r) => (
        <div>
          <div className="text-body-md text-primary">{r.action}</div>
          <div className="tabular text-caption text-tertiary">{r.id}</div>
        </div>
      ),
    },
    { key: 'reason', header: t('intelligence.activity.reason'), cell: (r) => <span className="line-clamp-1 max-w-64 text-secondary">{r.reason}</span> },
    {
      key: 'decision',
      header: t('intelligence.activity.decision'),
      cell: (r) =>
        r.decision.kind === 'person' ? (
          <span className="inline-flex items-center gap-2"><Avatar name={r.decision.who} size={24} />{r.decision.text}</span>
        ) : (
          <span className="text-secondary">{r.decision.text}</span>
        ),
    },
    {
      key: 'result',
      header: t('intelligence.activity.result'),
      cell: (r) => (
        <Badge tone={r.result.tone as Tone} icon={r.result.tone === 'warning' ? 'clock' : r.result.tone === 'neutral' ? 'info' : 'checkCircle'}>
          {r.result.text}
        </Badge>
      ),
    },
  ]

  return (
    <>
      <PageHeader
        breadcrumb={t('intelligence.activity.crumb')}
        back={{ to: '/agents', label: t('intelligence.activity.back') }}
        title={t('intelligence.activity.title')}
        actions={
          <>
            <label className="relative hidden lg:block">
              <span className="sr-only">{t('intelligence.activity.search')}</span>
              <Icon name="search" size={16} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-tertiary" />
              <input type="search" placeholder={t('intelligence.activity.searchPlaceholder')} className="focus-ring h-10 w-72 rounded-full border border-line bg-surface ps-10 pe-4 text-body-md text-primary placeholder:text-tertiary" />
            </label>
            <Button variant="secondary" icon="download">{t('intelligence.activity.exportCsv')}</Button>
          </>
        }
      />

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <FilterSelect label={t('intelligence.activity.date')} value="today" options={[{ value: 'today', label: t('intelligence.activity.today') }]} />
          <FilterSelect label={t('intelligence.activity.agent')} value="all" options={[{ value: 'all', label: t('intelligence.activity.allAgents') }, any]} />
          <FilterSelect label={t('intelligence.activity.decision')} value="any" options={[any]} />
          <FilterSelect label={t('intelligence.activity.outcome')} value="any" options={[any]} />
          <FilterSelect label={t('intelligence.activity.shipment')} value="any" options={[any]} />
        </div>
        <dl className="flex flex-wrap gap-x-4 gap-y-1 text-body-sm">
          <div className="flex gap-1.5"><dt className="sr-only">{t('intelligence.activity.actionsLabel')}</dt><dd className="tabular font-medium text-primary">1,912</dd><dd className="text-secondary">{t('intelligence.activity.actionsLabel')}</dd></div>
          <div className="flex gap-1.5"><dd className="tabular font-medium text-ff-success-700">1,798</dd><dd className="text-secondary">{t('intelligence.activity.automatic')}</dd></div>
          <div className="flex gap-1.5"><dd className="tabular font-medium text-ff-brand-600">102</dd><dd className="text-secondary">{t('intelligence.activity.approved')}</dd></div>
          <div className="flex gap-1.5"><dd className="tabular font-medium text-ff-warning-700">12</dd><dd className="text-secondary">{t('intelligence.activity.overridden')}</dd></div>
        </dl>
      </div>

      <div className="overflow-hidden rounded-card border border-line bg-surface">
        <Table columns={columns} rows={ACTIVITY_ROWS} rowKey={(r) => `${r.time}-${r.action}-${r.id}`} caption={t('intelligence.activity.table')} />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-subtle px-4 py-3 text-body-sm">
          <span className="text-secondary">{t('intelligence.activity.showing', { from: 1, to: 25, total: '1,912' })}</span>
          <nav aria-label={t('common.pagination')} className="flex items-center gap-1">
            <button type="button" aria-label={t('common.previous')} disabled className="focus-ring inline-flex size-8 items-center justify-center rounded-full text-tertiary disabled:opacity-50"><Icon name="chevronLeft" size={14} /></button>
            {[1, 2, 3].map((n) => (
              <button key={n} type="button" aria-current={page === n ? 'page' : undefined} onClick={() => setPage(n)} className={cn('focus-ring tabular inline-flex size-8 items-center justify-center rounded-full', page === n ? 'bg-inverse text-inverse-text' : 'text-secondary hover:bg-muted')}>{n}</button>
            ))}
            <span className="px-1 text-tertiary">…</span>
            <button type="button" onClick={() => setPage(77)} className={cn('focus-ring tabular inline-flex size-8 items-center justify-center rounded-full', page === 77 ? 'bg-inverse text-inverse-text' : 'text-secondary hover:bg-muted')}>77</button>
            <button type="button" aria-label={t('common.next')} className="focus-ring inline-flex size-8 items-center justify-center rounded-full text-secondary hover:bg-muted"><Icon name="chevronRight" size={14} /></button>
          </nav>
          <div className="flex items-center gap-2 text-secondary">
            <span>{t('intelligence.activity.rows')}</span>
            <Select value={rows} onValueChange={setRows} label={t('intelligence.activity.rows')} options={[{ value: '25', label: '25' }, { value: '50', label: '50' }]} className="h-8 min-w-20" />
          </div>
        </div>
      </div>
    </>
  )
}

function FilterSelect({ label, value, options }: { label: string; value: string; options: { value: string; label: string }[] }) {
  return (
    <div className="flex items-center gap-2 text-body-sm">
      <span className="text-secondary">{label}</span>
      <Select value={value} onValueChange={() => undefined} label={label} options={options} className="h-8 min-w-24" />
    </div>
  )
}
