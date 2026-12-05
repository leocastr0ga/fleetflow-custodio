import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Dialog } from '../ui/Dialog'
import { Button } from '../ui/Button'
import { Checkbox } from '../ui/Checkbox'
import { Switch } from '../ui/Switch'
import { TextField } from '../ui/TextField'
import { AgentTag, Chip, Segmented } from './primitives'
import { cn } from '../../lib/cn'
import {
  ASSIGN_LOADS,
  AUTO_ASSIGN,
  EXCEPTION_RULES,
  REASSIGN_OPTIONS,
  ROUTE_STOPS_EDIT,
} from '../../data/operations'
import { Icon } from '../icons/Icon'

type ModalProps = { open: boolean; onOpenChange: (open: boolean) => void }

/** Shared dialog body wrapper: agent tag, title, lede. */
function AgentDialog({
  open,
  onOpenChange,
  agent,
  title,
  lede,
  footer,
  size = 'md',
  children,
}: ModalProps & { agent?: string; title: string; lede?: ReactNode; footer?: ReactNode; size?: 'sm' | 'md' | 'lg'; children: ReactNode }) {
  return (
    <Dialog
      open={open}
      onOpenChange={onOpenChange}
      size={size}
      title={
        <span className="flex flex-col gap-3">
          {agent && <span className="self-start"><AgentTag>{agent}</AgentTag></span>}
          <span>{title}</span>
        </span>
      }
      description={lede}
      footer={footer}
    >
      <div className="flex flex-col gap-4 pb-3">{children}</div>
    </Dialog>
  )
}

/* ---------- Shipment: approve a route change ---------- */

