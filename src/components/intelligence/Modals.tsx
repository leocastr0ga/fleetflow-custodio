// Intelligence dialogs, opened through ?modal=<name> by their page.
import { useTranslation } from 'react-i18next'
import { Dialog } from '../ui/Dialog'
import { Button } from '../ui/Button'
import { Select } from '../ui/Select'
import { Checkbox } from '../ui/Checkbox'
import { Avatar } from '../ui/Avatar'
import { Icon } from '../icons/Icon'
import { Segmented } from './Segmented'
import { AgentTag, AgentTile } from './AgentTag'
import { Card } from '../ui/Card'
import { useState } from 'react'
import { cn } from '../../lib/cn'
import {
  PAUSE_REASONS_DEFAULT, REQUEST_ASKS, REQUEST_DRIVERS, SANDBOX_DECISIONS, UPLOAD_FILES,
} from '../../data/intelligence'

interface DialogProps { open: boolean; onClose: () => void }

const NOTE = 'mr-auto flex items-center gap-1.5 text-caption text-tertiary'

/** Agents: pause everything for a while. */
export function PauseAgentsDialog({ open, onClose }: DialogProps) {
  const { t } = useTranslation()
  const [pause, setPause] = useState<'hour' | 'six' | 'resume'>('hour')
  const rows = [
    { icon: 'aiBrain' as const, title: t('intelligence.pause.stopTitle'), sub: t('intelligence.pause.stopSub') },
    { icon: 'clock' as const, title: t('intelligence.pause.queuedTitle'), sub: t('intelligence.pause.queuedSub') },
    { icon: 'warningCircle' as const, title: t('intelligence.pause.reroutesTitle'), sub: t('intelligence.pause.reroutesSub'), warn: true },
  ]
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => !o && onClose()}
      title={t('intelligence.pause.title')}
      description={t('intelligence.pause.description')}
      size="md"
      footer={
        <>
          <span className={NOTE}><Icon name="shield" size={12} />{t('intelligence.pause.audit')}</span>
          <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
          <Button variant="danger" onClick={onClose}>{t('intelligence.pause.confirm')}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <ul className="divide-y divide-line overflow-hidden rounded-md bg-subtle">
          {rows.map((r) => (
            <li key={r.title} className="flex items-start gap-3 px-4 py-3">
              <span className={cn('mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-sm bg-surface', r.warn && 'bg-ff-warning-50')}><Icon name={r.icon} size={14} /></span>
              <div>
                <div className="text-body-md font-medium text-primary">{r.title}</div>
                <div className="text-caption text-secondary">{r.sub}</div>
              </div>
            </li>
          ))}
        </ul>
        <div>
          <div className="mb-2 text-body-sm font-medium text-primary">{t('intelligence.pause.pauseFor')}</div>
          <Segmented
            label={t('intelligence.pause.pauseFor')}
            value={pause}
            onChange={setPause}
            options={[{ value: 'hour', label: t('intelligence.pause.hour') }, { value: 'six', label: t('intelligence.pause.untilSix') }, { value: 'resume', label: t('intelligence.pause.untilResume') }]}
          />
        </div>
        <label className="flex flex-col gap-2">
          <span className="text-body-sm font-medium text-primary">{t('intelligence.pause.reason')}</span>
          <textarea defaultValue={PAUSE_REASONS_DEFAULT} rows={3} className="focus-ring rounded-md border border-strong bg-surface p-3 text-body-md text-primary" />
        </label>
        <Checkbox defaultChecked label={t('intelligence.pause.tellTeam')} />
      </div>
    </Dialog>
  )
}

