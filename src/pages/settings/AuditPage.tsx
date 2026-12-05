import { useTranslation } from 'react-i18next'
import { SettingsFrame } from '../../components/settings/SettingsFrame'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DataTable, type Column } from '../../components/ui/DataTable'
import { Modal } from '../../components/ui/Modal'
import { Select } from '../../components/ui/Select'
import { Switch } from '../../components/ui/Switch'
import { useToast } from '../../components/ui/Toast'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { AUDIT_EVENTS, RETENTION } from '../../data'

type AuditEvent = (typeof AUDIT_EVENTS)[number]

const YEAR_OPTIONS = ['1', '2', '3', '5', '7'].map((y) => ({ value: y, label: `${y}` }))

export function AuditPage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')
  const { toast } = useToast()
  const anyOption = { value: 'any', label: t('settings.audit.any') }

  const columns: Column<AuditEvent>[] = [
    { key: 'time', header: t('settings.audit.time'), cell: (e) => <span className="text-secondary tabular">{e.time}</span> },
    { key: 'actor', header: t('settings.audit.actorCol'), cell: (e) => e.actor },
    { key: 'action', header: t('settings.audit.action'), cell: (e) => e.action },
    { key: 'target', header: t('settings.audit.target'), cell: (e) => e.target },
    { key: 'source', header: t('settings.audit.sourceCol'), cell: (e) => e.source },
  ]

  return (
    <SettingsFrame
      section="audit"
      actions={
        <>
          <Button variant="secondary" icon="sliders" onClick={() => modal.open('retention')}>{t('settings.actions.retentionPolicy')}</Button>
          <Button variant="primary" icon="download">{t('settings.actions.exportCsv')}</Button>
        </>
      }
    >
      <section>
        <div className="mb-4 max-w-2xl">
          <h2 className="text-h2 text-primary">{t('settings.nav.audit')}</h2>
          <p className="mt-0.5 text-body-md text-secondary">{t('settings.audit.description')}</p>
        </div>

        <Card tone="surface" padded={false} className="overflow-hidden">
          <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3">
            <Select value="today" onValueChange={() => undefined} label={t('settings.audit.filters')} options={[{ value: 'today', label: 'Today' }, { value: '7d', label: 'Last 7 days' }]} />
            <Select value="people" onValueChange={() => undefined} label={t('settings.audit.actor')} options={[{ value: 'people', label: t('settings.audit.actor') }, anyOption]} />
            <Select value="all" onValueChange={() => undefined} label={t('settings.audit.type')} options={[{ value: 'all', label: t('settings.audit.type') }, anyOption]} />
            <Select value="any" onValueChange={() => undefined} label={t('settings.audit.source')} options={[anyOption]} />
          </div>
          <DataTable columns={columns} rows={AUDIT_EVENTS} rowKey={(e) => `${e.time}-${e.action}`} caption={t('settings.audit.table')} />
          <nav aria-label={t('common.pagination')} className="flex items-center justify-end gap-1 border-t border-line px-4 py-3 text-body-sm">
            <Button variant="ghost" size="sm" disabled>{t('common.previous')}</Button>
            <Button variant="ghost" size="sm" aria-current="page">1</Button>
            <Button variant="ghost" size="sm">2</Button>
            <Button variant="ghost" size="sm">3</Button>
            <span className="px-1 text-tertiary">…</span>
            <Button variant="ghost" size="sm">140</Button>
            <Button variant="ghost" size="sm">{t('common.next')}</Button>
          </nav>
        </Card>
      </section>

      <Modal
        open={modal.isOpen('retention')}
        onOpenChange={(o) => !o && modal.close()}
        title={t('settings.audit.retentionTitle')}
        description={t('settings.audit.retentionDescription')}
        footer={<><Button variant="ghost" onClick={modal.close}>{t('common.cancel')}</Button><Button variant="primary" onClick={() => { modal.close(); toast({ title: t('common.saved') }) }}>{t('common.save')}</Button></>}
      >
        <RetentionPolicyFlow />
      </Modal>
    </SettingsFrame>
  )
}

/** Body of the retention-policy modal. */
function RetentionPolicyFlow() {
  const { t } = useTranslation()
  return (
    <div className="flex flex-col gap-4">
      {RETENTION.map((r) => (
        <div key={r.key} className="flex items-center justify-between gap-4 border-b border-line pb-4 last:border-b-0">
          <span className="text-body-md text-primary">{t(`settings.audit.${r.key}`)}</span>
          <Select value={String(r.years)} onValueChange={() => undefined} label={t(`settings.audit.${r.key}`)} options={YEAR_OPTIONS} />
        </div>
      ))}
      <div className="flex items-center justify-between gap-4 pt-1">
        <div>
          <div className="text-body-md font-medium text-primary">{t('settings.audit.legalHold')}</div>
          <div className="text-caption text-secondary">{t('settings.audit.legalHoldHint')}</div>
        </div>
        <Switch defaultChecked={false} label={t('settings.audit.legalHold')} />
      </div>
    </div>
  )
}
