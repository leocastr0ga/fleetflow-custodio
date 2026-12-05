import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../components/ui/PageHeader'
import { Button, IconButton } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Select } from '../../components/ui/Select'
import { DataTable, type Column } from '../../components/ui/DataTable'
import { Badge, type Tone } from '../../components/ui/Badge'
import { Avatar } from '../../components/ui/Avatar'
import { AgentTag } from '../../components/ui/AgentCard'
import { ACTIVITY_ROWS } from '../../data/intelligence'

type Row = (typeof ACTIVITY_ROWS)[number]

export function ActivityLogPage() {
  const { t } = useTranslation()
  const [page, setPage] = useState(1)
  const [rows, setRows] = useState('25')
  const any = { value: 'any', label: t('intelligence.activity.any') }

  const columns: Column<Row>[] = [
    { key: 'time', header: t('intelligence.activity.time'), width: '110px', cell: (r) => <span className="tabular text-secondary">{r.time}</span> },
    { key: 'agent', header: t('intelligence.activity.agent'), cell: (r) => <AgentTag>{r.agentName}</AgentTag> },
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
        search={{ placeholder: t('intelligence.activity.searchPlaceholder') }}
        actions={<Button variant="secondary" icon="download">{t('intelligence.activity.exportCsv')}</Button>}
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

      <Card tone="surface" padded={false} className="overflow-hidden">
        <DataTable columns={columns} rows={ACTIVITY_ROWS} rowKey={(r) => `${r.time}-${r.action}-${r.id}`} caption={t('intelligence.activity.table')} />
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-subtle px-4 py-3 text-body-sm">
          <span className="text-secondary">{t('intelligence.activity.showing', { from: 1, to: 25, total: '1,912' })}</span>
          <nav aria-label={t('common.pagination')} className="flex items-center gap-1">
            <IconButton icon="chevronLeft" label={t('common.previous')} disabled className="size-8 border-0 bg-transparent" />
            {[1, 2, 3, 77].map((n) => (
              <span key={n} className="contents">
                {n === 77 && <span className="px-1 text-tertiary">…</span>}
                <Button size="sm" variant={page === n ? 'dark' : 'ghost'} aria-current={page === n ? 'page' : undefined} onClick={() => setPage(n)} className="tabular size-8 px-0">{n}</Button>
              </span>
            ))}
            <IconButton icon="chevronRight" label={t('common.next')} className="size-8 border-0 bg-transparent" />
          </nav>
          <div className="flex items-center gap-2 text-secondary">
            <span>{t('intelligence.activity.rows')}</span>
            <Select value={rows} onValueChange={setRows} label={t('intelligence.activity.rows')} options={[{ value: '25', label: '25' }, { value: '50', label: '50' }]} className="h-8 min-w-20" />
          </div>
        </div>
      </Card>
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
