import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Button, IconButton } from '../ui/Button'
import { Avatar } from '../ui/Avatar'
import { EmptyState } from '../ui/EmptyState'
import { Switch } from '../ui/Switch'
import { Icon } from '../icons/Icon'
import { AgentCard, AgentLabel, AgentMark, Chip, FieldShell, FieldText, NetDialog, Segmented } from './primitives'
import { ACME, THREADS, THREAD_MESSAGES, THREAD_SUGGESTIONS, type Thread } from '../../data/network'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { cn } from '../../lib/cn'

type Kind = Thread['kind']

export function InboxView({ threadId }: { threadId: string }) {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')
  const [kind, setKind] = useState<Kind>('customers')
  const thread = THREADS.find((x) => x.id === threadId) ?? THREADS[1]
  const list = THREADS.filter((x) => x.kind === kind)
  const isAcme = thread.id === 'acme-retail'
  const messages = isAcme ? THREAD_MESSAGES : [{ id: 'x', from: 'them' as const, time: thread.when, text: thread.preview, meta: undefined }]

  return (
    <>
      <header className="mb-7 flex flex-wrap items-start justify-between gap-x-4 gap-y-4">
        <div>
          <div className="text-overline uppercase text-tertiary">{t('network.communication.crumb')}</div>
          <h1 className="mt-1 text-h1 text-primary md:text-display-lg">{t('network.communication.title')}</h1>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <label className="focus-ring hidden h-10 w-72 items-center gap-2 rounded-full bg-subtle px-4 text-tertiary md:flex">
            <Icon name="search" size={16} />
            <input aria-label={t('network.header.searchPlaceholder')} placeholder={t('network.header.searchPlaceholder')} className="min-w-0 flex-1 bg-transparent text-body-md text-primary outline-none placeholder:text-tertiary" />
            <kbd className="rounded-xs bg-surface px-1.5 py-0.5 text-caption text-tertiary">⌘K</kbd>
          </label>
          <Button variant="secondary" icon="fileText" onClick={() => modal.open('templates')}>{t('network.communication.templatesButton')}</Button>
          <Button variant="primary" icon="edit" onClick={() => modal.open('new-message')}>{t('network.communication.newMessage')}</Button>
        </div>
      </header>

      <div className="grid gap-5 xl:grid-cols-[360px_minmax(0,1fr)_300px]">
        <section className="flex min-w-0 flex-col gap-3">
          <Segmented
            label={t('network.communication.showFrom')}
            value={kind}
            onChange={setKind}
            options={[
              { value: 'customers', label: t('network.communication.kinds.customers') },
              { value: 'drivers', label: t('network.communication.kinds.drivers') },
              { value: 'internal', label: t('network.communication.kinds.internal') },
              { value: 'ai', label: t('network.communication.kinds.ai', { count: 4 }) },
            ]}
          />
          {list.length === 0 ? (
            <EmptyState icon="inbox" title={t('network.communication.empty.title')} description={t('network.communication.empty.body')} />
          ) : (
            <ul className="flex flex-col gap-2">
              {list.map((x) => {
                const active = x.id === thread.id
                return (
                  <li key={x.id}>
                    <Link
                      to={`/communication/${x.id}`}
                      aria-current={active ? 'true' : undefined}
                      className={cn('focus-ring flex gap-3 rounded-card border p-3.5 transition-colors', active ? 'border-2 border-ff-brand-500 bg-surface' : 'border-line bg-surface hover:bg-subtle')}
                    >
                      <Avatar name={x.name} size={40} />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="truncate text-body-md font-medium text-primary">{x.name}</span>
                          <span className="shrink-0 text-caption text-tertiary">{x.when}</span>
                        </div>
                        <div className={'truncate text-caption text-ff-brand-500'}>{x.subject}</div>
                        <p className="mt-1 line-clamp-2 text-caption text-secondary">{x.preview}</p>
                      </div>
                    </Link>
                  </li>
                )
              })}
            </ul>
          )}
        </section>

        <section className="flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-surface">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-5 py-4">
            <div className="flex min-w-0 items-center gap-3">
              <Avatar name={thread.name} size={40} />
              <div className="min-w-0">
                <div className="truncate text-body-md font-medium text-primary">{thread.name}</div>
                <div className="truncate text-caption text-tertiary">{thread.role}</div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {isAcme && (
                <span className="inline-flex h-9 items-center gap-2 rounded-full bg-subtle px-3 text-body-sm font-medium text-primary">
                  <Icon name="package" size={14} />
                  SF-48291
                </span>
              )}
              <IconButton icon="phoneCall" label={t('network.communication.call', { name: thread.name })} className="size-9" />
              <IconButton icon="moreVertical" label={t('network.communication.more')} className="size-9" />
            </div>
          </div>

          <div className="flex min-h-[420px] flex-1 flex-col gap-4 overflow-y-auto px-5 py-6">
            <div className="text-center text-overline uppercase text-tertiary">{t('network.communication.today')}</div>
            {messages.map((m) => {
              if (m.from === 'event') {
                return (
                  <div key={m.id} className="flex justify-center">
                    <span className="inline-flex items-center gap-2 rounded-full bg-ff-ai-50 px-3 py-1.5 text-caption font-medium text-ff-brand-600">
                      <AgentMark size={16} />
                      {m.text}
                    </span>
                  </div>
                )
              }
              if (m.from === 'agent') {
                return (
                  <div key={m.id} className="flex flex-col items-end gap-1">
                    <div className="max-w-[80%] rounded-card bg-inverse px-4 py-3 text-body-md text-inverse-text">{m.text}</div>
                    <div className="flex items-center gap-2 text-caption text-tertiary">
                      <AgentMark size={14} />
                      {m.meta}
                    </div>
                  </div>
                )
              }
              return (
                <div key={m.id} className="flex flex-col items-start gap-1">
                  <div className="max-w-[80%] rounded-card bg-subtle px-4 py-3 text-body-md text-primary">{m.text}</div>
                  <span className="text-caption text-tertiary">{m.time}</span>
                </div>
              )
            })}
          </div>

          {isAcme && (
            <div className="m-4 rounded-card border border-ff-brand-200 bg-ff-ai-50 p-4">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <Chip tone="ai" className="gap-2"><AgentMark size={16} />{t('network.communication.draft.chip')}</Chip>
                <span className="flex items-center gap-2 text-caption text-secondary">
                  {t('network.communication.draft.to')}
                  <Avatar name="Sarah Mitchell" size={20} />
                  <span className="font-medium text-primary">Sarah Mitchell</span>
                </span>
              </div>
              <p className="text-body-md text-primary">{t('network.communication.draft.text')}</p>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <TonePicker />
                <div className="flex gap-2">
                  <Button variant="ghost" size="sm" icon="edit">{t('common.edit')}</Button>
                  <Button variant="secondary" size="sm" icon="refresh">{t('network.communication.draft.regenerate')}</Button>
                  <Button variant="dark" size="sm" icon="send">{t('common.send')}</Button>
                </div>
              </div>
            </div>
          )}
        </section>

        {isAcme && (
          <aside className="flex min-w-0 flex-col gap-4">
            <div>
              <div className="mb-2 text-overline uppercase text-tertiary">{t('network.communication.side.shipment')}</div>
              <div className="rounded-card bg-subtle p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-body-md font-medium text-primary">SF-48291</span>
                  <Chip tone="warn" icon="alert">{t('network.drivers.detail.atRisk')}</Chip>
                </div>
                <div className="mt-3 flex items-center gap-3">
                  <span className="inline-flex size-8 items-center justify-center rounded-md bg-ff-brand-500 text-white"><Icon name="package" size={14} /></span>
                  <div className="min-w-0">
                    <div className="text-body-sm font-medium text-primary">Acme Retail</div>
                    <div className="text-caption text-tertiary">{t('network.communication.side.pallets', { count: 14 })}</div>
                  </div>
                </div>
                <ol className="relative mt-4 flex flex-col gap-3 ps-5 text-body-sm">
                  <li className="relative flex justify-between gap-3 text-primary">
                    <span className="absolute -start-5 top-1.5 size-2 rounded-full bg-inverse" />
                    Oakland, CA <span className="tabular text-secondary">9:14 AM</span>
                  </li>
                  <li className="relative flex justify-between gap-3 text-primary">
                    <span className="absolute -start-5 top-1.5 size-2 rounded-full border border-inverse bg-surface" />
                    Sacramento, CA <span className="tabular text-ff-warning-700">3:49 PM</span>
                  </li>
                </ol>
                <div className="mt-4 flex items-center justify-between gap-3 border-t border-line pt-3 text-body-sm">
                  <span className="flex items-center gap-2"><Avatar name="Marcus Johnson" size={24} />Marcus Johnson</span>
                  <Chip tone="warn" icon="gauge">{t('network.communication.side.medium')}</Chip>
                </div>
              </div>
            </div>

            <div className="rounded-card bg-subtle p-4">
              <div className="mb-2 text-overline uppercase text-tertiary">{t('network.communication.side.customer')}</div>
              <dl>
                <SideRow label={t('network.communication.side.account')}>Acme Retail · Enterprise</SideRow>
                <SideRow label={t('network.customers.detail.prefers')}>{ACME.prefers}</SideRow>
                <SideRow label={t('network.communication.side.health')}><span className="text-ff-success-700">86 / 100</span></SideRow>
                <SideRow label={t('network.communication.side.openThreads')}>2</SideRow>
              </dl>
            </div>

            <AgentCard>
              <AgentLabel>{t('network.communication.side.summary')}</AgentLabel>
              <p className="mt-3 text-body-sm text-primary">{t('network.communication.side.summaryBody')}</p>
            </AgentCard>

            <div className="flex flex-col gap-2">
              <div className="text-overline uppercase text-tertiary">{t('network.communication.side.suggested')}</div>
              {THREAD_SUGGESTIONS.map((s) => (
                <button key={s} type="button" className="focus-ring rounded-full border border-strong bg-surface px-3.5 py-2 text-start text-body-sm text-primary hover:bg-subtle">
                  {s}
                </button>
              ))}
            </div>
          </aside>
        )}
      </div>

      <NewMessageDialog open={modal.isOpen('new-message')} onOpenChange={(o) => !o && modal.close()} />
      <TemplatesDialog open={modal.isOpen('templates')} onOpenChange={(o) => !o && modal.close()} />
    </>
  )
}

function SideRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-3 border-b border-line py-2.5 last:border-b-0 text-body-sm">
      <dt className="text-secondary">{label}</dt>
      <dd className="text-end text-primary">{children}</dd>
    </div>
  )
}

function TonePicker() {
  const { t } = useTranslation()
  const [tone, setTone] = useState<'professional' | 'concise' | 'reassuring'>('professional')
  return (
    <Segmented
      size="sm"
      label={t('network.communication.draft.toneLabel')}
      value={tone}
      onChange={setTone}
      options={[
        { value: 'professional', label: t('network.communication.draft.tones.professional') },
        { value: 'concise', label: t('network.communication.draft.tones.concise') },
        { value: 'reassuring', label: t('network.communication.draft.tones.reassuring') },
      ]}
    />
  )
}

export function NewMessageDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t } = useTranslation()
  const [channel, setChannel] = useState<'email' | 'sms'>('email')
  return (
    <NetDialog
      open={open}
      onOpenChange={onOpenChange}
      label={t('network.communication.newMessage')}
      eyebrow={
        <span className="inline-flex items-center gap-2 rounded-full bg-ff-ai-50 px-2.5 py-1 text-caption font-medium text-ff-brand-600">
          <AgentMark size={16} />
          {t('network.customers.agent.name')}
        </span>
      }
      title={t('network.communication.newMessage')}
      description={t('network.communication.newMessageDescription')}
      footerNote={
        <>
          <Icon name="shield" size={14} />
          {t('network.communication.newMessageNote')}
        </>
      }
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('common.cancel')}</Button>
          <Button variant="primary" onClick={() => onOpenChange(false)}>{channel === 'email' ? t('network.communication.sendEmail') : t('network.communication.sendSms')}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <span className="text-caption text-secondary">{t('network.communication.fields.to')}</span>
          <div className="flex flex-wrap items-center gap-2 rounded-md border border-strong bg-surface px-2.5 py-2">
            <span className="inline-flex h-7 items-center gap-2 rounded-full bg-subtle ps-1 pe-2 text-body-sm text-primary">
              <Avatar name="Rachel Adams" size={22} />
              Rachel Adams · Vertex Commerce
              <button type="button" aria-label={t('common.remove')} className="focus-ring inline-flex size-5 items-center justify-center rounded-full text-secondary hover:bg-muted"><Icon name="close" size={12} /></button>
            </span>
            <input aria-label={t('network.communication.fields.addPeople')} placeholder={t('network.communication.fields.addPeople')} className="min-w-24 flex-1 bg-transparent text-body-md text-primary outline-none placeholder:text-tertiary" />
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-[200px_minmax(0,1fr)]">
          <div className="flex flex-col gap-1.5">
            <span className="text-caption text-secondary">{t('network.communication.fields.channel')}</span>
            <Segmented label={t('network.communication.fields.channel')} value={channel} onChange={setChannel} options={[{ value: 'email', label: t('network.communication.channels.email') }, { value: 'sms', label: t('network.communication.channels.sms') }]} />
          </div>
          <FieldShell label={t('network.communication.fields.about')} tone="plain">
            <Icon name="package" size={14} className="text-secondary" />
            <span className="truncate text-body-md text-primary">SF-49412 · Mon, Oct 5</span>
          </FieldShell>
        </div>

        <FieldText label={t('network.communication.fields.subject')} value="SF-49412 booked for Monday, Oct 5" tone="ai" />

        <div className="flex flex-col gap-1.5">
          <label htmlFor="new-message-body" className="text-caption text-secondary">{t('network.communication.fields.message')}</label>
          <textarea
            id="new-message-body"
            defaultValue={t('network.communication.sample.body')}
            rows={6}
            className="focus-ring rounded-md border border-ff-brand-200 bg-ff-ai-50 p-3 text-body-md text-primary outline-none"
          />
        </div>
      </div>
    </NetDialog>
  )
}

