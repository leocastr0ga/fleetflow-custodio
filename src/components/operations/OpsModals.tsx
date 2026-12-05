import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Modal } from '../ui/Modal'
import { Button, IconButton } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { AgentCard, AgentTag } from '../ui/AgentCard'
import { Checkbox } from '../ui/Checkbox'
import { SegmentedControl } from '../ui/Controls'
import { DataTable } from '../ui/DataTable'
import { Field } from '../ui/Field'
import { PressableRow } from '../ui/PressableRow'
import { SearchField } from '../ui/SearchField'
import { Switch } from '../ui/Switch'
import { Textarea, TextField } from '../ui/TextField'
import { useToast } from '../ui/Toast'
import { cn } from '../../lib/cn'
import {
  ASSIGN_LOADS,
  AUTO_ASSIGN,
  EXCEPTION_RULES,
  REASSIGN_OPTIONS,
  ROUTE_STOPS_EDIT,
} from '../../data/operations'
import { Icon } from '../icons/Icon'

type FlowProps = { open: boolean; onOpenChange: (open: boolean) => void }

/** Modal title with the acting agent's tag above it. */
function agentTitle(agent: string | undefined, title: string): ReactNode {
  return (
    <span className="flex flex-col gap-3">
      {agent && <span className="self-start"><AgentTag>{agent}</AgentTag></span>}
      <span>{title}</span>
    </span>
  )
}

/** Footer note on the left of the modal footer (audit line, notice). */
function FooterNote({ icon, children }: { icon: 'shield' | 'send'; children: ReactNode }) {
  return <span className="me-auto inline-flex items-center gap-2 text-caption text-secondary"><Icon name={icon} size={12} />{children}</span>
}

function Body({ children }: { children: ReactNode }) {
  return <div className="flex flex-col gap-4 pb-3">{children}</div>
}

/** Selection dot used by the radio-like rows. */
function RadioDot({ active }: { active: boolean }) {
  return (
    <span className={cn('inline-flex size-4 shrink-0 items-center justify-center rounded-full border', active ? 'border-ff-brand-500' : 'border-strong')}>
      {active && <span className="size-2 rounded-full bg-ff-brand-500" />}
    </span>
  )
}

/* ---------- Shipment: approve a route change ---------- */

export function ApproveRerouteFlow({ open, onOpenChange }: FlowProps) {
  const { t } = useTranslation()
  const { toast } = useToast()
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={agentTitle(t('operations.agents.route'), t('operations.modals.reroute.title'))}
      description={t('operations.modals.reroute.lede')}
      size="md"
      footer={
        <>
          <Button variant="secondary" icon="close" className="text-ff-danger-700">{t('operations.modals.reroute.reject')}</Button>
          <Button variant="secondary">{t('operations.modals.reroute.review')}</Button>
          <Button
            variant="dark"
            icon="check"
            onClick={() => {
              toast({ title: t('operations.modals.reroute.approve') })
              onOpenChange(false)
            }}
          >
            {t('operations.modals.reroute.approve')}
          </Button>
        </>
      }
    >
      <Body>
        <div className="grid grid-cols-2 gap-3">
          <Card tone="surface" className="p-4">
            <div className="text-overline uppercase text-tertiary">{t('operations.modals.reroute.current')}</div>
            <div className="mt-2 text-metric-md tabular text-primary">3:49 PM <span className="text-body-sm text-tertiary">81.0 mi</span></div>
            <Badge tone="danger" className="mt-2">{t('operations.modals.reroute.missesWindow')}</Badge>
          </Card>
          <Card tone="surface" className="border-2 border-ff-brand-500 p-4">
            <div className="text-overline uppercase text-tertiary">{t('operations.modals.reroute.proposed')}</div>
            <div className="mt-2 text-metric-md tabular text-primary">3:18 PM <span className="text-body-sm text-tertiary">85.2 mi</span></div>
            <Badge tone="lime" className="mt-2">{t('operations.modals.reroute.insideWindow')}</Badge>
          </Card>
        </div>
        <dl className="divide-y divide-line text-body-md">
          {(['arrives', 'distance', 'customer', 'driver'] as const).map((k) => (
            <div key={k} className="flex justify-between gap-4 py-2.5">
              <dt className="text-secondary">{t(`operations.modals.reroute.rows.${k}.label`)}</dt>
              <dd className="text-end text-primary">{t(`operations.modals.reroute.rows.${k}.value`)}</dd>
            </div>
          ))}
        </dl>
        <p className="flex items-start gap-2 rounded-md bg-subtle p-3 text-caption text-secondary">
          <Icon name="shield" size={14} className="mt-0.5 text-tertiary" />
          {t('operations.modals.reroute.audit')}
        </p>
      </Body>
    </Modal>
  )
}

