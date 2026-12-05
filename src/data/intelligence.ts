// Sample data for the Intelligence screens (agents, activity log, analytics, documents).
// Values are the ones rendered in the original captures; demo copy stays English, as in the original.
import type { IconName } from '../components/icons/icon-map'

export type AgentTone = 'dispatch' | 'route' | 'exception' | 'customer' | 'fleet' | 'analyst'

export interface AgentSpec {
  key: AgentTone
  name: string
  icon: IconName
  description: string
  /** 0..4 on the autonomy bar; the number of filled segments. */
  autonomy: number
  mode: string
  needsYou: number
  latest: { time: string; text: string; status: 'waiting' | 'done' }
  metrics: { label: string; value: string }[]
}

export const AGENTS: AgentSpec[] = [
  {
    key: 'dispatch', name: 'Dispatch Agent', icon: 'send', needsYou: 1, autonomy: 4, mode: 'Execute with approval',
    description: 'Assigns loads and balances driver capacity across the Bay Area.',
    metrics: [{ label: 'Shipments watched', value: '1,284' }, { label: 'Actions today', value: '412' }],
    latest: { time: '11:41', text: 'Proposed SF-49305 for Luis Hernandez', status: 'waiting' },
  },
  {
    key: 'route', name: 'Route Agent', icon: 'route', needsYou: 1, autonomy: 1, mode: 'Recommend',
    description: 'Watches live traffic and proposes faster, safer routes.',
    metrics: [{ label: 'Vehicles on road', value: '214' }, { label: 'Reroutes proposed', value: '96' }],
    latest: { time: '11:32', text: 'Proposed I-680 reroute for SF-48291', status: 'waiting' },
  },
  {
    key: 'exception', name: 'Exception Agent', icon: 'alert', needsYou: 1, autonomy: 4, mode: 'Execute with approval',
    description: 'Detects, classifies and resolves delivery exceptions.',
    metrics: [{ label: 'Open exceptions', value: '24' }, { label: 'Auto-resolved', value: '31' }],
    latest: { time: '11:51', text: 'Prepared rebooking for SF-48612', status: 'waiting' },
  },
  {
    key: 'customer', name: 'Customer Agent', icon: 'messages', needsYou: 0, autonomy: 4, mode: 'Execute',
    description: 'Sends ETA updates and answers routine customer messages.',
    metrics: [{ label: 'Messages today', value: '286' }, { label: 'Replies sent', value: '241' }],
    latest: { time: '11:20', text: 'Sent ETA update to Acme Retail', status: 'done' },
  },
  {
    key: 'fleet', name: 'Fleet Agent', icon: 'truck', needsYou: 0, autonomy: 2, mode: 'Recommend',
    description: 'Tracks service intervals, reefer units and tire wear across the fleet.',
    metrics: [{ label: 'Vehicles watched', value: '86' }, { label: 'Service due', value: '6' }],
    latest: { time: '10:58', text: 'Flagged reefer drift on V-077', status: 'done' },
  },
  {
    key: 'analyst', name: 'Operations Analyst', icon: 'chartLine', needsYou: 0, autonomy: 0, mode: 'Answers questions',
    description: 'Answers questions about the network and explains what changed, with sources.',
    metrics: [{ label: 'Questions today', value: '18' }, { label: 'Reports scheduled', value: '3' }],
    latest: { time: '09:40', text: 'Explained the Sep 28 on-time dip', status: 'done' },
  },
]

export const AGENT_SUMMARY = { time: '38h', accuracy: '97.4%', override: '2.1%', awaiting: 3, actions: '1,912', automatic: '94%' }

export const RUNS_ON_OWN = ['Detect delays', 'Summarize shipments', 'Draft messages', 'Generate reports', 'Flag exceptions']
export const ASKS_FIRST = ['Rerouting', 'Driver reassignment', 'Customer compensation', 'Schedule changes', 'Shipment cancellation']

// ---- Dispatch Agent --------------------------------------------------------

export type AutonomyLevel = 'observe' | 'recommend' | 'draft' | 'approveFirst' | 'autonomous'
export const AUTONOMY_LEVELS: AutonomyLevel[] = ['observe', 'recommend', 'draft', 'approveFirst', 'autonomous']

