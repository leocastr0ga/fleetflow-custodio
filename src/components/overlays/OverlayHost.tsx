import { useEffect, useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import * as RadixDialog from '@radix-ui/react-dialog'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { Icon } from '../icons/Icon'
import { Button, IconButton } from '../ui/Button'
import { AiOrb, Initials, Chip, Segmented } from '../operations/primitives'
import { UserAvatar } from '../shell/brand'
import { cn } from '../../lib/cn'
import { setLanguage } from '../../i18n'
import { useScreenState } from '../../hooks/useScreenState'

/**
 * Global overlays, opened by ?overlay=<name> (search, notifications, assistant, profile) and by
 * their header/rail triggers. Each panel reproduces the original's placement: search is a centred
 * dialog near the top, notifications and assistant are right-hand sheets, the account menu is a
 * floating card beside the rail.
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

  return (
    <>
      <Shell open={current === 'search'} onClose={close} variant="top" label="Search FleetFlow">
        <SearchPanel onNavigate={go} />
      </Shell>
      <Shell open={current === 'notifications'} onClose={close} variant="sheet" label="Notifications">
        <NotificationsPanel onClose={close} />
      </Shell>
      <Shell open={current === 'assistant'} onClose={close} variant="sheet wide" label="FleetFlow AI">
        <AssistantPanel onClose={close} />
      </Shell>
      <Shell open={current === 'profile'} onClose={close} variant="menu" label="Account" dim={false}>
        <AccountPanel onClose={close} />
      </Shell>
    </>
  )
}

type Variant = 'top' | 'sheet' | 'sheet wide' | 'menu'

function Shell({ open, onClose, variant, label, children, dim = true }: { open: boolean; onClose: () => void; variant: Variant; label: string; children: ReactNode; dim?: boolean }) {
  const place: Record<Variant, string> = {
    top: 'start-1/2 top-[7vh] w-[min(40rem,calc(100%-2rem))] -translate-x-1/2 rtl:translate-x-1/2',
    sheet: 'end-2 top-2 bottom-2 w-[min(26.25rem,calc(100%-1rem))] rounded-panel',
    'sheet wide': 'end-2 top-2 bottom-2 w-[min(30rem,calc(100%-1rem))] rounded-panel',
    menu: 'start-[4.5rem] bottom-4 w-[18.875rem] rounded-card',
  }
  return (
    <RadixDialog.Root open={open} onOpenChange={(o) => !o && onClose()}>
      <RadixDialog.Portal>
        {dim && <RadixDialog.Overlay className="fixed inset-0 z-40 bg-black/25 animate-fade-in" />}
        <RadixDialog.Content
          aria-describedby={undefined}
          className={cn('fixed z-50 flex max-h-[calc(100dvh-1rem)] flex-col overflow-hidden bg-surface shadow-drop-lg outline-none', variant !== 'menu' && 'animate-scale-in', place[variant])}
        >
          <RadixDialog.Title className="sr-only">{label}</RadixDialog.Title>
          {children}
        </RadixDialog.Content>
      </RadixDialog.Portal>
    </RadixDialog.Root>
  )
}

/* ---------- Global search (Cmd+K) ---------- */

type Hit = { id: string; group: 'shipment' | 'route' | 'document'; title: string; meta: string; to: string; badge?: ReactNode; icon?: 'package' | 'users' | 'route' | 'alert' | 'file'; avatar?: string }

const HITS: Hit[] = [
  { id: 'sf', group: 'shipment', title: 'SF-48291 · Oakland to Sacramento', meta: '14 pallets · ETA 3:49 PM · window 3:00 to 3:30 PM', to: '/shipments/SF-48291', icon: 'package', badge: <Chip tone="warning" icon="alert">At Risk</Chip> },
  { id: 'acme', group: 'shipment', title: 'Acme Retail', meta: 'Customer · 12 active shipments · Sarah Mitchell', to: '/customers/acme-retail', icon: 'package' },
  { id: 'marcus', group: 'shipment', title: 'Marcus Johnson', meta: 'Driver · DRV-2081 · V-204 Sleeper tractor · driving', to: '/drivers/marcus-johnson', avatar: 'Marcus Johnson', badge: <Chip tone="brand">Driving</Chip> },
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

function SearchPanel({ onNavigate }: { onNavigate: (to: string) => void }) {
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
      <div className="flex items-center gap-3 px-5 pt-4">
        <Icon name="search" size={18} className="text-secondary" />
        <input
          autoFocus
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t('header.search')}
          aria-label={t('overlay.searchLabel', 'Search FleetFlow')}
          className="min-w-0 flex-1 bg-transparent py-2 text-body-lg text-primary outline-none placeholder:text-tertiary"
        />
        <kbd className="rounded-md border border-line px-2 py-1 text-caption text-tertiary">Esc</kbd>
      </div>
      <div role="radiogroup" aria-label="Filter results" className="flex flex-wrap gap-2 px-5 pb-3 pt-3">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            type="button"
            role="radio"
            aria-checked={filter === f.key}
            onClick={() => setFilter(f.key)}
            className={cn('focus-ring inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-body-sm', filter === f.key ? 'border-inverse bg-inverse text-inverse-text' : 'border-line bg-surface text-secondary hover:bg-subtle')}
          >
            {filter === f.key && <Icon name="check" size={12} weight="bold" />}
            {f.label}
            <span className={cn('rounded-full px-1.5 text-caption tabular', filter === f.key ? 'bg-white/20' : 'bg-muted text-tertiary')}>{f.key === 'all' ? 8 : f.count}</span>
          </button>
        ))}
      </div>
      <button type="button" onClick={() => undefined} className="focus-ring mx-4 mb-3 flex items-center gap-3 rounded-card bg-ff-ai-50 px-4 py-3 text-start">
        <AiOrb size={28} />
        <span className="min-w-0 flex-1">
          <span className="block text-caption font-medium text-ff-brand-600">Ask the Operations Analyst</span>
          <span className="block text-body-md text-primary">Why is SF-48291 running 47 minutes behind plan?</span>
        </span>
        <kbd className="rounded-md border border-line bg-surface px-2 py-0.5 text-caption text-tertiary">Tab</kbd>
      </button>
      <div className="min-h-0 flex-1 overflow-y-auto pb-2">
        {hits.length === 0 && <p className="px-5 py-8 text-center text-body-md text-secondary">{query ? `No results for “${query}”.` : 'No results.'}</p>}
        {groups.map((g) => {
          const rows = hits.filter((h) => h.group === g.key)
          if (rows.length === 0) return null
          return (
            <section key={g.key} className="px-2">
              <div className="px-3 pb-1 pt-2 text-overline uppercase text-tertiary">{g.label}</div>
              <ul>
                {rows.map((h) => (
                  <li key={h.id}>
                    <button type="button" onClick={() => onNavigate(h.to)} className="focus-ring flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-start hover:bg-subtle">
                      {h.avatar ? (
                        <Initials name={h.avatar} size={32} />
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
                    </button>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line bg-subtle px-5 py-3 text-caption text-secondary">
        <span className="inline-flex items-center gap-1.5"><kbd className="rounded border border-line bg-surface px-1.5">↑↓</kbd>Navigate</span>
        <span className="inline-flex items-center gap-1.5"><kbd className="rounded border border-line bg-surface px-1.5">Enter</kbd>Open</span>
        <span className="inline-flex items-center gap-1.5"><kbd className="rounded border border-line bg-surface px-1.5">⌘ K</kbd>Search anywhere</span>
        <span className="inline-flex items-center gap-1.5"><kbd className="rounded border border-line bg-surface px-1.5">Tab</kbd>Ask AI</span>
      </div>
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

function NotificationsPanel({ onClose }: { onClose: () => void }) {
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
      <div className="flex items-start justify-between gap-3 px-6 pb-2 pt-6">
        <div className="min-w-0">
          <h2 className="text-h2 text-primary">Notifications</h2>
          <p className="mt-1 text-caption text-secondary">12 unread · 3 need your approval</p>
        </div>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" className="text-ff-brand-600">Mark all read</Button>
          <IconButton icon="settings" label="Notification settings" />
          <IconButton icon="close" label="Close notifications" onClick={onClose} />
        </div>
      </div>
      <div className="px-6 pb-3 pt-2">
        <Segmented
          label="Show"
          value={filter}
          onChange={setFilter}
          options={[
            { value: 'all', label: 'All' },
            { value: 'approvals', label: 'Approvals · 3' },
            { value: 'mentions', label: 'Mentions' },
            { value: 'system', label: 'System' },
          ]}
        />
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-6 pb-6">
        {visible.length === 0 && <p className="py-16 text-center text-body-md text-secondary">{forcedEmpty ? 'All caught up. Nothing new since 11:42 AM.' : 'Nothing new since 11:42 AM'}</p>}
        {needs.length > 0 && <div className="mb-2 mt-2 text-overline uppercase text-tertiary">Needs you</div>}
        {needs.map((n) => <NoteCard key={n.id} n={n} avatar={avatarFor(n)} />)}
        {earlier.length > 0 && <div className="mb-2 mt-5 text-overline uppercase text-tertiary">Earlier today</div>}
        {earlier.map((n) => <NoteCard key={n.id} n={n} avatar={avatarFor(n)} />)}
      </div>
    </>
  )
}

function NoteCard({ n, avatar }: { n: Note; avatar: ReactNode }) {
  return (
    <article className={cn('mb-2.5 flex gap-3 rounded-card p-4', n.group === 'needs' ? 'bg-ff-ai-50' : 'bg-subtle')}>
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
    </article>
  )
}

/* ---------- FleetFlow AI assistant ---------- */

function AssistantPanel({ onClose }: { onClose: () => void }) {
  const [context, setContext] = useState<'shipments' | 'selected' | 'today'>('selected')
  const [draft, setDraft] = useState('')
  return (
    <>
      <div className="flex items-center gap-3 px-6 pb-3 pt-5">
        <AiOrb size={40} />
        <div className="min-w-0 flex-1">
          <h2 className="text-h2 text-primary">FleetFlow AI</h2>
          <p className="text-caption text-secondary">6 agents · sees what you see</p>
        </div>
        <IconButton icon="expand" label="Expand assistant" />
        <IconButton icon="close" label="Close assistant" onClick={onClose} />
      </div>
      <div className="flex flex-wrap items-center gap-2 bg-subtle px-6 py-3">
        <span className="text-overline uppercase text-tertiary">Context</span>
        <ContextChip active={context === 'shipments'} onClick={() => setContext('shipments')}>Shipments</ContextChip>
        <ContextChip active={context === 'selected'} onClick={() => setContext('selected')}>3 selected</ContextChip>
        <ContextChip active={context === 'today'} onClick={() => setContext('today')}>Today</ContextChip>
      </div>
      <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5">
        <div className="flex flex-col items-end">
          <div className="max-w-[80%] rounded-2xl bg-inverse px-4 py-2.5 text-body-md text-inverse-text">What should I do about the 3 I selected?</div>
          <span className="mt-1 text-caption text-tertiary">You · 11:58 AM</span>
        </div>
        <div className="mt-6 flex items-center gap-2 text-body-sm font-medium text-primary">
          <AiOrb size={22} /> FleetFlow AI <span className="font-normal text-tertiary">11:58 AM</span>
        </div>
        <p className="mt-2 text-body-md text-primary">Two need a decision from you and one is waiting on a customer reply. In order of impact:</p>
        <ProposalCard n="01" id="SF-48291" customer="Acme Retail" status={<Chip tone="warning" icon="alert">At Risk</Chip>} text="Approve the I-680 reroute. Arrives 3:18 PM, inside the 3:00 to 3:30 window, for 4.2 extra miles." />
        <ProposalCard n="02" id="SF-49281" customer="Atlas Home Goods" status={<Chip tone="danger">Delayed</Chip>} text="Move it to Luis Hernandez. He is 18 min closer and has 7h 40m of hours left." />
      </div>
      <div className="flex flex-wrap gap-2 px-6 pb-3">
        <Button variant="secondary" size="sm">Draft a note to Acme Retail</Button>
        <Button variant="secondary" size="sm">Show these on the map</Button>
      </div>
      <div className="px-6 pb-2">
        <div className="flex items-center gap-2 rounded-full border border-line bg-surface py-1.5 ps-4 pe-1.5 focus-within:ring-2 focus-within:ring-ff-brand-200">
          <input
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask anything, or tell an agent what to do"
            aria-label="Message FleetFlow AI"
            className="min-w-0 flex-1 bg-transparent py-1.5 text-body-md text-primary outline-none placeholder:text-tertiary"
          />
          <button type="button" aria-label="Send" className="focus-ring inline-flex size-9 items-center justify-center rounded-full bg-inverse text-white">
            <Icon name="send" size={14} />
          </button>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-caption text-tertiary">
          <Icon name="lock" size={12} />
          High impact actions always wait for your approval. Press ⌘J to open from any page.
        </p>
      </div>
    </>
  )
}

function ContextChip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={active} onClick={onClick} className={cn('focus-ring inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-body-sm', active ? 'bg-inverse text-inverse-text' : 'bg-surface text-primary shadow-drop-sm hover:bg-muted')}>
      {active && <Icon name="check" size={12} weight="bold" />}
      {children}
    </button>
  )
}

function ProposalCard({ n, id, customer, status, text }: { n: string; id: string; customer: string; status: ReactNode; text: string }) {
  return (
    <div className="mt-3 rounded-card border border-line p-4">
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
    </div>
  )
}

/* ---------- Account menu ---------- */

function AccountPanel({ onClose }: { onClose: () => void }) {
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
    <div className="flex min-h-0 flex-col p-4">
      <div className="flex items-center gap-3 px-2 pt-1">
        <UserAvatar size={44} className="rounded-full" />
        <div className="min-w-0">
          <div className="text-body-md font-medium text-primary">Sarah Bennett</div>
          <div className="text-caption text-secondary">Operations Manager · Westbay</div>
        </div>
      </div>
      <button
        type="button"
        onClick={() => setAvailable((a) => !a)}
        aria-pressed={available}
        className="focus-ring mt-3 flex h-10 items-center gap-2 rounded-md border border-ff-brand-500 px-3 text-body-sm text-primary"
      >
        <span className="size-2 rounded-full bg-ff-success-500" />
        {available ? 'Available · approvals come to you' : 'Away · approvals go to your delegate'}
        <Icon name="chevronDown" size={12} className="ms-auto text-secondary" />
      </button>
      <ul className="mt-3 border-t border-line pt-2">
        {rows.map((r) => (
          <li key={r.label}>
            <button type="button" onClick={onClose} className="focus-ring flex h-10 w-full items-center gap-3 rounded-md px-2 text-body-sm text-primary hover:bg-subtle">
              <Icon name={r.icon} size={16} className="text-secondary" />
              <span className="min-w-0 flex-1 text-start">{r.label}</span>
              {r.right && <span className="text-caption text-tertiary">{r.right}</span>}
            </button>
          </li>
        ))}
        <li className="flex h-10 items-center gap-3 px-2 text-body-sm text-primary">
          <Icon name="translate" size={16} className="text-secondary" />
          <span className="min-w-0 flex-1">Language</span>
          <span className="inline-flex rounded-full bg-subtle p-0.5 text-caption">
            <button type="button" onClick={() => setLanguage('en')} aria-pressed className="rounded-full bg-surface px-2.5 py-1 shadow-drop-sm">English</button>
            <button type="button" onClick={() => setLanguage('ar')} className="rounded-full px-2.5 py-1 text-secondary">العربية</button>
          </span>
        </li>
      </ul>
      <div className="mt-2 border-t border-line pt-2">
        <button type="button" onClick={onClose} className="focus-ring flex h-10 w-full items-center gap-3 rounded-md px-2 text-body-sm text-ff-danger-600 hover:bg-subtle">
          <Icon name="logout" size={16} />
          Sign out
        </button>
        <p className="px-2 pt-1 text-caption text-tertiary">FleetFlow AI · v4.2 · Terms · Privacy</p>
      </div>
    </div>
  )
}