/* ---------- Dispatch: auto-assign ---------- */

type AutoRow = (typeof AUTO_ASSIGN)[number]
const isBlocked = (r: AutoRow) => 'blocked' in r && !!r.blocked

export function AutoAssignFlow({ open, onOpenChange }: FlowProps) {
  const { t } = useTranslation()
  const { toast } = useToast()
  const [checked, setChecked] = useState<Record<string, boolean>>(() => Object.fromEntries(AUTO_ASSIGN.map((r) => [r.id, r.checked])))
  const count = Object.values(checked).filter(Boolean).length
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={agentTitle(t('operations.agents.dispatch'), t('operations.modals.autoAssign.title'))}
      description={t('operations.modals.autoAssign.lede')}
      size="lg"
      footer={
        <>
          <FooterNote icon="shield">{t('operations.modals.autoAssign.audit')}</FooterNote>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button
            variant="primary"
            disabled={count === 0}
            onClick={() => {
              toast({ title: t('operations.modals.autoAssign.assign', { count }) })
              onOpenChange(false)
            }}
          >
            {t('operations.modals.autoAssign.assign', { count })}
          </Button>
        </>
      }
    >
      <Body>
        <div className="grid grid-cols-3 gap-3">
          {(['loads', 'drivers', 'emptyMiles'] as const).map((k) => (
            <Card key={k} className="p-4">
              <div className="text-overline uppercase text-tertiary">{t(`operations.modals.autoAssign.stats.${k}.label`)}</div>
              <div className="mt-1 text-metric-md tabular text-primary">{t(`operations.modals.autoAssign.stats.${k}.value`)}</div>
              <div className="text-caption text-secondary">{t(`operations.modals.autoAssign.stats.${k}.sub`)}</div>
            </Card>
          ))}
        </div>
        <div className="overflow-hidden rounded-card border border-line">
          <DataTable<AutoRow>
            caption={t('operations.modals.autoAssign.title')}
            rows={[...AUTO_ASSIGN]}
            rowKey={(r) => r.id}
            columns={[
              {
                key: 'select',
                header: <span className="sr-only">{t('operations.modals.autoAssign.cols.select')}</span>,
                width: '3rem',
                cell: (r) =>
                  isBlocked(r) ? (
                    <span className="inline-block size-4 rounded-xs border border-strong bg-surface" />
                  ) : (
                    <Checkbox hideLabel label={r.id} checked={checked[r.id]} onCheckedChange={(v) => setChecked((c) => ({ ...c, [r.id]: v }))} />
                  ),
              },
              {
                key: 'load',
                header: t('operations.modals.autoAssign.cols.load'),
                cell: (r) => (
                  <>
                    <div className="font-medium text-primary">{r.id}</div>
                    <div className="text-caption text-tertiary">{r.lane}</div>
                  </>
                ),
              },
              { key: 'driver', header: t('operations.modals.autoAssign.cols.driver'), cell: (r) => <span className="font-medium text-primary">{r.driver}</span> },
              {
                key: 'why',
                header: t('operations.modals.autoAssign.cols.why'),
                cell: (r) =>
                  isBlocked(r) ? (
                    <span className="inline-flex items-center gap-1.5 text-body-sm text-ff-warning-700"><Icon name="alert" size={12} />{t('operations.modals.autoAssign.dockFirst')}</span>
                  ) : (
                    <span className="text-body-sm text-secondary">{r.why}</span>
                  ),
              },
              {
                key: 'fit',
                header: t('operations.modals.autoAssign.cols.fit'),
                align: 'end',
                cell: (r) =>
                  isBlocked(r) ? (
                    <span className="font-medium text-ff-brand-600">{t('operations.modals.autoAssign.book')}</span>
                  ) : (
                    <Badge tone="success" className="tabular">{r.fit}%</Badge>
                  ),
              },
            ]}
          />
        </div>
      </Body>
    </Modal>
  )
}