export function ApproveRerouteModal({ open, onOpenChange }: ModalProps) {
  const { t } = useTranslation()
  return (
    <AgentDialog
      open={open}
      onOpenChange={onOpenChange}
      agent={t('operations.agents.route')}
      title={t('operations.modals.reroute.title')}
      lede={t('operations.modals.reroute.lede')}
      size="md"
      footer={
        <>
          <Button variant="secondary" icon="close" className="text-ff-danger-700">{t('operations.modals.reroute.reject')}</Button>
          <Button variant="secondary">{t('operations.modals.reroute.review')}</Button>
          <Button variant="dark" icon="check">{t('operations.modals.reroute.approve')}</Button>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-card border border-line bg-surface p-4">
          <div className="text-overline uppercase text-tertiary">{t('operations.modals.reroute.current')}</div>
          <div className="mt-2 text-metric-md tabular text-primary">3:49 PM <span className="text-body-sm text-tertiary">81.0 mi</span></div>
          <Chip tone="danger" className="mt-2">{t('operations.modals.reroute.missesWindow')}</Chip>
        </div>
        <div className="rounded-card border-2 border-ff-brand-500 bg-surface p-4">
          <div className="text-overline uppercase text-tertiary">{t('operations.modals.reroute.proposed')}</div>
          <div className="mt-2 text-metric-md tabular text-primary">3:18 PM <span className="text-body-sm text-tertiary">85.2 mi</span></div>
          <Chip tone="lime" className="mt-2">{t('operations.modals.reroute.insideWindow')}</Chip>
        </div>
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
    </AgentDialog>
  )
}

/* ---------- Dispatch: auto-assign ---------- */

export function AutoAssignModal({ open, onOpenChange }: ModalProps) {
  const { t } = useTranslation()
  const [checked, setChecked] = useState<Record<string, boolean>>(() => Object.fromEntries(AUTO_ASSIGN.map((r) => [r.id, r.checked])))
  const count = Object.values(checked).filter(Boolean).length
  return (
    <AgentDialog
      open={open}
      onOpenChange={onOpenChange}
      agent={t('operations.agents.dispatch')}
      title={t('operations.modals.autoAssign.title')}
      lede={t('operations.modals.autoAssign.lede')}
      size="lg"
      footer={
        <>
          <span className="me-auto inline-flex items-center gap-2 text-caption text-secondary"><Icon name="shield" size={12} />{t('operations.modals.autoAssign.audit')}</span>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button variant="primary" disabled={count === 0}>{t('operations.modals.autoAssign.assign', { count })}</Button>
        </>
      }
    >
      <div className="grid grid-cols-3 gap-3">
        {(['loads', 'drivers', 'emptyMiles'] as const).map((k) => (
          <div key={k} className="rounded-card bg-subtle p-4">
            <div className="text-overline uppercase text-tertiary">{t(`operations.modals.autoAssign.stats.${k}.label`)}</div>
            <div className="mt-1 text-metric-md tabular text-primary">{t(`operations.modals.autoAssign.stats.${k}.value`)}</div>
            <div className="text-caption text-secondary">{t(`operations.modals.autoAssign.stats.${k}.sub`)}</div>
          </div>
        ))}
      </div>
      <div className="overflow-hidden rounded-card border border-line">
        <table className="w-full text-start text-body-sm">
          <thead>
            <tr className="border-b border-line text-overline uppercase text-tertiary">
              <th className="px-3 py-2.5 text-start font-medium" aria-label={t('operations.modals.autoAssign.cols.select')} />
              <th className="px-3 py-2.5 text-start font-medium">{t('operations.modals.autoAssign.cols.load')}</th>
              <th className="px-3 py-2.5 text-start font-medium">{t('operations.modals.autoAssign.cols.driver')}</th>
              <th className="px-3 py-2.5 text-start font-medium">{t('operations.modals.autoAssign.cols.why')}</th>
              <th className="px-3 py-2.5 text-end font-medium">{t('operations.modals.autoAssign.cols.fit')}</th>
            </tr>
          </thead>
          <tbody>
            {AUTO_ASSIGN.map((r) => (
              <tr key={r.id} className="border-b border-line last:border-b-0">
                <td className="px-3 py-3">
                  {'blocked' in r && r.blocked ? (
                    <span className="size-4 rounded-xs border border-strong bg-surface" />
                  ) : (
                    <Checkbox label={r.id} checked={checked[r.id]} onCheckedChange={(v) => setChecked((c) => ({ ...c, [r.id]: v }))} />
                  )}
                </td>
                <td className="px-3 py-3">
                  <div className="font-medium text-primary">{r.id}</div>
                  <div className="text-caption text-tertiary">{r.lane}</div>
                </td>
                <td className="px-3 py-3 font-medium text-primary">{r.driver}</td>
                <td className="px-3 py-3 text-secondary">
                  {'blocked' in r && r.blocked ? (
                    <span className="inline-flex items-center gap-1.5 text-ff-warning-700"><Icon name="alert" size={12} />{t('operations.modals.autoAssign.dockFirst')}</span>
                  ) : (
                    r.why
                  )}
                </td>
                <td className="px-3 py-3 text-end">
                  {'blocked' in r && r.blocked ? (
                    <span className="font-medium text-ff-brand-600">{t('operations.modals.autoAssign.book')}</span>
                  ) : (
                    <Chip tone="success" className="tabular">{r.fit}%</Chip>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AgentDialog>
  )
}

/* ---------- Dispatch: assign next load to a driver ---------- */

export function AssignLoadModal({ open, onOpenChange }: ModalProps) {
  const { t } = useTranslation()
  const [value, setValue] = useState<string>('SF-49436')
  return (
    <AgentDialog
      open={open}
      onOpenChange={onOpenChange}
      agent={t('operations.agents.dispatch')}
      title={t('operations.modals.assignLoad.title')}
      lede={t('operations.modals.assignLoad.lede')}
      footer={
        <>
          <span className="me-auto inline-flex items-center gap-2 text-caption text-secondary"><Icon name="shield" size={12} />{t('operations.modals.assignLoad.note')}</span>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button variant="primary">{t('operations.modals.assignLoad.assign', { id: value })}</Button>
        </>
      }
    >
      <label className="flex h-10 items-center gap-2 rounded-full bg-subtle px-4 text-body-md text-secondary">
        <Icon name="search" size={14} />
        <input className="min-w-0 flex-1 bg-transparent text-primary outline-none placeholder:text-tertiary" placeholder={t('operations.modals.assignLoad.search')} />
      </label>
      <div role="radiogroup" aria-label={t('operations.modals.assignLoad.title')} className="flex flex-col gap-2">
        {ASSIGN_LOADS.map((l) => {
          const active = value === l.id
          const disabled = 'over' in l && l.over
          return (
            <button
              key={l.id}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={disabled}
              onClick={() => setValue(l.id)}
              className={cn(
                'focus-ring flex items-center gap-3 rounded-card border px-4 py-3.5 text-start transition-colors',
                active ? 'border-ff-brand-500 bg-ff-ai-50' : 'border-line bg-surface hover:bg-subtle',
                disabled && 'opacity-60',
              )}
            >
              <span className={cn('inline-flex size-4 shrink-0 items-center justify-center rounded-full border', active ? 'border-ff-brand-500' : 'border-strong')}>
                {active && <span className="size-2 rounded-full bg-ff-brand-500" />}
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex items-center gap-2">
                  <span className={cn('font-medium', disabled ? 'text-tertiary' : 'text-primary')}>{l.id}</span>
                  <span className={cn('text-body-sm', disabled ? 'text-tertiary' : 'text-secondary')}>{l.customer}</span>
                </span>
                <span className="mt-0.5 block text-caption text-secondary">{l.lane}</span>
                <span className={cn('mt-1 inline-flex items-center gap-1 text-caption', 'over' in l && l.over ? 'text-ff-warning-700' : 'text-ff-brand-600')}>
                  {'over' in l && l.over ? <Icon name="alert" size={12} /> : <Icon name="flash" size={12} />}
                  {l.note}
                </span>
              </span>
              {'over' in l && l.over ? (
                <Chip tone="warning">{t('operations.modals.assignLoad.overHours')}</Chip>
              ) : (
                <Chip tone={"best" in l && l.best ? "ai" : "neutral"} className="tabular">{"best" in l && l.best ? t('operations.modals.assignLoad.bestFit', { fit: l.fit }) : `${l.fit}%`}</Chip>
              )}
            </button>
          )
        })}
      </div>
    </AgentDialog>
  )
}

/* ---------- Shipment: share live tracking ---------- */

export function ShareTrackingModal({ open, onOpenChange }: ModalProps) {
  const { t } = useTranslation()
  const [copied, setCopied] = useState(false)
  return (
    <AgentDialog
      open={open}
      onOpenChange={onOpenChange}
      title={t('operations.modals.share.title')}
      lede={t('operations.modals.share.lede')}
      size="md"
      footer={
        <>
          <span className="me-auto inline-flex items-center gap-2 text-caption text-secondary"><Icon name="shield" size={12} />{t('operations.modals.share.off')}</span>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button variant="primary">{t('operations.modals.share.send', { name: 'Ethan' })}</Button>
        </>
      }
    >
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
    </AgentDialog>
  )
}

function Recipient({ name, detail, checked }: { name: string; detail: string; checked?: boolean }) {
  const [on, setOn] = useState(!!checked)
  return (
    <li className="flex items-center gap-3 px-4 py-3">
      <Checkbox label={name} checked={on} onCheckedChange={setOn} />
      <span className="size-8 shrink-0 rounded-full bg-muted" aria-hidden />
      <span className="min-w-0 flex-1">
        <span className="block text-body-md font-medium text-primary">{name}</span>
        <span className="block truncate text-caption text-secondary">{detail}</span>
      </span>
    </li>
  )
}

/* ---------- Shipment: reassign the truck ---------- */

export function ReassignDriverModal({ open, onOpenChange }: ModalProps) {
  const { t } = useTranslation()
  const [value, setValue] = useState('lauren')
  return (
    <AgentDialog
      open={open}
      onOpenChange={onOpenChange}
      agent={t('operations.agents.fleet')}
      title={t('operations.modals.reassign.title')}
      lede={t('operations.modals.reassign.lede')}
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button variant="primary">{t('operations.modals.reassign.confirm', { name: 'Lauren' })}</Button>
        </>
      }
    >
      <div className="text-body-sm font-medium text-primary">{t('operations.modals.reassign.takeOver')}</div>
      <div role="radiogroup" aria-label={t('operations.modals.reassign.takeOver')} className="flex flex-col gap-2">
        {REASSIGN_OPTIONS.map((o) => {
          const active = value === o.key
          return (
            <button
              key={o.key}
              type="button"
              role="radio"
              aria-checked={active}
              disabled={'disabled' in o && o.disabled}
              onClick={() => setValue(o.key)}
              className={cn('focus-ring flex items-center gap-3 rounded-card border px-4 py-3 text-start disabled:opacity-60', active ? 'border-ff-brand-500 bg-ff-ai-50' : 'border-line bg-surface')}
            >
              <span className={cn('inline-flex size-4 shrink-0 items-center justify-center rounded-full border', active ? 'border-ff-brand-500' : 'border-strong')}>
                {active && <span className="size-2 rounded-full bg-ff-brand-500" />}
              </span>
              <span className="size-9 shrink-0 rounded-full bg-muted" aria-hidden />
              <span className="min-w-0 flex-1">
                <span className="block text-body-md font-medium text-primary">{o.name}</span>
                <span className="block text-caption text-secondary">{o.detail}</span>
                <span className="block text-caption text-tertiary">{o.meta}</span>
              </span>
              {o.tag === 'bestFit' && <Chip tone="lime">{t('operations.modals.reassign.bestFit')}</Chip>}
              {o.tag === 'current' && <Chip tone="neutral">{t('operations.modals.reassign.current')}</Chip>}
              {o.tag === 'notReady' && <Chip tone="warning">{t('operations.modals.reassign.notReady')}</Chip>}
            </button>
          )
        })}
      </div>
      <div className="grid grid-cols-2 gap-3">
        <TextField label={t('operations.modals.reassign.starts')} defaultValue={t('operations.modals.reassign.startsValue')} />
        <TextField label={t('operations.modals.reassign.reason')} defaultValue={t('operations.modals.reassign.reasonValue')} />
      </div>
      <p className="flex items-start gap-2 text-caption text-secondary">
        <Icon name="ai" size={14} className="mt-0.5 text-ff-brand-500" />
        {t('operations.modals.reassign.note')}
      </p>
    </AgentDialog>
  )
}

/* ---------- Route: edit stops ---------- */

export function EditStopsModal({ open, onOpenChange }: ModalProps) {
  const { t } = useTranslation()
  return (
    <AgentDialog
      open={open}
      onOpenChange={onOpenChange}
      agent={t('operations.agents.route')}
      title={t('operations.modals.editStops.title')}
      lede={t('operations.modals.editStops.lede')}
      size="lg"
      footer={
        <>
          <span className="me-auto inline-flex items-center gap-2 text-caption text-secondary"><Icon name="send" size={12} />{t('operations.modals.editStops.note')}</span>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button variant="primary">{t('operations.modals.editStops.save')}</Button>
        </>
      }
    >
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
              <button type="button" aria-label={t('operations.modals.editStops.move', { name: s.name })} className="focus-ring inline-flex size-7 items-center justify-center rounded-full text-secondary hover:bg-muted">
                <Icon name="swap" size={14} className={selected ? 'text-ff-brand-500' : ''} />
              </button>
              <span className="inline-flex size-6 items-center justify-center rounded-full bg-muted text-caption font-semibold text-primary">{s.num}</span>
              <span className="min-w-0 flex-1 truncate text-body-md font-medium text-primary">{s.name}</span>
              {'early' in s && s.early && <Chip tone="warning"><Icon name="alert" size={12} />{t('operations.modals.editStops.early')}</Chip>}
              <span className="w-28 text-end text-body-sm tabular text-secondary">{s.window}</span>
              <span className="w-20 text-end text-body-sm font-medium tabular text-primary">{s.eta}</span>
            </li>
          )
        })}
      </ol>
    </AgentDialog>
  )
}

/* ---------- Exception: resolve ---------- */

export function ResolveExceptionModal({ open, onOpenChange }: ModalProps) {
  const { t } = useTranslation()
  const causes = ['customerClosed', 'wrongAddress', 'driverLate', 'weather', 'other'] as const
  const [cause, setCause] = useState<(typeof causes)[number]>('customerClosed')
  return (
    <AgentDialog
      open={open}
      onOpenChange={onOpenChange}
      agent={t('operations.agents.exception')}
      title={t('operations.modals.resolve.title')}
      lede={t('operations.modals.resolve.lede')}
      size="md"
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button variant="dark">{t('operations.modals.resolve.confirm')}</Button>
        </>
      }
    >
      <div className="grid grid-cols-2 gap-3">
        <div>
          <div className="mb-1.5 text-body-sm font-medium text-primary">{t('operations.modals.resolve.outcome')}</div>
          <div className="flex h-10 items-center gap-2 rounded-md border border-strong bg-surface px-3 text-body-md text-primary">
            <Icon name="checkCircle" size={14} className="text-ff-success-500" />
            {t('operations.modals.resolve.outcomeValue')}
          </div>
        </div>
        <TextField label={t('operations.modals.resolve.cost')} defaultValue="$180" />
      </div>
      <div>
        <div className="mb-2 text-body-sm font-medium text-primary">{t('operations.modals.resolve.rootCause')}</div>
        <div role="radiogroup" aria-label={t('operations.modals.resolve.rootCause')} className="flex flex-wrap gap-2">
          {causes.map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={cause === c}
              onClick={() => setCause(c)}
              className={cn('focus-ring inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-body-sm', cause === c ? 'border-inverse bg-inverse text-white' : 'border-strong bg-surface text-primary')}
            >
              {cause === c && <Icon name="check" size={12} />}
              {t(`operations.modals.resolve.causes.${c}`)}
            </button>
          ))}
        </div>
      </div>
      <div className="rounded-md bg-ff-ai-50 p-3 text-body-md text-primary">{t('operations.modals.resolve.summary')}</div>
      <Checkbox label={t('operations.modals.resolve.bill')} defaultChecked />
      <div className="rounded-card border border-ff-brand-100 bg-ff-ai-50 p-4">
        <AgentTag>{t('operations.modals.resolve.prevent')}</AgentTag>
        <p className="mt-2 text-body-sm text-primary">{t('operations.modals.resolve.preventText')}</p>
        <Button size="sm" variant="secondary" icon="plus" className="mt-3">{t('operations.modals.resolve.createRule')}</Button>
      </div>
    </AgentDialog>
  )
}

