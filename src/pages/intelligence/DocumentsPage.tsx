import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../components/ui/PageHeader'
import { Button, IconButton } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DataTable, type Column } from '../../components/ui/DataTable'
import { StatusBadge } from '../../components/ui/Badge'
import { Avatar } from '../../components/ui/Avatar'
import { Icon } from '../../components/icons/Icon'
import { AgentCard, AiOrb } from '../../components/ui/AgentCard'
import { RequestDocumentsFlow, UploadDocumentsFlow } from '../../components/intelligence/Modals'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { useScreenState } from '../../hooks/useScreenState'
import { DOCUMENTS, DOCUMENT_FOLDERS } from '../../data/intelligence'
import { cn } from '../../lib/cn'

type Doc = (typeof DOCUMENTS)[number]

const NOTE_TONE = { neutral: 'text-secondary', danger: 'text-ff-danger-700', warning: 'text-ff-warning-700' } as const

export function DocumentsPage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')
  const state = useScreenState()

  const actions = (
    <>
      <Button variant="secondary" icon="send" onClick={() => modal.open('request')}>{t('intelligence.documents.requestFromDriver')}</Button>
      <Button variant="primary" icon="plus" onClick={() => modal.open('upload')}>{t('intelligence.documents.upload')}</Button>
    </>
  )

  const columns: Column<Doc>[] = [
    {
      key: 'file',
      header: t('intelligence.documents.file'),
      cell: (d) => (
        <div className="flex min-w-0 items-center gap-3">
          <span className={cn('inline-flex size-9 shrink-0 items-center justify-center rounded-sm', d.status === 'missing' ? 'bg-muted text-tertiary' : d.kind === 'pdf' ? 'bg-ff-danger-50 text-ff-danger-500' : 'bg-ff-ai-50 text-ff-brand-500')}>
            <Icon name="file" size={16} />
          </span>
          <div className="min-w-0">
            <div className={cn('truncate text-body-md', d.status === 'missing' ? 'text-tertiary' : 'text-primary')}>{d.file}</div>
            <div className={cn('truncate text-caption', d.status === 'missing' ? 'text-ff-danger-500' : 'text-secondary')}>{d.meta}</div>
          </div>
        </div>
      ),
    },
    { key: 'type', header: t('intelligence.documents.type'), cell: (d) => d.type },
    { key: 'shipment', header: t('intelligence.documents.shipment'), cell: (d) => <span className="tabular font-medium text-ff-brand-500">{d.shipment}</span> },
    {
      key: 'by',
      header: t('intelligence.documents.uploadedBy'),
      cell: (d) => (d.by ? <span className="inline-flex items-center gap-2"><Avatar name={d.by} size={24} />{d.by}</span> : <span className="text-tertiary">{t('intelligence.documents.notUploaded')}</span>),
    },
    {
      key: 'date',
      header: t('intelligence.documents.date'),
      cell: (d) => (
        <div>
          <div className="text-primary">{d.date}</div>
          <div className="tabular text-caption text-secondary">{d.requested ?? d.time}</div>
        </div>
      ),
    },
    {
      key: 'status',
      header: t('intelligence.documents.status'),
      cell: (d) =>
        d.status === 'verified' ? <StatusBadge status="docVerified">{t('intelligence.documents.verified')}</StatusBadge>
        : d.status === 'missing' ? <StatusBadge status="docMissing">{t('intelligence.documents.missing')}</StatusBadge>
        : <StatusBadge status="docReview">{t('intelligence.documents.needsReview')}</StatusBadge>,
    },
    {
      key: 'actions',
      header: <span className="sr-only">{t('intelligence.documents.actions')}</span>,
      align: 'end',
      cell: (d) => (
        <span className="inline-flex items-center gap-1">
          <IconButton icon="download" label={t('common.view')} disabled={d.status === 'missing'} className="size-8 border-0 bg-transparent" />
          <IconButton icon="moreVertical" label={t('intelligence.documents.moreActions')} className="size-8 border-0 bg-transparent" />
        </span>
      ),
    },
  ]

  return (
    <>
      <PageHeader breadcrumb={t('intelligence.documents.crumb')} title={t('nav.documents')} search={{ placeholder: t('intelligence.documents.searchPlaceholder') }} actions={actions} />

      {state === 'empty' ? (
        <Card tone="surface" padded={false} className="flex min-h-140 flex-col items-center justify-center gap-4 px-6 py-16 text-center">
          <span className="inline-flex size-16 items-center justify-center rounded-card bg-ff-ai-50 text-ff-brand-500"><Icon name="file" size={28} /></span>
          <h2 className="mt-2 text-h1 text-primary">{t('intelligence.documents.emptyTitle')}</h2>
          <p className="max-w-md text-body-md text-secondary">{t('intelligence.documents.emptyBody')}</p>
          <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
            <Button variant="secondary" icon="copy">{t('intelligence.documents.copyEmail')}</Button>
            <Button variant="primary" icon="upload" onClick={() => modal.open('upload')}>{t('intelligence.documents.uploadDocs')}</Button>
          </div>
        </Card>
      ) : (
        <>
          <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-5">
            {DOCUMENT_FOLDERS.map((f) => (
              <Card key={f.key} tone="subtle" className="flex flex-col gap-3">
                <div className="flex items-start justify-between">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-surface shadow-drop-sm"><Icon name={f.icon} size={18} /></span>
                  <Icon name="arrowUpRight" size={14} className="text-tertiary" />
                </div>
                <div>
                  <div className="text-body-md text-secondary">{t(`intelligence.documents.folder.${f.key}`)}</div>
                  <div className="text-metric-lg tabular text-primary">{f.count}</div>
                  <div className={cn('text-caption', NOTE_TONE[f.tone])}>{t(`intelligence.documents.folderNote.${f.key}`)}</div>
                </div>
              </Card>
            ))}
          </div>

          <AgentCard className="mt-4 flex flex-wrap items-center gap-3 p-4">
            <AiOrb size={20} />
            <p className="min-w-0 flex-1 text-body-md text-primary">{t('intelligence.documents.agentNote')}</p>
            <Button variant="dark" size="sm">{t('intelligence.documents.review', { count: 4 })}</Button>
          </AgentCard>

          <Card tone="surface" padded={false} className="mt-4 overflow-hidden">
            <DataTable columns={columns} rows={DOCUMENTS} rowKey={(d) => `${d.file}-${d.shipment}`} caption={t('nav.documents')} />
          </Card>
        </>
      )}

      <UploadDocumentsFlow open={modal.isOpen('upload')} onClose={modal.close} />
      <RequestDocumentsFlow open={modal.isOpen('request')} onClose={modal.close} />
    </>
  )
}
