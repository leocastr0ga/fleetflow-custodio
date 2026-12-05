// The /kit showcase. Renders FleetFlow tokens and the shared ui kit; sample labels are literal design copy.
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Button, type ButtonVariant } from '../ui/Button'
import { Badge, StatusChip, type Tone } from '../ui/Badge'
import { Avatar } from '../ui/Avatar'
import { Card, CardHeader } from '../ui/Card'
import { MetricTile } from '../ui/MetricTile'
import { KeyValueRow } from '../ui/KeyValueRow'
import { Tabs } from '../ui/Tabs'
import { Switch } from '../ui/Switch'
import { Checkbox } from '../ui/Checkbox'
import { RadioGroup } from '../ui/RadioGroup'
import { TextField } from '../ui/TextField'
import { Select } from '../ui/Select'
import { EmptyState } from '../ui/EmptyState'
import { Icon } from '../icons/Icon'
import { ICON_MAP, type IconName } from '../icons/icon-map'
import { AgentCard } from '../intelligence/AgentCard'
import { AgentTag, AiOrb } from '../intelligence/AgentTag'
import { Segmented } from '../intelligence/Segmented'
import { BarChart, Donut, LineChart, ChartLegendDot } from '../intelligence/Charts'
import { AGENTS, EXCEPTION_MIX, ON_TIME_SERIES, SHIPMENT_VOLUME } from '../../data/intelligence'
import { cn } from '../../lib/cn'
import { useState } from 'react'

export const KIT_SECTIONS = ['ai', 'cards', 'charts', 'core', 'forms', 'map', 'ops'] as const
export type KitSectionKey = (typeof KIT_SECTIONS)[number]

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-4 border-t border-line pt-6 first:border-t-0 first:pt-0">
      <h2 className="text-overline uppercase text-tertiary">{title}</h2>
      {children}
    </section>
  )
}

const PALETTE: { name: string; value: string; cls: string }[] = [
  { name: 'brand-500', value: '#6c3bff', cls: 'bg-ff-brand-500' },
  { name: 'brand-200', value: '#cfbeff', cls: 'bg-ff-brand-200' },
  { name: 'ai-400', value: '#9b7bff', cls: 'bg-ff-ai-400' },
  { name: 'lime-400', value: '#c4f03a', cls: 'bg-ff-lime-400' },
  { name: 'success-500', value: '#18a058', cls: 'bg-ff-success-500' },
  { name: 'warning-500', value: '#f5a524', cls: 'bg-ff-warning-500' },
  { name: 'danger-500', value: '#f0484a', cls: 'bg-ff-danger-500' },
  { name: 'neutral-500', value: '#909097', cls: 'bg-ff-neutral-500' },
  { name: 'ink', value: '#111113', cls: 'bg-ff-black' },
]

const TYPE_SCALE: { name: string; cls: string }[] = [
  { name: 'metric-xl', cls: 'text-metric-xl' },
  { name: 'display-lg', cls: 'text-display-lg' },
  { name: 'h1', cls: 'text-h1' },
  { name: 'statement', cls: 'text-statement' },
  { name: 'h2', cls: 'text-h2' },
  { name: 'h3', cls: 'text-h3' },
  { name: 'body-md', cls: 'text-body-md' },
  { name: 'body-sm', cls: 'text-body-sm' },
  { name: 'caption', cls: 'text-caption' },
  { name: 'overline', cls: 'text-overline uppercase' },
]

const BUTTON_VARIANTS: ButtonVariant[] = ['primary', 'secondary', 'ghost', 'dark', 'danger']
const TONES: Tone[] = ['success', 'warning', 'danger', 'neutral', 'brand', 'ai']

