// Intelligence modal flows, opened through ?modal=<name> by their page. Each renders inside the kit Modal.
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Modal } from '../ui/Modal'
import { Button, IconButton } from '../ui/Button'
import { Select } from '../ui/Select'
import { Checkbox } from '../ui/Checkbox'
import { Switch } from '../ui/Switch'
import { Avatar } from '../ui/Avatar'
import { Badge } from '../ui/Badge'
import { Bar } from '../ui/Bar'
import { Card } from '../ui/Card'
import { Field } from '../ui/Field'
import { Textarea } from '../ui/TextField'
import { AgentTag } from '../ui/AgentCard'
import { SegmentedControl, Toggle } from '../ui/Controls'
import { Icon } from '../icons/Icon'
import { cn } from '../../lib/cn'
import {
  PAUSE_REASONS_DEFAULT, REQUEST_ASKS, REQUEST_DRIVERS, SANDBOX_DECISIONS, UPLOAD_FILES,
} from '../../data/intelligence'

interface FlowProps { open: boolean; onClose: () => void }

const NOTE = 'mr-auto flex items-center gap-1.5 text-caption text-tertiary'
const GROUP_LABEL = 'text-body-sm font-medium text-primary'

/** Agents: pause everything for a while. */
export function PauseAgentsFlow({ open, onClose }: FlowProps) {
  const { t } = useTranslation()
  const [pause, setPause] = useState<'hour' | 'six' | 'resume'>('hour')
  const [reason, setReason] = useState(PAUSE_REASONS_DEFAULT)
  const rows = [
    { icon: 'aiBrain' as const, title: t('intelligence.pause.stopTitle'), sub: t('intelligence.pause.stopSub') },
    { icon: 'clock' as const, title: t('intelligence.pause.queuedTitle'), sub: t('intelligence.pause.queuedSub') },
    { icon: 'warningCircle' as const, title: t('intelligence.pause.reroutesTitle'), sub: t('intelligence.pause.reroutesSub'), warn: true },
  ]
  return (
    <Modal
      open={open}
      onOpenChange={(o: boolean) => !o && onClose()}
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
          <div className={cn('mb-2', GROUP_LABEL)}>{t('intelligence.pause.pauseFor')}</div>
          <SegmentedControl
            label={t('intelligence.pause.pauseFor')}
            value={pause}
            onValueChange={setPause}
            options={[{ value: 'hour', label: t('intelligence.pause.hour') }, { value: 'six', label: t('intelligence.pause.untilSix') }, { value: 'resume', label: t('intelligence.pause.untilResume') }]}
          />
        </div>
        <Field label={t('intelligence.pause.reason')}>
          <Textarea value={reason} onChange={(e) => setReason(e.target.value)} rows={3} />
        </Field>
        <Checkbox defaultChecked label={t('intelligence.pause.tellTeam')} />
      </div>
    </Modal>
  )
}

