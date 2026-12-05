import { useTranslation } from 'react-i18next'
import { PageHeader } from '../../components/shell/PageHeader'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Table, type Column } from '../../components/ui/Table'
import { Badge } from '../../components/ui/Badge'
import { Avatar } from '../../components/ui/Avatar'
import { Icon } from '../../components/icons/Icon'
import { AiOrb } from '../../components/intelligence/AgentTag'
import { RequestDocumentsDialog, UploadDocumentsDialog } from '../../components/intelligence/Modals'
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
      <label className="relative hidden xl:block">
        <span className="sr-only">{t('intelligence.documents.search')}</span>
        <Icon name="search" size={16} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-tertiary" />
        <input type="search" placeholder={t('intelligence.documents.searchPlaceholder')} className="focus-ring h-10 w-72 rounded-full bg-surface ps-10 pe-12 text-body-md text-primary placeholder:text-tertiary" />
      </label>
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
        d.status === 'verified' ? <Badge tone="success" icon="checkCircle">{t('intelligence.documents.verified')}</Badge>
        : d.status === 'missing' ? <Badge tone="danger" icon="close">{t('intelligence.documents.missing')}</Badge>
        : <Badge tone="warning" icon="warningCircle">{t('intelligence.documents.needsReview')}</Badge>,
    },
    {
      key: 'actions',
      header: <span className="sr-only">{t('intelligence.documents.actions')}</span>,
      align: 'end',
      cell: (d) => (
        <span className="inline-flex items-center gap-1">
          <button type="button" aria-label={t('common.view')} disabled={d.status === 'missing'} className="focus-ring inline-flex size-8 items-center justify-center rounded-full text-secondary hover:bg-muted disabled:opacity-40"><Icon name="download" size={16} /></button>
          <button type="button" aria-label={t('intelligence.documents.moreActions')} className="focus-ring inline-flex size-8 items-center justify-center rounded-full text-secondary hover:bg-muted"><Icon name="moreVertical" size={16} /></button>
        </span>
      ),
    },
  ]

  return (
    <>
      <PageHeader breadcrumb={t('intelligence.documents.crumb')} title={t('nav.documents')} actions={actions} />

      {state === 'empty' ? (
        <Card tone="surface" padded={false} className="flex min-h-[560px] flex-col items-center justify-center gap-4 px-6 py-16 text-center">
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

          <div className="mt-4 flex flex-wrap items-center gap-3 rounded-card bg-ff-ai-50 p-4">
            <AiOrb className="size-5" />
            <p className="min-w-0 flex-1 text-body-md text-primary">{t('intelligence.documents.agentNote')}</p>
            <Button variant="dark" size="sm">{t('intelligence.documents.review', { count: 4 })}</Button>
          </div>

          <div className="mt-4 overflow-hidden rounded-card border border-line bg-surface">
            <Table columns={columns} rows={DOCUMENTS} rowKey={(d) => `${d.file}-${d.shipment}`} caption={t('nav.documents')} />
          </div>
        </>
      )}

      <UploadDocumentsDialog open={modal.isOpen('upload')} onClose={modal.close} />
      <RequestDocumentsDialog open={modal.isOpen('request')} onClose={modal.close} />
    </>
  )
}