export const DISPATCH_CAPABILITIES: { key: string; icon: IconName; level: AutonomyLevel; disabled: AutonomyLevel[] }[] = [
  { key: 'assignNew', icon: 'send', level: 'approveFirst', disabled: [] },
  { key: 'reassign', icon: 'refresh', level: 'approveFirst', disabled: ['autonomous'] },
  { key: 'notifyDrivers', icon: 'chatDots', level: 'autonomous', disabled: [] },
  { key: 'pickupAppointments', icon: 'clock', level: 'recommend', disabled: [] },
  { key: 'cancel', icon: 'prohibit', level: 'observe', disabled: ['autonomous'] },
]

export const DISPATCH_GUARDRAILS: { key: string; on: boolean }[] = [
  { key: 'hoursOfService', on: true },
  { key: 'customerWindows', on: true },
  { key: 'detours', on: true },
  { key: 'customerHistory', on: true },
  { key: 'overtime', on: false },
]

export const DISPATCH_DECISIONS: { shipment: string; text: string; wait: string; status: 'pending' | 'approved'; who: string }[] = [
  { shipment: 'SF-49281', text: 'Proposed moving SF-49281 off Emily', wait: 'Waiting for James · 11:20 AM', status: 'pending', who: 'Emily Rodriguez' },
  { shipment: 'SF-49120', text: 'Split SF-49120 final stop to relay', wait: 'Overridden by James · 10:24 AM', status: 'approved', who: 'Daniel Carter' },
]

// ---- Activity log ----------------------------------------------------------

export const ACTIVITY_ROWS: { time: string; agent: AgentTone; agentName: string; action: string; id: string; reason: string; decision: { kind: 'auto'; text: string } | { kind: 'person'; text: string; who: string }; result: { tone: 'warning' | 'success' | 'neutral'; text: string } }[] = [
  { time: '11:51 AM', agent: 'exception', agentName: 'Exception Agent', action: 'Prepared rebooking', id: 'SF-48612', reason: 'Store closed for inventory, 3 slots checked', decision: { kind: 'person', text: 'Waiting for Priya', who: 'Priya Nair' }, result: { tone: 'warning', text: 'Pending approval' } },
  { time: '11:48 AM', agent: 'exception', agentName: 'Exception Agent', action: 'Opened exception', id: 'SF-48612', reason: 'Driver note and geofence show no receiving dock', decision: { kind: 'auto', text: 'Auto · policy E-1' }, result: { tone: 'success', text: 'Classified critical' } },
  { time: '11:32 AM', agent: 'route', agentName: 'Route Agent', action: 'Recommended reroute', id: 'SF-48291', reason: 'Congestion on I-80 E near Vallejo, speed down 24%', decision: { kind: 'person', text: 'Waiting for Sarah', who: 'Sarah Bennett' }, result: { tone: 'warning', text: 'Pending approval' } },
  { time: '11:20 AM', agent: 'dispatch', agentName: 'Dispatch Agent', action: 'Proposed reassignment', id: 'SF-49281', reason: 'Dock conflict at Tracy, Luis is 18 min closer', decision: { kind: 'person', text: 'Waiting for James', who: 'James Whitaker' }, result: { tone: 'warning', text: 'Pending approval' } },
  { time: '11:20 AM', agent: 'customer', agentName: 'Customer Agent', action: 'Sent ETA update', id: 'SF-49120', reason: 'Window unchanged, routine update under policy', decision: { kind: 'auto', text: 'Auto · policy C-2' }, result: { tone: 'success', text: 'Delivered, read 11:22' } },
  { time: '11:08 AM', agent: 'dispatch', agentName: 'Dispatch Agent', action: 'Reassigned load', id: 'SF-48802', reason: 'Tyler Brooks 12 min closer, 7h 40m left', decision: { kind: 'person', text: 'Approved by James', who: 'James Whitaker' }, result: { tone: 'success', text: 'Pickup on time' } },
  { time: '10:58 AM', agent: 'fleet', agentName: 'Fleet Agent', action: 'Flagged reefer drift', id: 'V-077', reason: 'Compressor cycling 38% longer than baseline', decision: { kind: 'auto', text: 'Auto · alert only' }, result: { tone: 'success', text: 'Driver notified' } },
  { time: '10:31 AM', agent: 'analyst', agentName: 'Operations Analyst', action: 'Answered question', id: 'Network', reason: 'Asked why on-time dipped on Sep 28', decision: { kind: 'auto', text: 'Auto · read only' }, result: { tone: 'neutral', text: 'Answered' } },
]

// ---- Analytics -------------------------------------------------------------

