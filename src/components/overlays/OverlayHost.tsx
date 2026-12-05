import { useEffect, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { Icon } from '../icons/Icon'
import { Button, IconButton } from '../ui/Button'
import { Modal } from '../ui/Modal'
import { AiOrb } from '../ui/AgentCard'
import { Avatar } from '../ui/Avatar'
import { StatusBadge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { SegmentedControl, Toggle } from '../ui/Controls'
import { PressableRow } from '../ui/PressableRow'
import { TextField } from '../ui/TextField'
import { UserAvatar } from '../shell/brand'
import { cn } from '../../lib/cn'
import { setLanguage } from '../../i18n'
import { useScreenState } from '../../hooks/useScreenState'

/**
 * Global overlays, opened by ?overlay=<name> (search, notifications, assistant, profile) and by
 * their header/rail triggers. Every overlay renders through the kit Modal.
 */
export function OverlayHost() {
  const overlay = useOverlayParam('overlay')
  const navigate = useNavigate()

  // Command palette shortcut: Cmd/Ctrl+K opens global search from any screen.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        overlay.open('search')
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const current = overlay.value
  const close = () => overlay.close()
  const go = (to: string) => {
    overlay.close()
    navigate(to)
  }

  const { t } = useTranslation()
  const onOpenChange = (o: boolean) => {
    if (!o) close()
  }

  return (
    <>
      <Modal open={current === 'search'} onOpenChange={onOpenChange} size="lg" title={t('overlay.searchLabel', 'Search FleetFlow')} footer={<SearchKeys />}>
        <SearchFlow onNavigate={go} />
      </Modal>
      <Modal open={current === 'notifications'} onOpenChange={onOpenChange} placement="end" title="Notifications" description="12 unread · 3 need your approval">
        <NotificationsFlow />
      </Modal>
      <Modal
        open={current === 'assistant'}
        onOpenChange={onOpenChange}
        placement="end"
        label="FleetFlow AI"
        title={<span className="flex items-center gap-3"><AiOrb size={40} />FleetFlow AI</span>}
        description="6 agents · sees what you see"
        footer={<AssistantComposer />}
      >
        <AssistantFlow />
      </Modal>
      <Modal open={current === 'profile'} onOpenChange={onOpenChange} placement="top-end" title="Account">
        <AccountFlow onClose={close} />
      </Modal>
    </>
  )
}

/* ---------- Global search (Cmd+K) ---------- */

type Hit = { id: string; group: 'shipment' | 'route' | 'document'; title: string; meta: string; to: string; badge?: ReactNode; icon?: 'package' | 'users' | 'route' | 'alert' | 'file'; avatar?: string }

const HITS: Hit[] = [
  { id: 'sf', group: 'shipment', title: 'SF-48291 · Oakland to Sacramento', meta: '14 pallets · ETA 3:49 PM · window 3:00 to 3:30 PM', to: '/shipments/SF-48291', icon: 'package', badge: <StatusBadge status="atRisk">At Risk</StatusBadge> },
  { id: 'acme', group: 'shipment', title: 'Acme Retail', meta: 'Customer · 12 active shipments · Sarah Mitchell', to: '/customers/acme-retail', icon: 'package' },
  { id: 'marcus', group: 'shipment', title: 'Marcus Johnson', meta: 'Driver · DRV-2081 · V-204 Sleeper tractor · driving', to: '/drivers/marcus-johnson', avatar: 'Marcus Johnson', badge: <StatusBadge status="driving">Driving</StatusBadge> },
  { id: 'r1042', group: 'route', title: 'I-80 E · Oakland DC to Acme Sacramento', meta: 'Route · 81 mi · I-680 detour proposed, saves 31 min', to: '/routes/R-1042', icon: 'route' },
  { id: 'ex', group: 'route', title: 'EX-2291 · Delivery likely to miss window', meta: 'Exception · Critical · owner James Whitaker', to: '/exceptions/EX-2291', icon: 'alert' },
  { id: 'bol', group: 'document', title: 'BOL_SF-48291_Acme.pdf', meta: 'Bill of lading · verified 9:16 AM · 2 more documents', to: '/documents', icon: 'file' },
]

const FILTERS = [
  { key: 'all', label: 'All', count: 8 },
  { key: 'shipment', label: 'Shipments', count: 1 },
  { key: 'customer', label: 'Customers', count: 1 },
  { key: 'driver', label: 'Drivers', count: 1 },
  { key: 'route', label: 'Routes', count: 1 },
  { key: 'exception', label: 'Exceptions', count: 1 },
  { key: 'document', label: 'Documents', count: 3 },
] as const

function SearchFlow({ onNavigate }: { onNavigate: (to: string) => void }) {
  const { t } = useTranslation()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState<string>('all')
  const forcedEmpty = useScreenState() === 'empty'
  const q = query.trim().toLowerCase()
  const hits = forcedEmpty ? [] : HITS.filter((h) => (q === '' || h.title.toLowerCase().includes(q) || h.meta.toLowerCase().includes(q)) && (filter === 'all' || h.group === filter || (filter === 'customer' && h.id === 'acme') || (filter === 'driver' && h.id === 'marcus') || (filter === 'exception' && h.id === 'ex') || (filter === 'route' && h.id === 'r1042') || (filter === 'shipment' && h.id === 'sf')))
  const groups: { key: Hit['group']; label: string }[] = [
    { key: 'shipment', label: 'Shipment · customer · driver' },
    { key: 'route', label: 'Route · exception · documents' },
    { key: 'document', label: 'Documents' },
  ]

  return (
    <div className="flex min-h-0 flex-col">
      <div className="flex items-center gap-3">
        <TextField
          autoFocus
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('header.search')}
          aria-label={t('overlay.searchLabel', 'Search FleetFlow')}
          className="min-w-0 flex-1"
        />
        <kbd className="rounded-md border border-line px-2 py-1 text-caption text-tertiary">Esc</kbd>
      </div>
      <SegmentedControl
        label="Filter results"
        value={filter}
        onValueChange={setFilter}
        className="mt-3"
        options={FILTERS.map((f) => ({ value: f.key, label: f.label, count: f.key === 'all' ? 8 : f.count }))}
      />
      <PressableRow onClick={() => undefined} className="my-3 rounded-card bg-ff-ai-50 px-4 py-3 hover:bg-ff-ai-50">
        <AiOrb size={28} />
        <span className="min-w-0 flex-1">
          <span className="block text-caption font-medium text-ff-brand-600">Ask the Operations Analyst</span>
          <span className="block text-body-md text-primary">Why is SF-48291 running 47 minutes behind plan?</span>
        </span>
        <kbd className="rounded-md border border-line bg-surface px-2 py-0.5 text-caption text-tertiary">Tab</kbd>
      </PressableRow>
      <div className="pb-2">
        {hits.length === 0 && <p className="px-5 py-8 text-center text-body-md text-secondary">{query ? `No results for “${query}”.` : 'No results.'}</p>}
        {groups.map((g) => {
          const rows = hits.filter((h) => h.group === g.key)
          if (rows.length === 0) return null
          return (
            <section key={g.key}>
              <div className="px-3 pb-1 pt-2 text-overline uppercase text-tertiary">{g.label}</div>
              <ul>
                {rows.map((h) => (
                  <li key={h.id}>
                    <PressableRow onClick={() => onNavigate(h.to)} className="px-3 py-2.5">
                      {h.avatar ? (
                        <Avatar name={h.avatar} size={32} />
                      ) : (
                        <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-md bg-muted text-primary">
                          <Icon name={h.icon ?? 'package'} size={16} />
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-body-md font-medium text-primary">{h.title}</span>
                        <span className="block truncate text-caption text-secondary">{h.meta}</span>
                      </span>
                      {h.badge}
                    </PressableRow>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </div>
  )
}

function SearchKeys() {
  return (
    <div className="flex w-full flex-wrap items-center gap-x-5 gap-y-2 text-caption text-secondary">
      <span className="inline-flex items-center gap-1.5"><kbd className="rounded border border-line bg-surface px-1.5">↑↓</kbd>Navigate</span>
      <span className="inline-flex items-center gap-1.5"><kbd className="rounded border border-line bg-surface px-1.5">Enter</kbd>Open</span>
      <span className="inline-flex items-center gap-1.5"><kbd className="rounded border border-line bg-surface px-1.5">⌘ K</kbd>Search anywhere</span>
      <span className="inline-flex items-center gap-1.5"><kbd className="rounded border border-line bg-surface px-1.5">Tab</kbd>Ask AI</span>
    </div>
  )
}

/* ---------- Notifications ---------- */

type Note = { id: string; who: 'ai' | 'customer' | 'dispatch'; from: string; time: string; body: string; approve?: boolean; unread?: boolean; group: 'needs' | 'earlier'; kind: 'approvals' | 'mentions' | 'system' | 'all' }

const NOTES: Note[] = [
  { id: 'n1', who: 'ai', from: 'AI Alert', time: '26m', body: 'Route Agent wants to reroute SF-48291 via I-680. Arrives 3:18 PM, inside the window.', approve: true, unread: true, group: 'needs', kind: 'approvals' },
  { id: 'n2', who: 'ai', from: 'AI Agent', time: '7m', body: 'Exception Agent drafted a rebooking for SF-48612 and a message to Thomas Reed.', approve: true, unread: true, group: 'needs', kind: 'approvals' },
  { id: 'n3', who: 'dispatch', from: 'Dispatch', time: '38m', body: 'Dispatch Agent proposes moving SF-49281 to Luis Hernandez, saving 22 min.', approve: true, unread: true, group: 'needs', kind: 'approvals' },
  { id: 'n4', who: 'customer', from: 'Customer', time: '11:41', body: 'Sarah Mitchell replied about SF-48291: needs arrival before 3:30 PM.', unread: true, group: 'earlier', kind: 'mentions' },
  { id: 'n5', who: 'dispatch', from: 'Dispatch', time: '10:12', body: 'Driver Emily Rodriguez checked in at Stockton Cross-dock.', group: 'earlier', kind: 'system' },
]

function NotificationsFlow() {
  const [filter, setFilter] = useState<'all' | 'approvals' | 'mentions' | 'system'>('all')
  const forcedEmpty = useScreenState() === 'empty'
  const visible = forcedEmpty ? [] : NOTES.filter((n) => filter === 'all' || n.kind === filter)
  const needs = visible.filter((n) => n.group === 'needs')
  const earlier = visible.filter((n) => n.group === 'earlier')
  const avatarFor = (n: Note) =>
    n.who === 'ai' ? <AiOrb size={36} /> : (
      <span className={cn('inline-flex size-9 shrink-0 items-center justify-center rounded-md text-white', n.who === 'customer' ? 'bg-ff-success-500' : 'bg-inverse')}>
        <Icon name={n.who === 'customer' ? 'building' : 'send'} size={16} />
      </span>
    )
  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
        <SegmentedControl
          label="Show"
          value={filter}
          onValueChange={setFilter}
          options={[
            { value: 'all', label: 'All' },
            { value: 'approvals', label: 'Approvals · 3' },
            { value: 'mentions', label: 'Mentions' },
            { value: 'system', label: 'System' },
          ]}
        />
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="text-ff-brand-600">Mark all read</Button>
          <IconButton icon="settings" label="Notification settings" />
        </div>
      </div>
      <div className="pb-3">
        {visible.length === 0 && <p className="py-16 text-center text-body-md text-secondary">{forcedEmpty ? 'All caught up. Nothing new since 11:42 AM.' : 'Nothing new since 11:42 AM'}</p>}
        {needs.length > 0 && <div className="mb-2 mt-2 text-overline uppercase text-tertiary">Needs you</div>}
        {needs.map((n) => <NoteItem key={n.id} n={n} avatar={avatarFor(n)} />)}
        {earlier.length > 0 && <div className="mb-2 mt-5 text-overline uppercase text-tertiary">Earlier today</div>}
        {earlier.map((n) => <NoteItem key={n.id} n={n} avatar={avatarFor(n)} />)}
      </div>
    </>
  )
}

function NoteItem({ n, avatar }: { n: Note; avatar: ReactNode }) {
  return (
    <Card tone={n.group === 'needs' ? 'brand' : 'subtle'} padded={false} role="article" className={cn('mb-2.5 flex gap-3 p-4', n.group === 'needs' && 'border-0')}>
      {avatar}
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-2">
          <span className="text-body-sm font-medium text-primary">{n.from}</span>
          <span className="flex items-center gap-2 text-caption text-tertiary">
            {n.time}
            {n.unread && <span className="size-2 rounded-full bg-ff-brand-500" aria-label="Unread" />}
          </span>
        </div>
        <p className="mt-1 text-body-sm text-primary">{n.body}</p>
        {n.approve && (
          <div className="mt-3 flex gap-2">
            <Button variant="dark" size="sm" icon="check">Approve</Button>
            <Button variant="secondary" size="sm">Review</Button>
          </div>
        )}
      </div>
    </Card>
  )
}

/* ---------- FleetFlow AI assistant ---------- */

function AssistantFlow() {
  const [context, setContext] = useState<'shipments' | 'selected' | 'today'>('selected')
  return (
    <>
      <div className="flex flex-wrap items-center gap-2 rounded-md bg-subtle px-4 py-3">
        <span className="text-overline uppercase text-tertiary">Context</span>
        <ContextToggle active={context === 'shipments'} onClick={() => setContext('shipments')}>Shipments</ContextToggle>
        <ContextToggle active={context === 'selected'} onClick={() => setContext('selected')}>3 selected</ContextToggle>
        <ContextToggle active={context === 'today'} onClick={() => setContext('today')}>Today</ContextToggle>
        <IconButton icon="expand" label="Expand assistant" className="ms-auto size-8" />
      </div>
      <div className="py-5">
        <div className="flex flex-col items-end">
          <div className="max-w-[80%] rounded-2xl bg-inverse px-4 py-2.5 text-body-md text-inverse-text">What should I do about the 3 I selected?</div>
          <span className="mt-1 text-caption text-tertiary">You · 11:58 AM</span>
        </div>
        <div className="mt-6 flex items-center gap-2 text-body-sm font-medium text-primary">
          <AiOrb size={22} /> FleetFlow AI <span className="font-normal text-tertiary">11:58 AM</span>
        </div>
        <p className="mt-2 text-body-md text-primary">Two need a decision from you and one is waiting on a customer reply. In order of impact:</p>
        <ProposalItem n="01" id="SF-48291" customer="Acme Retail" status={<StatusBadge status="atRisk">At Risk</StatusBadge>} text="Approve the I-680 reroute. Arrives 3:18 PM, inside the 3:00 to 3:30 window, for 4.2 extra miles." />
        <ProposalItem n="02" id="SF-49281" customer="Atlas Home Goods" status={<StatusBadge status="delayed">Delayed</StatusBadge>} text="Move it to Luis Hernandez. He is 18 min closer and has 7h 40m of hours left." />
      </div>
      <div className="flex flex-wrap gap-2 pb-1">
        <Button variant="secondary" size="sm">Draft a note to Acme Retail</Button>
        <Button variant="secondary" size="sm">Show these on the map</Button>
      </div>
    </>
  )
}

function AssistantComposer() {
  const [draft, setDraft] = useState('')
  return (
    <div className="w-full">
      <div className="flex items-center gap-2">
        <TextField
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          placeholder="Ask anything, or tell an agent what to do"
          aria-label="Message FleetFlow AI"
          className="min-w-0 flex-1 rounded-full ps-4"
        />
        <IconButton icon="send" label="Send" className="border-0 bg-inverse text-white hover:bg-inverse-2 hover:text-white" />
      </div>
      <p className="mt-2 flex items-center gap-1.5 text-caption text-tertiary">
        <Icon name="lock" size={12} />
        High impact actions always wait for your approval. Press ⌘J to open from any page.
      </p>
    </div>
  )
}

function ContextToggle({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <Toggle pressed={active} onPressedChange={onClick} icon={active ? 'check' : undefined}>
      {children}
    </Toggle>
  )
}

function ProposalItem({ n, id, customer, status, text }: { n: string; id: string; customer: string; status: ReactNode; text: string }) {
  return (
    <Card tone="surface" padded={false} className="mt-3 p-4">
      <div className="flex items-center justify-between gap-2">
        <div className="text-body-sm">
          <span className="font-medium text-ff-brand-600">{n}</span> <span className="font-medium text-primary">{id}</span> <span className="text-secondary">· {customer}</span>
        </div>
        {status}
      </div>
      <p className="mt-2 text-body-md text-primary">{text}</p>
      <div className="mt-3 flex items-center gap-2">
        <Button variant="dark" size="sm" icon="check">Approve</Button>
        <Button variant="ghost" size="sm">Why?</Button>
        <span className="ms-auto text-caption text-tertiary">Route Agent · 94% confidence</span>
      </div>
    </Card>
  )
}

/* ---------- Account menu ---------- */

function AccountFlow({ onClose }: { onClose: () => void }) {
  const { i18n } = useTranslation()
  const [available, setAvailable] = useState(true)
  const rows: { icon: 'userCircle' | 'users' | 'bell' | 'keyboard' | 'help' | 'building'; label: string; right?: string }[] = [
    { icon: 'userCircle', label: 'My profile' },
    { icon: 'users', label: 'Approval delegation', right: 'Off' },
    { icon: 'bell', label: 'Notification preferences' },
    { icon: 'keyboard', label: 'Keyboard shortcuts', right: '⌘ /' },
    { icon: 'help', label: 'Help and support' },
    { icon: 'building', label: 'Switch workspace', right: 'Westbay' },
  ]
  return (
    <div className="flex min-h-0 flex-col pb-2">
      <div className="flex items-center gap-3 px-2 pt-1">
        <UserAvatar size={44} className="rounded-full" />
        <div className="min-w-0">
          <div className="text-body-md font-medium text-primary">Sarah Bennett</div>
          <div className="text-caption text-secondary">Operations Manager · Westbay</div>
        </div>
      </div>
      <PressableRow
        onClick={() => setAvailable((a) => !a)}
        aria-pressed={available}
        className="mt-3 h-10 gap-2 border border-ff-brand-500 px-3 text-body-sm text-primary"
      >
        <span className="size-2 rounded-full bg-ff-success-500" />
        {available ? 'Available · approvals come to you' : 'Away · approvals go to your delegate'}
        <Icon name="chevronDown" size={12} className="ms-auto text-secondary" />
      </PressableRow>
      <ul className="mt-3 border-t border-line pt-2">
        {rows.map((r) => (
          <li key={r.label}>
            <PressableRow onClick={onClose} className="h-10 px-2 text-body-sm text-primary">
              <Icon name={r.icon} size={16} className="text-secondary" />
              <span className="min-w-0 flex-1 text-start">{r.label}</span>
              {r.right && <span className="text-caption text-tertiary">{r.right}</span>}
            </PressableRow>
          </li>
        ))}
        <li className="flex h-10 items-center gap-3 px-2 text-body-sm text-primary">
          <Icon name="translate" size={16} className="text-secondary" />
          <span className="min-w-0 flex-1">Language</span>
          <SegmentedControl
            label="Language"
            value={i18n.language === 'ar' ? 'ar' : 'en'}
            onValueChange={(v) => setLanguage(v)}
            options={[{ value: 'en', label: 'English' }, { value: 'ar', label: 'العربية' }]}
          />
        </li>
      </ul>
      <div className="mt-2 border-t border-line pt-2">
        <PressableRow onClick={onClose} className="h-10 px-2 text-body-sm text-ff-danger-600">
          <Icon name="logout" size={16} />
          Sign out
        </PressableRow>
        <p className="px-2 pt-1 text-caption text-tertiary">FleetFlow AI · v4.2 · Terms · Privacy</p>
      </div>
    </div>
  )
}