/* ---------- Dispatch: assign next load to a driver ---------- */

export function AssignLoadFlow({ open, onOpenChange }: FlowProps) {
  const { t } = useTranslation()
  const { toast } = useToast()
  const [value, setValue] = useState<string>('SF-49436')
  const [query, setQuery] = useState('')
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={agentTitle(t('operations.agents.dispatch'), t('operations.modals.assignLoad.title'))}
      description={t('operations.modals.assignLoad.lede')}
      footer={
        <>
          <FooterNote icon="shield">{t('operations.modals.assignLoad.note')}</FooterNote>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button
            variant="primary"
            onClick={() => {
              toast({ title: t('operations.modals.assignLoad.assign', { id: value }) })
              onOpenChange(false)
            }}
          >
            {t('operations.modals.assignLoad.assign', { id: value })}
          </Button>
        </>
      }
    >
      <Body>
        <SearchField value={query} onChange={setQuery} placeholder={t('operations.modals.assignLoad.search')} label={t('operations.modals.assignLoad.search')} shortcut={false} className="w-full" />
        <div role="radiogroup" aria-label={t('operations.modals.assignLoad.title')} className="flex flex-col gap-2">
          {ASSIGN_LOADS.map((l) => {
            const active = value === l.id
            const over = 'over' in l && !!l.over
            return (
              <PressableRow
                key={l.id}
                role="radio"
                aria-checked={active}
                disabled={over}
                onClick={() => setValue(l.id)}
                className={cn(
                  'rounded-card border px-4 py-3.5',
                  active ? 'border-ff-brand-500 bg-ff-ai-50 hover:bg-ff-ai-50' : 'border-line bg-surface',
                  over && 'opacity-60',
                )}
              >
                <RadioDot active={active} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className={cn('font-medium', over ? 'text-tertiary' : 'text-primary')}>{l.id}</span>
                    <span className={cn('text-body-sm', over ? 'text-tertiary' : 'text-secondary')}>{l.customer}</span>
                  </span>
                  <span className="mt-0.5 block text-caption text-secondary">{l.lane}</span>
                  <span className={cn('mt-1 inline-flex items-center gap-1 text-caption', over ? 'text-ff-warning-700' : 'text-ff-brand-600')}>
                    <Icon name={over ? 'alert' : 'flash'} size={12} />
                    {l.note}
                  </span>
                </span>
                {over ? (
                  <Badge tone="warning">{t('operations.modals.assignLoad.overHours')}</Badge>
                ) : (
                  <Badge tone={'best' in l && l.best ? 'ai' : 'neutral'} className="tabular">{'best' in l && l.best ? t('operations.modals.assignLoad.bestFit', { fit: l.fit }) : `${l.fit}%`}</Badge>
                )}
              </PressableRow>
            )
          })}
        </div>
      </Body>
    </Modal>
  )
}

/* ---------- Shipment: share live tracking ---------- */