/** Dispatch Agent: replay the draft policy against last week's loads. */
export function SandboxFlow({ open, onClose }: FlowProps) {
  const { t } = useTranslation()
  const metrics = [
    { label: t('intelligence.sandbox.onTime'), value: '96.8%', sub: '+0.9 pts', good: true },
    { label: t('intelligence.sandbox.emptyMiles'), value: '−4.1%', sub: t('intelligence.sandbox.fewerMiles'), good: true },
    { label: t('intelligence.sandbox.approvals'), value: '38', sub: t('intelligence.sandbox.fewerThanLive'), good: false },
    { label: t('intelligence.sandbox.ruleBreaks'), value: '0', sub: t('intelligence.sandbox.held'), good: false },
  ]
  return (
    <Modal
      open={open}
      onOpenChange={(o: boolean) => !o && onClose()}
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
        <AgentTag>Dispatch Agent</AgentTag>
        <div className="grid gap-3 sm:grid-cols-2">
          <Field label={t('intelligence.sandbox.replayedOn')}>
            <Select value="week" onValueChange={() => undefined} label={t('intelligence.sandbox.replayedOn')} options={[{ value: 'week', label: 'Sep 26 to Oct 2 · 1,412 loads' }]} className="w-full" />
          </Field>
          <Field label={t('intelligence.sandbox.comparedWith')}>
            <Select value="live" onValueChange={() => undefined} label={t('intelligence.sandbox.comparedWith')} options={[{ value: 'live', label: 'Live policy v3.2' }]} className="w-full" />
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {metrics.map((m) => (
            <Card key={m.label} tone="subtle" padded={false} className="p-4">
              <div className="text-overline uppercase text-tertiary">{m.label}</div>
              <div className="mt-1 text-metric-md tabular text-primary">{m.value}</div>
              <div className={cn('text-caption', m.good ? 'text-ff-success-700' : 'text-secondary')}>{m.sub}</div>
            </Card>
          ))}
        </div>
        <div>
          <div className="mb-2 flex items-center justify-between">
            <span className="text-h3 text-primary">{t('intelligence.sandbox.decisionsChange', { count: 6 })}</span>
            <Button variant="ghost" size="sm">{t('intelligence.sandbox.seeAll')}</Button>
          </div>
          <ul className="divide-y divide-line overflow-hidden rounded-md border border-line">
            {SANDBOX_DECISIONS.map((d) => (
              <li key={d.shipment} className="flex items-center gap-4 px-4 py-3 text-body-sm">
                <span className="w-20 shrink-0 tabular text-secondary">{d.shipment}</span>
                <span className="min-w-0 flex-1 text-primary">{d.text}</span>
                <Badge tone={d.tone}>{d.tag}</Badge>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Modal>
  )
}

/** Analytics: send the view on a schedule. */
export function ScheduleReportFlow({ open, onClose }: FlowProps) {
  const { t } = useTranslation()
  const [cadence, setCadence] = useState<'daily' | 'weekly' | 'monthly'>('weekly')
  const [format, setFormat] = useState<'pdf' | 'csv' | 'link'>('pdf')
  const [summary, setSummary] = useState(true)
  const people = ['Sarah Bennett', 'James Whitaker', 'Priya Nair']
  return (
    <Modal
      open={open}
      onOpenChange={(o: boolean) => !o && onClose()}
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
        <Field label={t('intelligence.schedule.report')}>
          <Select value="weekly-ops" onValueChange={() => undefined} label={t('intelligence.schedule.report')} options={[{ value: 'weekly-ops', label: 'Weekly operations summary' }]} className="w-full" />
        </Field>
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="flex flex-col gap-1.5">
            <span className={GROUP_LABEL}>{t('intelligence.schedule.frequency')}</span>
            <SegmentedControl label={t('intelligence.schedule.frequency')} value={cadence} onValueChange={setCadence} options={[{ value: 'daily', label: t('intelligence.schedule.daily') }, { value: 'weekly', label: t('intelligence.schedule.weekly') }, { value: 'monthly', label: t('intelligence.schedule.monthly') }]} />
          </div>
          <Field label={t('intelligence.schedule.sendAt')}>
            <Select value="mon" onValueChange={() => undefined} label={t('intelligence.schedule.sendAt')} options={[{ value: 'mon', label: 'Mondays · 7:00 AM PT' }]} className="w-full" />
          </Field>
        </div>
        <div className="flex flex-col gap-2">
          <span className={GROUP_LABEL}>{t('intelligence.schedule.sendTo')}</span>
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
          <span className={GROUP_LABEL}>{t('intelligence.schedule.format')}</span>
          <SegmentedControl label={t('intelligence.schedule.format')} value={format} onValueChange={setFormat} options={[{ value: 'pdf', label: 'PDF' }, { value: 'csv', label: 'CSV' }, { value: 'link', label: t('intelligence.schedule.linkOnly') }]} />
        </div>
        <Card tone="brand" padded={false} className="border-0 p-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-inverse"><Icon name="aiBrain" size={14} className="text-inverse-text" /></span>
            <div className="min-w-0 flex-1">
              <div className="text-body-md font-medium text-primary">{t('intelligence.schedule.summaryTitle')}</div>
              <div className="text-caption text-secondary">{t('intelligence.schedule.summarySub')}</div>
            </div>
            <Switch checked={summary} onCheckedChange={setSummary} label={t('intelligence.schedule.summaryTitle')} />
          </div>
          {summary && (
            <div className="mt-3 rounded-md bg-surface p-3">
              <div className="text-overline uppercase text-tertiary">{t('intelligence.schedule.preview')}</div>
              <p className="mt-1 text-body-sm text-primary">{t('intelligence.schedule.previewText')}</p>
            </div>
          )}
        </Card>
      </div>
    </Modal>
  )
}

/** Documents: drop paperwork; the Exception Agent files it. */
export function UploadDocumentsFlow({ open, onClose }: FlowProps) {
  const { t } = useTranslation()
  return (
    <Modal
      open={open}
      onOpenChange={(o: boolean) => !o && onClose()}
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
        <AgentTag>Exception Agent</AgentTag>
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
                    <Bar value={81} className="h-1 flex-1" />
                    <span className="text-caption text-secondary">{f.note}</span>
                  </div>
                ) : (
                  <div className={cn('truncate text-caption', f.state === 'needsShipment' ? 'text-ff-warning-700' : 'text-secondary')}>{f.note}</div>
                )}
              </div>
              {f.state === 'filed' && <Badge tone="success" icon="check">{t('intelligence.upload.filed')}</Badge>}
              {f.state === 'needsShipment' && <Button variant="secondary" size="sm">{t('intelligence.upload.pickShipment')}</Button>}
              {f.state === 'uploading' && <IconButton icon="close" label={t('common.remove')} className="size-8 border-0 bg-transparent" />}
            </li>
          ))}
        </ul>
      </div>
    </Modal>
  )
}