/* ---------- Exceptions: log one ---------- */

export function LogExceptionModal({ open, onOpenChange }: ModalProps) {
  const { t } = useTranslation()
  const types = ['delay', 'temperature', 'damage', 'shortage', 'breakdown'] as const
  const [type, setType] = useState<(typeof types)[number]>('temperature')
  const [severity, setSeverity] = useState<'low' | 'medium' | 'high'>('high')
  return (
    <AgentDialog
      open={open}
      onOpenChange={onOpenChange}
      agent={t('operations.agents.exception')}
      title={t('operations.modals.log.title')}
      lede={t('operations.modals.log.lede')}
      size="md"
      footer={
        <>
          <span className="me-auto inline-flex items-center gap-2 text-caption text-secondary"><Icon name="shield" size={12} />{t('operations.modals.log.note')}</span>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button variant="primary">{t('operations.modals.log.confirm')}</Button>
        </>
      }
    >
      <div className="grid grid-cols-[1fr_auto] gap-3">
        <div>
          <div className="mb-1.5 text-body-sm font-medium text-primary">{t('operations.modals.log.shipment')}</div>
          <div className="flex h-10 items-center gap-2 rounded-md border border-strong bg-surface px-3 text-body-md text-primary">
            <Icon name="package" size={14} className="text-ff-brand-500" />
            SF-48291 · Acme Retail
          </div>
        </div>
        <div>
          <div className="mb-1.5 text-body-sm font-medium text-primary">{t('operations.modals.log.severity')}</div>
          <Segmented
            label={t('operations.modals.log.severity')}
            value={severity}
            onChange={setSeverity}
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
        <div role="radiogroup" aria-label={t('operations.modals.log.type')} className="flex flex-wrap gap-2">
          {types.map((k) => (
            <button
              key={k}
              type="button"
              role="radio"
              aria-checked={type === k}
              onClick={() => setType(k)}
              className={cn('focus-ring inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-body-sm', type === k ? 'border-inverse bg-inverse text-white' : 'border-strong bg-surface text-primary')}
            >
              {type === k && <Icon name="check" size={12} />}
              {t(`operations.modals.log.types.${k}`)}
            </button>
          ))}
        </div>
      </div>
      <div>
        <div className="mb-1.5 text-body-sm font-medium text-primary">{t('operations.modals.log.what')}</div>
        <textarea
          defaultValue={t('operations.modals.log.sample')}
          rows={3}
          className="focus-ring w-full resize-none rounded-md border border-strong bg-surface p-3 text-body-md text-primary"
        />
      </div>
      <div className="rounded-card border border-ff-brand-100 bg-ff-ai-50 p-4">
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
      </div>
    </AgentDialog>
  )
}