export function ShareTrackingFlow({ open, onOpenChange }: FlowProps) {
  const { t } = useTranslation()
  const { toast } = useToast()
  const [copied, setCopied] = useState(false)
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={agentTitle(undefined, t('operations.modals.share.title'))}
      description={t('operations.modals.share.lede')}
      size="md"
      footer={
        <>
          <FooterNote icon="shield">{t('operations.modals.share.off')}</FooterNote>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button
            variant="primary"
            onClick={() => {
              toast({ title: t('operations.modals.share.send', { name: 'Ethan' }) })
              onOpenChange(false)
            }}
          >
            {t('operations.modals.share.send', { name: 'Ethan' })}
          </Button>
        </>
      }
    >
      <Body>
        <div>
          <div className="mb-2 text-body-sm font-medium text-primary">{t('operations.modals.share.link')}</div>
          <div className="flex items-center gap-2 rounded-md bg-subtle ps-3 pe-1.5 py-1.5">
            <Icon name="link" size={14} className="text-tertiary" />
            <span className="min-w-0 flex-1 truncate text-body-sm tabular text-primary">track.westbayfreight.com/s/48291-k7q</span>
            <Button size="sm" variant="secondary" onClick={() => setCopied(true)}>{copied ? t('operations.common.copied') : t('operations.modals.share.copy')}</Button>
          </div>
        </div>
        <div>
          <div className="mb-2 text-body-sm font-medium text-primary">{t('operations.modals.share.sendTo')}</div>
          <ul className="divide-y divide-line rounded-card border border-line">
            <Recipient checked name="Ethan Cole" detail={t('operations.modals.share.ethan')} />
            <Recipient name="Zoe Turner" detail={t('operations.modals.share.zoe')} />
          </ul>
        </div>
        <div>
          <div className="mb-2 text-body-sm font-medium text-primary">{t('operations.modals.share.canSee')}</div>
          <ul className="divide-y divide-line">
            {[
              { k: 'liveMap', on: true },
              { k: 'reefer', on: true },
              { k: 'driver', on: false },
            ].map((row) => (
              <li key={row.k} className="flex items-center justify-between gap-4 py-3">
                <div>
                  <div className="text-body-md text-primary">{t(`operations.modals.share.${row.k}.label`)}</div>
                  <div className="text-caption text-secondary">{t(`operations.modals.share.${row.k}.hint`)}</div>
                </div>
                <Switch defaultChecked={row.on} label={t(`operations.modals.share.${row.k}.label`)} />
              </li>
            ))}
          </ul>
        </div>
      </Body>
    </Modal>
  )
}

function Recipient({ name, detail, checked }: { name: string; detail: string; checked?: boolean }) {
  const [on, setOn] = useState(!!checked)
  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <Checkbox hideLabel label={name} checked={on} onCheckedChange={setOn} />
      <span className="size-8 shrink-0 rounded-full bg-muted" aria-hidden />
      <span className="min-w-0 flex-1">
        <span className="block text-body-md font-medium text-primary">{name}</span>
        <span className="block truncate text-caption text-secondary">{detail}</span>
      </span>
    </li>
  )
}

/* ---------- Shipment: reassign the truck ---------- */