/** Dispatch Agent: replay the draft policy against last week's loads. */
export function SandboxDialog({ open, onClose }: DialogProps) {
  const { t } = useTranslation()
  const metrics = [
    { label: t('intelligence.sandbox.onTime'), value: '96.8%', sub: '+0.9 pts', good: true },
    { label: t('intelligence.sandbox.emptyMiles'), value: '−4.1%', sub: t('intelligence.sandbox.fewerMiles'), good: true },
    { label: t('intelligence.sandbox.approvals'), value: '38', sub: t('intelligence.sandbox.fewerThanLive'), good: false },
    { label: t('intelligence.sandbox.ruleBreaks'), value: '0', sub: t('intelligence.sandbox.held'), good: false },
  ]
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => !o && onClose()}
      title={t('intelligence.sandbox.title')}
      description={t('intelligence.sandbox.description')}
      size="lg"
      footer={
        <>
          <span className={NOTE}><Icon name="shield" size={12} />{t('intelligence.sandbox.neverTouches')}</span>
          <Button variant="secondary" onClick={onClose}>{t('intelligence.sandbox.keepEditing')}</Button>
          <Button variant="primary" onClick={onClose}>{t('intelligence.sandbox.publish')}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <AgentTag name="Dispatch Agent" />
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <span className="text-caption text-secondary">{t('intelligence.sandbox.replayedOn')}</span>
            <Select value="week" onValueChange={() => undefined} label={t('intelligence.sandbox.replayedOn')} options={[{ value: 'week', label: 'Sep 26 to Oct 2 · 1,412 loads' }]} className="w-full" />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-caption text-secondary">{t('intelligence.sandbox.comparedWith')}</span>
            <Select value="live" onValueChange={() => undefined} label={t('intelligence.sandbox.comparedWith')} options={[{ value: 'live', label: 'Live policy v3.2' }]} className="w-full" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {metrics.map((m) => (
            <Card key={m.label} tone="subtle" className="p-4">
              <div className="text-overline uppercase text-tertiary">{m.label}</div>
              <div className="mt-1 text-metric-md tabular text-primary">{m.value}</div>
              <div className={cn('text-caption', m.good ? 'text-ff-success-700' : 'text-secondary')}>{m.sub}</div>
            </Card>
          ))}
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-h3 text-primary">{t('intelligence.sandbox.decisionsChange', { count: 6 })}</span>
            <button type="button" className="focus-ring rounded-sm text-body-sm font-medium text-ff-brand-500">{t('intelligence.sandbox.seeAll')}</button>
          </div>
          <ul className="divide-y divide-line overflow-hidden rounded-md border border-line">
            {SANDBOX_DECISIONS.map((d) => (
              <li key={d.shipment} className="flex items-center gap-4 px-4 py-3 text-body-sm">
                <span className="w-20 shrink-0 tabular text-secondary">{d.shipment}</span>
                <span className="min-w-0 flex-1 text-primary">{d.text}</span>
                <span className={cn('shrink-0 rounded-full px-2.5 py-0.5 text-caption font-medium', d.tone === 'success' ? 'bg-ff-success-50 text-ff-success-700' : 'bg-ff-warning-50 text-ff-warning-700')}>{d.tag}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Dialog>
  )
}

/** Analytics: send the view on a schedule. */
export function ScheduleReportDialog({ open, onClose }: DialogProps) {
  const { t } = useTranslation()
  const [cadence, setCadence] = useState<'daily' | 'weekly' | 'monthly'>('weekly')
  const [format, setFormat] = useState<'pdf' | 'csv' | 'link'>('pdf')
  const [summary, setSummary] = useState(true)
  const people = ['Sarah Bennett', 'James Whitaker', 'Priya Nair']
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => !o && onClose()}
      title={t('intelligence.schedule.title')}
      description={t('intelligence.schedule.description')}
      size="md"
      footer={
        <>
          <span className={NOTE}><Icon name="shield" size={12} />{t('intelligence.schedule.firstOne')}</span>
          <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
          <Button variant="primary" onClick={onClose}>{t('intelligence.schedule.confirm')}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <span className="text-body-sm font-medium text-primary">{t('intelligence.schedule.report')}</span>
          <Select value="weekly-ops" onValueChange={() => undefined} label={t('intelligence.schedule.report')} options={[{ value: 'weekly-ops', label: 'Weekly operations summary' }]} className="w-full" />
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <span className="text-body-sm font-medium text-primary">{t('intelligence.schedule.frequency')}</span>
            <Segmented label={t('intelligence.schedule.frequency')} value={cadence} onChange={setCadence} options={[{ value: 'daily', label: t('intelligence.schedule.daily') }, { value: 'weekly', label: t('intelligence.schedule.weekly') }, { value: 'monthly', label: t('intelligence.schedule.monthly') }]} />
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-body-sm font-medium text-primary">{t('intelligence.schedule.sendAt')}</span>
            <Select value="mon" onValueChange={() => undefined} label={t('intelligence.schedule.sendAt')} options={[{ value: 'mon', label: 'Mondays · 7:00 AM PT' }]} className="w-full" />
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-body-sm font-medium text-primary">{t('intelligence.schedule.sendTo')}</span>
          <div className="flex flex-wrap items-center gap-2 rounded-md border border-strong bg-surface p-2">
            {people.map((p) => (
              <span key={p} className="inline-flex h-7 items-center gap-1.5 rounded-full bg-subtle ps-1 pe-2 text-body-sm text-primary">
                <Avatar name={p} size={20} />
                {p}
                <Icon name="close" size={10} label={t('common.remove')} className="text-tertiary" />
              </span>
            ))}
            <span className="ms-1 text-body-sm text-tertiary">{t('intelligence.schedule.addPeople')}</span>
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-body-sm font-medium text-primary">{t('intelligence.schedule.format')}</span>
          <Segmented label={t('intelligence.schedule.format')} value={format} onChange={setFormat} options={[{ value: 'pdf', label: 'PDF' }, { value: 'csv', label: 'CSV' }, { value: 'link', label: t('intelligence.schedule.linkOnly') }]} />
        </div>
        <div className="rounded-card bg-ff-ai-50 p-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-inverse"><Icon name="aiBrain" size={14} className="text-inverse-text" /></span>
            <div className="min-w-0 flex-1">
              <div className="text-body-md font-medium text-primary">{t('intelligence.schedule.summaryTitle')}</div>
              <div className="text-caption text-secondary">{t('intelligence.schedule.summarySub')}</div>
            </div>
            <button type="button" role="switch" aria-checked={summary} aria-label={t('intelligence.schedule.summaryTitle')} onClick={() => setSummary((s) => !s)} className={cn('focus-ring relative h-5 w-9 shrink-0 rounded-full transition-colors', summary ? 'bg-ff-brand-500' : 'bg-strong')}>
              <span className={cn('absolute top-0.5 size-4 rounded-full bg-white shadow-drop-sm transition-transform', summary ? 'translate-x-[18px] rtl:-translate-x-[18px]' : 'translate-x-0.5 rtl:-translate-x-0.5')} />
            </button>
          </div>
          {summary && (
            <div className="mt-3 rounded-md bg-surface p-3">
              <div className="text-overline uppercase text-tertiary">{t('intelligence.schedule.preview')}</div>
              <p className="mt-1 text-body-sm text-primary">{t('intelligence.schedule.previewText')}</p>
            </div>
          )}
        </div>
      </div>
    </Dialog>
  )
}

/** Documents: drop paperwork; the Exception Agent files it. */
export function UploadDocumentsDialog({ open, onClose }: DialogProps) {
  const { t } = useTranslation()
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => !o && onClose()}
      title={t('intelligence.upload.title')}
      description={t('intelligence.upload.description')}
      size="md"
      footer={
        <>
          <span className={NOTE}><Icon name="shield" size={12} />{t('intelligence.upload.progress')}</span>
          <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
          <Button variant="primary" onClick={onClose}>{t('common.done')}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-4">
        <AgentTag name="Exception Agent" />
        <div className="flex flex-col items-center gap-2 rounded-card border border-dashed border-strong bg-subtle px-6 py-8 text-center">
          <span className="inline-flex size-11 items-center justify-center rounded-md bg-surface shadow-drop-sm"><Icon name="cloudUpload" size={20} /></span>
          <div className="text-body-md font-medium text-primary">{t('intelligence.upload.drop')}</div>
          <div className="text-caption text-secondary">{t('intelligence.upload.formats')}</div>
        </div>
        <ul className="divide-y divide-line overflow-hidden rounded-card border border-line">
          {UPLOAD_FILES.map((f) => (
            <li key={f.name} className="flex items-center gap-3 px-4 py-3">
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-subtle"><Icon name="fileText" size={16} /></span>
              <div className="min-w-0 flex-1">
                <div className="truncate text-body-md text-primary">{f.name}</div>
                {f.state === 'uploading' ? (
                  <div className="mt-1.5 flex items-center gap-2">
                    <div className="h-1 flex-1 overflow-hidden rounded-full bg-muted"><div className="h-full w-[81%] rounded-full bg-ff-brand-500" /></div>
                    <span className="text-caption text-secondary">{f.note}</span>
                  </div>
                ) : (
                  <div className={cn('truncate text-caption', f.state === 'needsShipment' ? 'text-ff-warning-700' : 'text-secondary')}>{f.note}</div>
                )}
              </div>
              {f.state === 'filed' && <span className="inline-flex items-center gap-1 rounded-full bg-ff-success-50 px-2.5 py-0.5 text-caption font-medium text-ff-success-700"><Icon name="check" size={12} />{t('intelligence.upload.filed')}</span>}
              {f.state === 'needsShipment' && <Button variant="secondary" size="sm">{t('intelligence.upload.pickShipment')}</Button>}
              {f.state === 'uploading' && <button type="button" aria-label={t('common.remove')} className="focus-ring rounded-full p-1 text-secondary hover:bg-muted"><Icon name="close" size={14} /></button>}
            </li>
          ))}
        </ul>
      </div>
    </Dialog>
  )
}