function Tokens() {
  return (
    <Block title="Tokens">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-5 md:grid-cols-9">
        {PALETTE.map((c) => (
          <div key={c.name} className="min-w-0">
            <div className={cn('h-14 rounded-md border border-line', c.cls)} />
            <div className="mt-1.5 truncate text-caption text-primary">{c.name}</div>
            <div className="tabular text-caption text-tertiary">{c.value}</div>
          </div>
        ))}
      </div>
      <div className="grid gap-x-8 gap-y-2 md:grid-cols-2">
        {TYPE_SCALE.map((s) => (
          <div key={s.name} className="flex items-baseline justify-between gap-4 border-b border-line py-2">
            <span className={cn('truncate text-primary', s.cls)}>Dispatch that runs itself</span>
            <span className="shrink-0 text-caption text-tertiary">{s.name}</span>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap items-end gap-4">
        {['rounded-xs', 'rounded-sm', 'rounded-md', 'rounded-card', 'rounded-panel'].map((r) => (
          <div key={r} className="flex flex-col items-center gap-1.5">
            <div className={cn('size-14 border border-strong bg-subtle', r)} />
            <span className="text-caption text-tertiary">{r.replace('rounded-', '')}</span>
          </div>
        ))}
        {['shadow-drop-sm', 'shadow-drop-md', 'shadow-drop-lg'].map((s) => (
          <div key={s} className="flex flex-col items-center gap-1.5">
            <div className={cn('size-14 rounded-card bg-surface', s)} />
            <span className="text-caption text-tertiary">{s.replace('shadow-', '')}</span>
          </div>
        ))}
      </div>
    </Block>
  )
}

function CoreSection() {
  const { t } = useTranslation()
  const [tab, setTab] = useState('shipments')
  const [seg, setSeg] = useState('30d')
  const [sw, setSw] = useState(true)
  const [radio, setRadio] = useState('pro')
  return (
    <>
      <Tokens />
      <Block title="Buttons">
        <div className="flex flex-wrap items-center gap-2">
          {BUTTON_VARIANTS.map((v) => <Button key={v} variant={v} icon="check">{v}</Button>)}
          <Button variant="secondary" size="sm">Small</Button>
          <Button variant="secondary" icon="filter" aria-label="Filter" className="px-2.5" />
        </div>
      </Block>
      <Block title="Status">
        <div className="flex flex-wrap gap-2">
          <StatusChip tone="success" icon="checkCircle">Delivered</StatusChip>
          <StatusChip tone="warning" icon="warningCircle">At Risk</StatusChip>
          <StatusChip tone="danger" icon="errorCircle">Failed Delivery</StatusChip>
          <StatusChip tone="brand" icon="truck">In Transit</StatusChip>
          <StatusChip tone="neutral" icon="prohibit">Cancelled</StatusChip>
          <StatusChip tone="ai" icon="aiBrain">AI watching</StatusChip>
        </div>
        <div className="flex flex-wrap gap-2">{TONES.map((tn) => <Badge key={tn} tone={tn}>{tn}</Badge>)}</div>
      </Block>
      <Block title="Avatars">
        <div className="flex items-center gap-3">
          {[24, 32, 48, 64].map((s) => <Avatar key={s} name="Sarah Bennett" size={s} />)}
        </div>
      </Block>
      <Block title="Controls">
        <div className="flex flex-wrap items-center gap-6">
          <Tabs label="Shipments" value={tab} onValueChange={setTab} items={[{ value: 'shipments', label: 'Shipments', count: 1284 }, { value: 'delayed', label: 'Delayed', count: 37 }]} />
          <Segmented label={t('intelligence.analytics.range')} value={seg} onChange={setSeg} options={[{ value: '7d', label: '7 days' }, { value: '30d', label: '30 days' }, { value: 'quarter', label: 'Quarter' }]} />
          <Switch checked={sw} onCheckedChange={setSw} label="Live map" />
          <Checkbox defaultChecked label="Selected" />
          <RadioGroup label="Plan" value={radio} onValueChange={setRadio} options={[{ value: 'pro', label: 'Pro' }, { value: 'team', label: 'Team' }]} />
        </div>
      </Block>
      <Block title="Fields">
        <div className="grid gap-4 md:grid-cols-3">
          <TextField label="Work email" defaultValue="sarah.bennett@westbay.com" />
          <div className="flex flex-col gap-1.5">
            <span className="text-body-sm text-secondary">Lane</span>
            <Select value="north" onValueChange={() => undefined} label="Lane" options={[{ value: 'north', label: 'Northern California' }]} className="w-full" />
          </div>
          <EmptyState title="No shipments match these filters" description="Clear a filter or widen the date range." action={<Button variant="secondary" size="sm">Clear filters</Button>} />
        </div>
      </Block>
      <Block title="Icons">
        <CardHeader title={`${Object.keys(ICON_MAP).length} names`} description="Phosphor glyphs mapped to the Icon component." />
        <div className="grid grid-cols-6 gap-2 sm:grid-cols-9 md:grid-cols-12">
          {(Object.keys(ICON_MAP) as IconName[]).map((n) => (
            <div key={n} className="flex flex-col items-center gap-1 rounded-sm bg-subtle p-2 text-center">
              <Icon name={n} size={18} />
              <span className="w-full truncate text-[10px] text-tertiary">{n}</span>
            </div>
          ))}
        </div>
      </Block>
    </>
  )
}

function CardsSection() {
  return (
    <>
      <Block title="Metric card">
        <div className="grid gap-4 md:grid-cols-3">
          <Card tone="subtle"><MetricTile label="Active shipments" value="1,284" delta={<span className="rounded-full bg-ff-lime-400 px-2 py-0.5 text-caption text-ff-black">+8.4%</span>} sub="vs 1,184 last Saturday" /></Card>
          <Card tone="subtle"><MetricTile label="Delayed" value="37" delta={<StatusChip tone="danger">+6</StatusChip>} sub="since 9:00 AM" /></Card>
          <Card tone="inverse"><MetricTile label="Awaiting you" value="3" sub="AI watching" /></Card>
        </div>
      </Block>
      <Block title="Card tones and rows">
        <div className="grid gap-4 md:grid-cols-4">
          <Card tone="subtle"><CardHeader title="Subtle" description="bg-subtle" /></Card>
          <Card tone="surface"><CardHeader title="Surface" description="bg-surface, border" /></Card>
          <Card tone="inverse"><CardHeader title="Inverse" description="dark panel" /></Card>
          <Card tone="brand"><CardHeader title="Brand" description="AI tint" /></Card>
        </div>
        <Card tone="surface" className="max-w-md">
          <KeyValueRow label="Window" value="15:00–15:30" />
          <KeyValueRow label="ETA now" value="15:49 (+47 min vs plan)" />
          <KeyValueRow label="Load" value="14/26 pallets · 8,420 lb" />
        </Card>
      </Block>
      <Block title="Timeline">
        <ol className="flex max-w-md flex-col gap-3 border-s border-line ps-5">
          {['Oakland DC · 09:48', 'Richmond · 10:41', 'Fairfield · 12:55', 'Sacramento · ETA 15:49'].map((s, i) => (
            <li key={s} className="relative text-body-sm text-primary">
              <span className={cn('absolute -start-[1.6rem] top-1.5 size-2.5 rounded-full', i === 3 ? 'bg-ff-warning-500' : 'bg-ff-black')} />
              {s}
            </li>
          ))}
        </ol>
      </Block>
    </>
  )
}

function ChartsSection() {
  const [active] = useState(24)
  return (
    <>
      <Block title="Chart components">
        <p className="text-body-sm text-secondary">Fluid width, hand built SVG. Hover a chart or focus it and use the arrow keys.</p>
        <div className="grid gap-6 lg:grid-cols-2">
          <LineChart
            values={ON_TIME_SERIES}
            labels={[{ index: 0, text: 'Sep 4' }, { index: 29, text: 'Oct 3' }]}
            min={92}
            max={98}
            ticks={[98, 96, 94, 92]}
            target={95}
            targetLabel="Target 95%"
            initialIndex={active}
            ariaLabel="On-time delivery sample"
            tooltip={() => null}
          />
          <BarChart data={SHIPMENT_VOLUME.map((d) => ({ label: d.day, total: d.total, delayed: d.delayed }))} ticks={[{ value: 0, text: '0' }, { value: 700, text: '700' }, { value: 1400, text: '1.4k' }]} max={1400} ariaLabel="Shipment volume sample" />
        </div>
        <div className="flex flex-wrap items-center gap-8">
          <Donut segments={EXCEPTION_MIX.map((s) => ({ count: s.count, color: s.color }))}>
            <span className="text-metric-md tabular">24</span>
            <span className="text-caption text-secondary">open exceptions</span>
          </Donut>
          <ul className="flex flex-col gap-2 text-body-sm">
            {EXCEPTION_MIX.map((s) => <li key={s.key} className="flex items-center gap-2"><ChartLegendDot color={s.color} />{s.key}</li>)}
          </ul>
        </div>
      </Block>
    </>
  )
}

function AiSection() {
  return (
    <>
      <Block title="AI tag">
        <div className="flex flex-wrap items-center gap-3">
          <AgentTag name="Dispatch Agent" />
          <AgentTag name="Dispatch Agent" dark />
          <span className="inline-flex size-8 items-center justify-center rounded-full bg-inverse"><AiOrb /></span>
        </div>
      </Block>
      <Block title="Recommendation">
        <div className="grid gap-4 lg:grid-cols-2">
          <Card tone="surface" className="flex flex-col gap-4">
            <div className="flex items-center justify-between"><AgentTag name="Dispatch Agent" /><span className="text-caption text-secondary">92% confidence · 26 min ago</span></div>
            <h3 className="text-h2 text-primary">Reroute SF-48291 via I-680</h3>
            <dl className="grid gap-3 text-body-sm">
              <div><dt className="text-overline uppercase text-tertiary">What happened</dt><dd className="text-primary">Shipment is 47 min behind plan and will land 19 min after the window.</dd></div>
              <div><dt className="text-overline uppercase text-tertiary">Why</dt><dd className="text-primary">Congestion on I-80 E near Vallejo, speed down 24%.</dd></div>
            </dl>
            <div className="grid grid-cols-3 rounded-md bg-subtle p-3 text-center">
              <div><div className="text-metric-md tabular text-ff-success-700">−31 min</div><div className="text-caption text-secondary">Time saved</div></div>
              <div><div className="text-metric-md tabular">+4.2 mi</div><div className="text-caption text-secondary">Extra distance</div></div>
              <div><div className="text-metric-md text-ff-success-700">Kept</div><div className="text-caption text-secondary">Delivery window</div></div>
            </div>
          </Card>
          <Card tone="brand" className="flex flex-col gap-4">
            <p className="text-body-sm text-primary"><Icon name="lock" size={12} className="me-1 inline" />Needs your approval · route change is a high-impact action</p>
            <div className="flex flex-wrap gap-2">
              <Button variant="dark" icon="check">Approve reroute</Button>
              <Button variant="secondary" icon="view">View route</Button>
              <Button variant="ghost">Dismiss</Button>
            </div>
          </Card>
        </div>
      </Block>
      <Block title="Agent card">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          <AgentCard agent={AGENTS[0]} />
        </div>
      </Block>
    </>
  )
}

function FormsSection() {
  const [on, setOn] = useState(true)
  return (
    <>
      <Block title="Settings rows">
        <Card tone="surface" className="max-w-xl divide-y divide-line">
          <div className="flex items-center justify-between gap-4 py-3 first:pt-0"><div><div className="text-body-md font-medium text-primary">Respect hours of service</div><div className="text-caption text-secondary">Keep a 2h buffer on every assignment</div></div><Switch checked={on} onCheckedChange={setOn} label="Respect hours of service" /></div>
          <div className="flex items-center justify-between gap-4 py-3"><div><div className="text-body-md font-medium text-primary">Allow overtime up to $250 a day</div><div className="text-caption text-secondary">Off until payroll policy is approved</div></div><Switch label="Allow overtime" /></div>
        </Card>
      </Block>
      <Block title="Step sections and radio cards">
        <div className="grid gap-4 md:grid-cols-2">
          <div>
            <div className="text-overline uppercase text-tertiary">Step 01</div>
            <div className="text-h3 text-primary">Customer and reference</div>
          </div>
          <RadioGroup label="Service" value="reefer" onValueChange={() => undefined} options={[{ value: 'reefer', label: 'Reefer' }, { value: 'dry', label: 'Dry van 53′' }]} />
        </div>
        <div className="flex flex-col items-center gap-2 rounded-card border border-dashed border-strong bg-subtle px-6 py-8 text-center">
          <Icon name="cloudUpload" size={20} />
          <div className="text-body-md font-medium text-primary">Drop BOLs, PODs or rate confirmations</div>
          <div className="text-caption text-secondary">PDF, JPG or PNG · up to 25 MB each</div>
        </div>
      </Block>
    </>
  )
}

function MapSection() {
  return (
    <Block title="Map (schematic)">
      <p className="text-body-sm text-secondary">Schematic stand-in for the network map. The original map is a custom canvas, not reproduced here.</p>
      <div className="relative h-72 overflow-hidden rounded-card border border-line bg-subtle">
        <svg viewBox="0 0 600 300" className="absolute inset-0 size-full" aria-hidden="true">
          <path d="M40 220 C 160 160, 240 200, 320 140 S 480 90, 560 120" fill="none" stroke="#c9c9c4" strokeWidth="2" />
          <path d="M120 40 C 200 120, 260 60, 300 260" fill="none" stroke="#d6d6d2" strokeWidth="2" />
          <path d="M140 260 L 420 40" fill="none" stroke="#6c3bff" strokeWidth="2" strokeDasharray="6 5" />
          {[[90, 210, 'Oakland DC'], [330, 140, 'Stockton'], [470, 90, 'Sacramento'], [200, 110, 'Richmond']].map(([x, y, l]) => (
            <g key={l as string} transform={`translate(${x},${y})`}>
              <circle r="7" fill="#111113" />
              <text x="10" y="4" fontSize="12" fill="#55565c">{l as string}</text>
            </g>
          ))}
        </svg>
        <div className="absolute start-3 top-3 rounded-md bg-surface px-3 py-2 text-caption shadow-drop-sm">
          <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-ff-success-500" />On time</div>
          <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-ff-danger-500" />Delayed</div>
          <div className="flex items-center gap-2"><span className="size-2 rounded-full bg-ff-brand-500" />AI proposed</div>
        </div>
      </div>
    </Block>
  )
}

function OpsSection() {
  const stops = [
    { time: '09:48', place: 'Oakland DC', done: true },
    { time: '10:41', place: 'Richmond', done: true },
    { time: '12:55', place: 'Fairfield', done: false },
    { time: '15:49', place: 'Sacramento · ETA', done: false },
  ]
  return (
    <>
      <Block title="Route strip">
        <Card tone="surface" className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {stops.map((s, i) => (
            <div key={s.place} className="flex items-center gap-3">
              <span className={cn('size-3 rounded-full', s.done ? 'bg-ff-black' : 'border-2 border-ff-black bg-surface')} />
              <div><div className="tabular text-caption text-secondary">{s.time}</div><div className="text-body-sm text-primary">{s.place}</div></div>
              {i < stops.length - 1 && <span className="mx-2 hidden h-px w-10 bg-strong md:block" />}
            </div>
          ))}
        </Card>
      </Block>
      <Block title="Load plan">
        <Card tone="surface" className="max-w-xl">
          <CardHeader title="53′ reefer TR-5531" description="14 of 26 pallets · 8,420 lb" action={<StatusChip tone="warning">At Risk</StatusChip>} />
          <div className="flex items-center gap-2"><Avatar name="Marcus Johnson" size={28} /><span className="text-body-sm text-primary">Marcus Johnson · V-204</span></div>
        </Card>
      </Block>
    </>
  )
}

export function KitSectionContent({ section }: { section: KitSectionKey }) {
  switch (section) {
    case 'ai': return <AiSection />
    case 'cards': return <CardsSection />
    case 'charts': return <ChartsSection />
    case 'core': return <CoreSection />
    case 'forms': return <FormsSection />
    case 'map': return <MapSection />
    case 'ops': return <OpsSection />
  }
}