/** Documents: ask drivers for missing paperwork. */
export function RequestDocumentsFlow({ open, onClose }: FlowProps) {
  const { t } = useTranslation()
  const [asks, setAsks] = useState<string[]>(['Proof of delivery', 'Bill of lading', 'Lumper receipt'])
  const [drivers, setDrivers] = useState<string[]>(REQUEST_DRIVERS.filter((d) => d.checked).map((d) => d.name))
  const toggle = (list: string[], v: string, set: (s: string[]) => void) => set(list.includes(v) ? list.filter((x) => x !== v) : [...list, v])
  return (
    <Modal
      open={open}
      onOpenChange={(o: boolean) => !o && onClose()}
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
        <AgentTag>Exception Agent</AgentTag>
        <div className="flex flex-col gap-2">
          <span className={GROUP_LABEL}>{t('intelligence.request.askFor')}</span>
          <div className="flex flex-wrap gap-2">
            {REQUEST_ASKS.map((a) => {
              const on = asks.includes(a)
              return (
                <Toggle key={a} pressed={on} onPressedChange={() => toggle(asks, a, setAsks)} icon={on ? 'check' : undefined}>
                  {a}
                </Toggle>
              )
            })}
          </div>
        </div>
        <div className="flex flex-col gap-2">
          <span className={GROUP_LABEL}>{t('intelligence.request.driversMissing')}</span>
          <ul className="divide-y divide-line overflow-hidden rounded-card border border-line">
            {REQUEST_DRIVERS.map((d) => (
              <li key={d.name} className={cn('flex items-center gap-3 px-4 py-3', d.disabled && 'opacity-60')}>
                <Checkbox checked={drivers.includes(d.name)} disabled={d.disabled} onCheckedChange={() => toggle(drivers, d.name, setDrivers)} label={d.name} hideLabel />
                <Avatar name={d.name} size={32} />
                <div className="min-w-0 flex-1">
                  <div className="text-body-md text-primary">{d.name}</div>
                  <div className="truncate text-caption text-secondary">{d.note}</div>
                </div>
                <Badge tone="neutral">{d.tag}</Badge>
              </li>
            ))}
          </ul>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Select value="eos" onValueChange={() => undefined} label={t('intelligence.request.due')} options={[{ value: 'eos', label: t('intelligence.request.endOfShift') }]} className="w-full" />
          <Select value="app" onValueChange={() => undefined} label={t('intelligence.request.sendBy')} options={[{ value: 'app', label: t('intelligence.request.appAndSms') }]} className="w-full" />
        </div>
      </div>
    </Modal>
  )
}