/** Documents: ask drivers for missing paperwork. */
export function RequestDocumentsDialog({ open, onClose }: DialogProps) {
  const { t } = useTranslation()
  const [asks, setAsks] = useState<string[]>(['Proof of delivery', 'Bill of lading', 'Lumper receipt'])
  const [drivers, setDrivers] = useState<string[]>(REQUEST_DRIVERS.filter((d) => d.checked).map((d) => d.name))
  const toggle = (list: string[], v: string, set: (s: string[]) => void) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v])
  return (
    <Dialog
      open={open}
      onOpenChange={(o) => !o && onClose()}
      title={t('intelligence.request.title')}
      description={t('intelligence.request.description')}
      size="md"
      footer={
        <>
          <span className={NOTE}><Icon name="shield" size={12} />{t('intelligence.request.reminders')}</span>
          <Button variant="secondary" onClick={onClose}>{t('common.cancel')}</Button>
          <Button variant="primary" onClick={onClose}>{t('intelligence.request.send', { count: drivers.length })}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <AgentTag name="Exception Agent" />
        <div className="flex flex-col gap-2">
          <span className="text-body-sm font-medium text-primary">{t('intelligence.request.askFor')}</span>
          <div className="flex flex-wrap gap-2">
            {REQUEST_ASKS.map((a) => {
              const on = asks.includes(a)
              return (
                <button key={a} type="button" aria-pressed={on} onClick={() => toggle(asks, a, setAsks)} className={cn('focus-ring inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-body-sm', on ? 'border-inverse bg-inverse text-inverse-text' : 'border-strong bg-surface text-primary')}>
                  {on && <Icon name="check" size={12} />}
                  {a}
                </button>
              )
            })}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <span className="text-body-sm font-medium text-primary">{t('intelligence.request.driversMissing')}</span>
          <ul className="divide-y divide-line overflow-hidden rounded-card border border-line">
            {REQUEST_DRIVERS.map((d) => (
              <li key={d.name} className={cn('flex items-center gap-3 px-4 py-3', d.disabled && 'opacity-60')}>
                <Checkbox checked={drivers.includes(d.name)} disabled={d.disabled} onCheckedChange={() => toggle(drivers, d.name, setDrivers)} label={d.name} />
                <Avatar name={d.name} size={32} />
                <div className="min-w-0 flex-1">
                  <div className="text-body-md text-primary">{d.name}</div>
                  <div className="truncate text-caption text-secondary">{d.note}</div>
                </div>
                <span className="shrink-0 rounded-full bg-subtle px-2.5 py-0.5 text-caption text-secondary">{d.tag}</span>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Select value="eos" onValueChange={() => undefined} label={t('intelligence.request.due')} options={[{ value: 'eos', label: t('intelligence.request.endOfShift') }]} className="w-full" />
          <Select value="app" onValueChange={() => undefined} label={t('intelligence.request.sendBy')} options={[{ value: 'app', label: t('intelligence.request.appAndSms') }]} className="w-full" />
        </div>
      </div>
    </Dialog>
  )
}

export { AgentTile }