export function ReassignDriverFlow({ open, onOpenChange }: FlowProps) {
  const { t } = useTranslation()
  const { toast } = useToast()
  const [value, setValue] = useState('lauren')
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={agentTitle(t('operations.agents.fleet'), t('operations.modals.reassign.title'))}
      description={t('operations.modals.reassign.lede')}
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button
            variant="primary"
            onClick={() => {
              toast({ title: t('operations.modals.reassign.confirm', { name: 'Lauren' }) })
              onOpenChange(false)
            }}
          >
            {t('operations.modals.reassign.confirm', { name: 'Lauren' })}
          </Button>
        </>
      }
    >
      <Body>
        <div className="text-body-sm font-medium text-primary">{t('operations.modals.reassign.takeOver')}</div>
        <div role="radiogroup" aria-label={t('operations.modals.reassign.takeOver')} className="flex flex-col gap-2">
          {REASSIGN_OPTIONS.map((o) => {
            const active = value === o.key
            return (
              <PressableRow
                key={o.key}
                role="radio"
                aria-checked={active}
                disabled={'disabled' in o && o.disabled}
                onClick={() => setValue(o.key)}
                className={cn('rounded-card border px-4 py-3 disabled:opacity-60', active ? 'border-ff-brand-500 bg-ff-ai-50 hover:bg-ff-ai-50' : 'border-line bg-surface')}
              >
                <RadioDot active={active} />
                <span className="size-9 shrink-0 rounded-full bg-muted" aria-hidden />
                <span className="min-w-0 flex-1">
                  <span className="block text-body-md font-medium text-primary">{o.name}</span>
                  <span className="block text-caption text-secondary">{o.detail}</span>
                  <span className="block text-caption text-tertiary">{o.meta}</span>
                </span>
                {o.tag === 'bestFit' && <Badge tone="lime">{t('operations.modals.reassign.bestFit')}</Badge>}
                {o.tag === 'current' && <Badge tone="neutral">{t('operations.modals.reassign.current')}</Badge>}
                {o.tag === 'notReady' && <Badge tone="warning">{t('operations.modals.reassign.notReady')}</Badge>}
              </PressableRow>
            )
          })}
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t('operations.modals.reassign.starts')}>
            <TextField defaultValue={t('operations.modals.reassign.startsValue')} />
          </Field>
          <Field label={t('operations.modals.reassign.reason')}>
            <TextField defaultValue={t('operations.modals.reassign.reasonValue')} />
          </Field>
        </div>
        <p className="flex items-start gap-2 text-caption text-secondary">
          <Icon name="ai" size={14} className="mt-0.5 text-ff-brand-500" />
          {t('operations.modals.reassign.note')}
        </p>
      </Body>
    </Modal>
  )
}

/* ---------- Route: edit stops ---------- */

export function EditStopsFlow({ open, onOpenChange }: FlowProps) {
  const { t } = useTranslation()
  const { toast } = useToast()
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={agentTitle(t('operations.agents.route'), t('operations.modals.editStops.title'))}
      description={t('operations.modals.editStops.lede')}
      size="lg"
      footer={
        <>
          <FooterNote icon="send">{t('operations.modals.editStops.note')}</FooterNote>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button
            variant="primary"
            onClick={() => {
              toast({ title: t('operations.modals.editStops.save') })
              onOpenChange(false)
            }}
          >
            {t('operations.modals.editStops.save')}
          </Button>
        </>
      }
    >
      <Body>
        <p className="flex items-center gap-2 rounded-md bg-ff-warning-50 px-3 py-2.5 text-body-sm text-ff-warning-700">
          <Icon name="alert" size={14} />
          {t('operations.modals.editStops.warning')}
        </p>
        <ol className="flex flex-col gap-1.5">
          {ROUTE_STOPS_EDIT.map((s) => {
            const selected = s.num === 4
            return (
              <li
                key={s.num}
                className={cn('flex items-center gap-3 rounded-md border px-3 py-2.5', selected ? 'border-ff-brand-500 bg-surface shadow' : 'border-line bg-surface')}
              >
                <IconButton
                  icon="swap"
                  label={t('operations.modals.editStops.move', { name: s.name })}
                  className={cn('size-7 border-0 bg-transparent', selected && 'text-ff-brand-500')}
                />
                <span className="inline-flex size-6 items-center justify-center rounded-full bg-muted text-caption font-semibold text-primary">{s.num}</span>
                <span className="min-w-0 flex-1 truncate text-body-md font-medium text-primary">{s.name}</span>
                {'early' in s && s.early && <Badge tone="warning" icon="alert">{t('operations.modals.editStops.early')}</Badge>}
                <span className="w-28 text-end text-body-sm tabular text-secondary">{s.window}</span>
                <span className="w-20 text-end text-body-sm font-medium tabular text-primary">{s.eta}</span>
              </li>
            )
          })}
        </ol>
      </Body>
    </Modal>
  )
}

/* ---------- Exception: resolve ---------- */