/** Sep 4 .. Oct 3, 30 days. Index 9 = Sep 13 (high), index 24 = Sep 28 (low). */
export const ON_TIME_SERIES: number[] = [
  95.6, 94.9, 96.2, 95.4, 94.6, 95.1, 95.8, 96.4, 95.2, 96.8,
  95.9, 95.0, 94.4, 94.9, 95.9, 96.1, 95.5, 94.8, 94.3, 94.9,
  95.6, 96.0, 95.2, 94.3, 93.6, 94.6, 95.5, 95.1, 94.8, 94.8,
]
export const ON_TIME_TARGET = 95

export const KPIS: { key: string; value: string; delta: string; tone: 'good' | 'bad' | 'neutral'; sub: string }[] = [
  { key: 'onTime', value: '95.2%', delta: '+0.8 pts', tone: 'good', sub: 'target 95%' },
  { key: 'costPerMile', value: '$2.84', delta: '−$0.11', tone: 'good', sub: 'fuel and routing' },
  { key: 'revenue', value: '$2.31M', delta: '+9.2%', tone: 'good', sub: 'vs prior 30 days' },
  { key: 'exceptions', value: '1.9', delta: '−0.4', tone: 'good', sub: '24 open now' },
  { key: 'utilization', value: '82%', delta: '−2 pts', tone: 'bad', sub: 'target 85%' },
  { key: 'nps', value: '62', delta: '+4', tone: 'good', sub: '42 responses' },
]

export const REVENUE_BY_CUSTOMER: { name: string; amount: string; share: string; pct: number; icon: IconName; color: string }[] = [
  { name: 'Acme Retail', amount: '$412.8k', share: '18%', pct: 92, icon: 'layers', color: 'bg-ff-brand-500' },
  { name: 'Northstar Supply', amount: '$318.4k', share: '14%', pct: 72, icon: 'star', color: 'bg-ff-black' },
  { name: 'Vertex Commerce', amount: '$276.1k', share: '12%', pct: 64, icon: 'flash', color: 'bg-ff-success-500' },
  { name: 'Atlas Home Goods', amount: '$198.6k', share: '9%', pct: 46, icon: 'storefront', color: 'bg-ff-warning-500' },
  { name: 'BluePeak Distribution', amount: '$154.2k', share: '7%', pct: 36, icon: 'stamp', color: 'bg-ff-ai-400' },
]

/** Last 14 days; `delayed` is the red cap on each bar. The last bar is today. */
export const SHIPMENT_VOLUME: { day: string; total: number; delayed: number }[] = [
  { day: 'Sep 20', total: 1150, delayed: 30 }, { day: 'Sep 21', total: 1210, delayed: 36 },
  { day: 'Sep 22', total: 1250, delayed: 34 }, { day: 'Sep 23', total: 1120, delayed: 42 },
  { day: 'Sep 24', total: 880, delayed: 24 }, { day: 'Sep 25', total: 660, delayed: 18 },
  { day: 'Sep 26', total: 1190, delayed: 28 }, { day: 'Sep 27', total: 1230, delayed: 31 },
  { day: 'Sep 28', total: 1260, delayed: 46 }, { day: 'Sep 29', total: 1200, delayed: 38 },
  { day: 'Sep 30', total: 1290, delayed: 52 }, { day: 'Oct 1', total: 940, delayed: 22 },
  { day: 'Oct 2', total: 700, delayed: 16 }, { day: 'Today', total: 1284, delayed: 37 },
]

export const EXCEPTION_MIX: { key: string; count: number; color: string }[] = [
  { key: 'trafficDelay', count: 10, color: '#111113' },
  { key: 'warehouse', count: 5, color: '#6c3bff' },
  { key: 'driverSchedule', count: 4, color: '#c4f03a' },
  { key: 'address', count: 3, color: '#909097' },
  { key: 'other', count: 2, color: '#d6d6d2' },
]

export const ANALYST_CONTRIBUTORS: { label: string; pct: number; color: string }[] = [
  { label: 'I-80 lane closure · Vallejo', pct: 71, color: 'bg-ff-black' },
  { label: 'Tracy DC dock congestion', pct: 18, color: 'bg-ff-brand-500' },
  { label: 'Driver hours limits', pct: 11, color: 'bg-ff-neutral-500' },
]

// ---- Documents -------------------------------------------------------------