/* ---------- Exceptions: rules ---------- */

export function ExceptionRulesModal({ open, onOpenChange }: ModalProps) {
  const { t } = useTranslation()
  const [tab, setTab] = useState<'active' | 'suggested' | 'off'>('active')
  const rules = tab === 'active' ? EXCEPTION_RULES : []
  return (
    <AgentDialog
      open={open}
      onOpenChange={onOpenChange}
      agent={t('operations.agents.exception')}
      title={t('operations.modals.rules.title')}
      lede={t('operations.modals.rules.lede')}
      size="lg"
      footer={
        <>
          <span className="me-auto inline-flex items-center gap-2 text-caption text-secondary"><Icon name="shield" size={12} />{t('operations.modals.rules.note')}</span>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('operations.common.cancel')}</Button>
          <Button variant="primary">{t('operations.modals.rules.save')}</Button>
        </>
      }
    >
      <Segmented
        label={t('operations.modals.rules.title')}
        value={tab}
        onChange={setTab}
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
            <Chip tone={r.mode === 'askFirst' ? 'ai' : r.mode === 'automatic' ? 'success' : 'neutral'}>{t(`operations.rules.mode.${r.mode}`)}</Chip>
            <Switch defaultChecked={r.on} label={t(`operations.rules.${r.key}.when`)} />
          </li>
        ))}
        {tab !== 'active' && <li className="px-4 py-6 text-center text-body-sm text-secondary">{t('operations.modals.rules.empty')}</li>}
      </ul>
    </AgentDialog>
  )
}