export function ResolveExceptionFlow({ open, onOpenChange }: FlowProps) {
  const { t } = useTranslation()
  const { toast } = useToast()
  const causes = ['customerClosed', 'wrongAddress', 'driverLate', 'weather', 'other'] as const
  const [cause, setCause] = useState<(typeof causes)[number]>('customerClosed')
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={agentTitle(t('operations.agents.exception'), t('operations.modals.resolve.title'))}
      description={t('operations.modals.resolve.lede')}
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button
            variant="dark"
            onClick={() => {
              toast({ title: t('operations.modals.resolve.confirm') })
              onOpenChange(false)
            }}
          >
            {t('operations.modals.resolve.confirm')}
          </Button>
        </>
      }
    >
      <Body>
        <div className="grid grid-cols-2 gap-3">
          <Field label={t('operations.modals.resolve.outcome')}>
            <div className="flex h-10 items-center gap-2 rounded-md border border-strong bg-surface px-3 text-body-md text-primary">
              <Icon name="checkCircle" size={14} className="text-ff-success-500" />
              {t('operations.modals.resolve.outcomeValue')}
            </div>
          </Field>
          <Field label={t('operations.modals.resolve.cost')}>
            <TextField defaultValue="$180" />
          </Field>
        </div>
        <div>
          <div className="mb-2 text-body-sm font-medium text-primary">{t('operations.modals.resolve.rootCause')}</div>
          <SegmentedControl
            label={t('operations.modals.resolve.rootCause')}
            value={cause}
            onValueChange={setCause}
            options={causes.map((c) => ({ value: c, label: t(`operations.modals.resolve.causes.${c}`) }))}
          />
        </div>
        <div className="rounded-md bg-ff-ai-50 p-3 text-body-md text-primary">{t('operations.modals.resolve.summary')}</div>
        <Checkbox label={t('operations.modals.resolve.bill')} defaultChecked />
        <AgentCard className="p-4">
          <AgentTag>{t('operations.modals.resolve.prevent')}</AgentTag>
          <p className="mt-2 text-body-sm text-primary">{t('operations.modals.resolve.preventText')}</p>
          <Button size="sm" variant="secondary" icon="plus" className="mt-3">{t('operations.modals.resolve.createRule')}</Button>
        </AgentCard>
      </Body>
    </Modal>
  )
}

/* ---------- Exceptions: log one ---------- */

export function LogExceptionFlow({ open, onOpenChange }: FlowProps) {
  const { t } = useTranslation()
  const { toast } = useToast()
  const types = ['delay', 'temperature', 'damage', 'shortage', 'breakdown'] as const
  const [type, setType] = useState<(typeof types)[number]>('temperature')
  const [severity, setSeverity] = useState<'low' | 'medium' | 'high'>('high')
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={agentTitle(t('operations.agents.exception'), t('operations.modals.log.title'))}
      description={t('operations.modals.log.lede')}
      size="md"
      footer={
        <>
          <FooterNote icon="shield">{t('operations.modals.log.note')}</FooterNote>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button
            variant="primary"
            onClick={() => {
              toast({ title: t('operations.modals.log.confirm') })
              onOpenChange(false)
            }}
          >
            {t('operations.modals.log.confirm')}
          </Button>
        </>
      }
    >
      <Body>
        <div className="grid grid-cols-[1fr_auto] gap-3">
          <Field label={t('operations.modals.log.shipment')}>
            <div className="flex h-10 items-center gap-2 rounded-md border border-strong bg-surface px-3 text-body-md text-primary">
              <Icon name="package" size={14} className="text-ff-brand-500" />
              SF-48291 · Acme Retail
            </div>
          </Field>
          <div>
            <div className="mb-1.5 text-body-sm font-medium text-primary">{t('operations.modals.log.severity')}</div>
            <SegmentedControl
              label={t('operations.modals.log.severity')}
              value={severity}
              onValueChange={setSeverity}
              options={[
                { value: 'low', label: t('operations.severity.low') },
                { value: 'medium', label: t('operations.severity.medium') },
                { value: 'high', label: t('operations.severity.high') },
              ]}
            />
          </div>
        </div>
        <div>
          <div className="mb-2 text-body-sm font-medium text-primary">{t('operations.modals.log.type')}</div>
          <SegmentedControl
            label={t('operations.modals.log.type')}
            value={type}
            onValueChange={setType}
            options={types.map((k) => ({ value: k, label: t(`operations.modals.log.types.${k}`) }))}
          />
        </div>
        <Field label={t('operations.modals.log.what')}>
          <Textarea defaultValue={t('operations.modals.log.sample')} rows={3} className="resize-none" />
        </Field>
        <AgentCard className="p-4">
          <div className="flex items-center justify-between">
            <AgentTag>{t('operations.modals.log.alsoDo')}</AgentTag>
            <span className="text-caption text-ff-brand-600">{t('operations.modals.log.why')}</span>
          </div>
          <div className="mt-3 flex flex-col gap-3">
            {(['bookTech', 'holdDock'] as const).map((k) => (
              <Checkbox key={k} label={t(`operations.modals.log.${k}`)} defaultChecked />
            ))}
            <Checkbox label={t('operations.modals.log.sendUpdate')} />
          </div>
        </AgentCard>
      </Body>
    </Modal>
  )
}