export const DOCUMENT_FOLDERS: { key: string; icon: IconName; count: string; note: string; tone: 'neutral' | 'danger' | 'warning' }[] = [
  { key: 'bol', icon: 'fileText', count: '1,284', note: 'All current loads covered', tone: 'neutral' },
  { key: 'pod', icon: 'badgeCheck', count: '612', note: '3 missing today', tone: 'danger' },
  { key: 'invoices', icon: 'chatDots', count: '341', note: '$412.8k sent this month', tone: 'neutral' },
  { key: 'rateConf', icon: 'sliders', count: '96', note: '1 rate mismatch', tone: 'warning' },
  { key: 'driverDocs', icon: 'userGear', count: '64', note: '2 expiring in 45 days', tone: 'warning' },
]

export const DOCUMENTS: { file: string; meta: string; kind: 'pdf' | 'jpg'; type: string; shipment: string; by: string | null; requested?: string; date: string; time: string; status: 'verified' | 'missing' | 'review' }[] = [
  { file: 'BOL_SF-48291_…', meta: 'PDF · 284 KB', kind: 'pdf', type: 'Bill of lading', shipment: 'SF-48291', by: 'Marcus Johnson', date: 'Oct 3, 2026', time: '9:16 AM', status: 'verified' },
  { file: 'POD_SF-48640_…', meta: 'JPG · 1.2 MB', kind: 'jpg', type: 'Proof of delivery', shipment: 'SF-48640', by: 'Michael Thompson', date: 'Oct 3, 2026', time: '10:13 AM', status: 'verified' },
  { file: 'POD_SF-48530_…', meta: 'Requested by customer', kind: 'pdf', type: 'Proof of delivery', shipment: 'SF-48530', by: null, requested: 'Requested 10:41 AM', date: 'Oct 3, 2026', time: '', status: 'missing' },
  { file: 'RateConf_R-1042_…', meta: 'PDF · 112 KB · AI found 2 fields', kind: 'pdf', type: 'Rate confirmation', shipment: 'R-1042', by: 'James Whitaker', date: 'Oct 3, 2026', time: '8:02 AM', status: 'review' },
  { file: 'Dock_photo_Da…', meta: 'JPG · 2.4 MB', kind: 'jpg', type: 'Exception photo', shipment: 'SF-48612', by: 'Darnell Price', date: 'Oct 3, 2026', time: '11:02 AM', status: 'verified' },
]

export const UPLOAD_FILES: { name: string; note: string; state: 'filed' | 'needsShipment' | 'uploading' }[] = [
  { name: 'BOL_48291.pdf', note: 'Bill of lading · attached to SF-48291', state: 'filed' },
  { name: 'POD_0930_scan.jpg', note: 'Proof of delivery · SF-48117 · signed by M. Ruiz', state: 'filed' },
  { name: 'invoice_vertex_oct.pdf', note: 'Invoice · Vertex Commerce · no shipment number on it', state: 'needsShipment' },
  { name: 'lumper_receipt.jpg', note: 'Uploading · 81% · 1.8 MB', state: 'uploading' },
]

export const REQUEST_ASKS = ['Proof of delivery', 'Bill of lading', 'Lumper receipt', 'Scale ticket', 'Inspection photos']
export const REQUEST_DRIVERS: { name: string; note: string; tag: string; checked: boolean; disabled?: boolean }[] = [
  { name: 'Darnell Price', note: '2 PODs · SF-48590, SF-48602', tag: 'Oldest 2 days', checked: true },
  { name: 'Robert Kim', note: 'Lumper receipt · SF-49033', tag: '$85 to bill Vertex', checked: true },
  { name: 'Daniel Carter', note: 'Bill of lading · SF-49120', tag: 'Signed copy needed', checked: true },
  { name: 'Emily Rodriguez', note: 'POD · SF-49281', tag: 'Uploaded 4 min ago', checked: false, disabled: true },
]

// ---- Sandbox and schedule --------------------------------------------------

export const SANDBOX_DECISIONS: { shipment: string; text: string; tag: string; tone: 'success' | 'warning' | 'neutral' }[] = [
  { shipment: 'SF-48877', text: 'Relay at Stockton instead of paying overtime', tag: 'Saves $210', tone: 'success' },
  { shipment: 'SF-48902', text: 'Gave the load to Luis, 6 mi closer to pickup', tag: '−6 empty mi', tone: 'success' },
  { shipment: 'SF-48931', text: 'Wanted an 18 mi detour, blocked by your 15 mi limit', tag: 'Blocked', tone: 'warning' },
  { shipment: 'SF-48960', text: 'Same driver, left 20 min earlier to beat I-80 traffic', tag: 'On time', tone: 'success' },
]

export const PAUSE_REASONS_DEFAULT = 'Customer Agent sent two wrong ETAs to Acme Retail. Checking the data feed before we resume.'