const TEMPLATES = [
  { key: 'eta', sent: 412, auto: true, asks: false, body: 'Hi {first name}, {shipment} is on the way. New ETA {eta}, inside your {window} window. Track it live: {link}' },
  { key: 'delay', sent: 38, auto: false, asks: true, body: 'Hi {first name}, {shipment} is running late. New ETA {eta}. Reply if the window no longer works.' },
  { key: 'delivery', sent: 266, auto: true, asks: false, body: 'Hi {first name}, {shipment} was delivered at {time}. Proof of delivery: {link}' },
  { key: 'dock', sent: 21, auto: false, asks: false, body: 'Hi {first name}, we would like to book a dock slot for {shipment} on {date}.' },
  { key: 'invoice', sent: 9, auto: false, asks: false, body: 'Hi {first name}, invoice {invoice} is due on {date}. Pay here: {link}' },
  { key: 'exception', sent: 6, auto: false, asks: true, body: 'Hi {first name}, we are sorry about the issue with {shipment}. {eta}' },
] as const

export function TemplatesDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t } = useTranslation()
  const [sel, setSel] = useState<(typeof TEMPLATES)[number]['key']>('eta')
  const [channel, setChannel] = useState<'sms' | 'email'>('sms')
  const [auto, setAuto] = useState(true)
  const tpl = TEMPLATES.find((x) => x.key === sel) ?? TEMPLATES[0]
  const body = t(`network.communication.templates.items.${tpl.key}.body`, { defaultValue: tpl.body })
  const vars = ['first name', 'shipment', 'eta', 'window', 'link', 'driver']

  return (
    <NetDialog
      open={open}
      onOpenChange={onOpenChange}
      size="xl"
      label={t('network.communication.templates.title')}
      eyebrow={<span className="inline-flex items-center gap-2 rounded-full bg-ff-ai-50 px-2.5 py-1 text-caption font-medium text-ff-brand-600"><AgentMark size={16} />{t('network.customers.agent.name')}</span>}
      title={t('network.communication.templates.title')}
      description={t('network.communication.templates.description')}
      footerNote={<><Icon name="shield" size={14} />{t('network.communication.templates.footnote')}</>}
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('common.cancel')}</Button>
          <Button variant="primary" onClick={() => onOpenChange(false)}>{t('network.communication.templates.save')}</Button>
        </>
      }
    >
      <div className="grid gap-5 md:grid-cols-[240px_minmax(0,1fr)]">
        <ul className="flex flex-col gap-1 rounded-card bg-subtle p-2">
          {TEMPLATES.map((x) => {
            const active = x.key === sel
            return (
              <li key={x.key}>
                <button type="button" aria-pressed={active} onClick={() => setSel(x.key)} className={cn('focus-ring flex w-full items-center justify-between gap-2 rounded-md px-3 py-2.5 text-start', active ? 'bg-surface shadow-drop-sm' : 'hover:bg-muted')}>
                  <span className="min-w-0">
                    <span className="block truncate text-body-sm font-medium text-primary">{t(`network.communication.templates.items.${x.key}.name`)}</span>
                    <span className="block text-caption text-secondary">{x.asks ? t('network.communication.templates.asksFirst', { count: x.sent }) : t('network.communication.templates.sent', { count: x.sent })}</span>
                  </span>
                  {x.auto && <Chip tone="ok">{t('network.communication.templates.auto')}</Chip>}
                </button>
              </li>
            )
          })}
          <li>
            <button type="button" className="focus-ring flex w-full items-center gap-2 rounded-md px-3 py-2.5 text-body-sm font-medium text-ff-brand-500 hover:bg-muted">
              <Icon name="plus" size={14} />
              {t('network.communication.templates.new')}
            </button>
          </li>
        </ul>

        <div className="flex min-w-0 flex-col gap-4">
          <div className="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto]">
            <FieldText label={t('network.communication.templates.name')} value={t(`network.communication.templates.items.${tpl.key}.name`)} tone="readonly" />
            <div className="flex flex-col gap-1.5">
              <span className="text-caption text-secondary">{t('network.communication.fields.channel')}</span>
              <Segmented label={t('network.communication.fields.channel')} value={channel} onChange={setChannel} options={[{ value: 'sms', label: 'SMS' }, { value: 'email', label: t('network.communication.channels.email') }]} />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="template-body" className="text-caption text-secondary">{t('network.communication.templates.message')}</label>
            <textarea id="template-body" key={tpl.key} defaultValue={body} rows={3} className="focus-ring rounded-md border border-strong bg-surface p-3 text-body-md text-primary outline-none" />
            <div className="flex flex-wrap items-center justify-between gap-2 text-caption text-secondary">
              <span className="tabular">{t('network.communication.templates.count', { count: body.length })}</span>
              <div className="flex flex-wrap gap-1.5">
                {vars.map((v) => (
                  <span key={v} className="rounded-full bg-ff-ai-50 px-2 py-0.5 text-caption text-ff-brand-600">{`{${v}}`}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-md bg-subtle p-4">
            <div className="mb-2 text-overline uppercase text-tertiary">{t('network.communication.templates.preview')}</div>
            <p className="text-body-sm text-primary">{body.replace('{first name}', 'Ethan').replace('{shipment}', 'SF-48291').replace('{eta}', '3:18 PM').replace('{window}', '3:00 to 3:30 PM').replace('{link}', 'track.westbayfreight.com/s/48291').replace('{time}', '2:10 PM').replace('{date}', 'Mon, Oct 5').replace('{invoice}', 'INV-20931')}</p>
          </div>

          <label className="flex items-start justify-between gap-4">
            <span>
              <span className="block text-body-sm font-medium text-primary">{t('network.communication.templates.autoLabel')}</span>
              <span className="block text-caption text-secondary">{t('network.communication.templates.autoNote')}</span>
            </span>
            <Switch checked={auto} onCheckedChange={setAuto} label={t('network.communication.templates.autoLabel')} />
          </label>
        </div>
      </div>
    </NetDialog>
  )
}