/* ---------- Exceptions: rules ---------- */

export function ExceptionRulesFlow({ open, onOpenChange }: FlowProps) {
  const { t } = useTranslation()
  const { toast } = useToast()
  const [tab, setTab] = useState<'active' | 'suggested' | 'off'>('active')
  const rules = tab === 'active' ? EXCEPTION_RULES : []
  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      title={agentTitle(t('operations.agents.exception'), t('operations.modals.rules.title'))}
      description={t('operations.modals.rules.lede')}
      size="lg"
      footer={
        <>
          <FooterNote icon="shield">{t('operations.modals.rules.note')}</FooterNote>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button
            variant="primary"
            onClick={() => {
              toast({ title: t('operations.modals.rules.save') })
              onOpenChange(false)
            }}
          >
            {t('operations.modals.rules.save')}
          </Button>
        </>
      }
    >
      <Body>
        <SegmentedControl
          label={t('operations.modals.rules.title')}
          value={tab}
          onValueChange={setTab}
          className="self-start"
          options={[
            { value: 'active', label: t('operations.modals.rules.tabs.active', { count: 6 }) },
            { value: 'suggested', label: t('operations.modals.rules.tabs.suggested', { count: 1 }) },
            { value: 'off', label: t('operations.modals.rules.tabs.off', { count: 2 }) },
          ]}
        />
        <ul className="divide-y divide-line rounded-card border border-line">
          {rules.map((r) => (
            <li key={r.key} className="flex items-center gap-4 px-4 py-3.5">
              <span className="size-8 shrink-0 rounded-md bg-subtle" aria-hidden />
              <div className="min-w-0 flex-1">
                <div className="text-caption text-tertiary"><span className="uppercase tracking-wide">{t('operations.modals.rules.when')}</span> <span className="text-body-md font-medium text-primary normal-case">{t(`operations.rules.${r.key}.when`)}</span></div>
                <div className="mt-0.5 text-caption text-tertiary"><span className="uppercase tracking-wide">{t('operations.modals.rules.then')}</span> <span className="text-body-sm text-secondary">{t(`operations.rules.${r.key}.then`)}</span></div>
              </div>
              <Badge tone={r.mode === 'askFirst' ? 'ai' : r.mode === 'automatic' ? 'success' : 'neutral'}>{t(`operations.rules.mode.${r.mode}`)}</Badge>
              <Switch defaultChecked={r.on} label={t(`operations.rules.${r.key}.when`)} />
            </li>
          ))}
          {tab !== 'active' && <li className="px-4 py-6 text-center text-body-sm text-secondary">{t('operations.modals.rules.empty')}</li>}
        </ul>
      </Body>
    </Modal>
  )
}
