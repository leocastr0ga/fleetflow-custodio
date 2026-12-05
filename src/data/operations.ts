// Seed data for the Operations area. Values as rendered in the original (STRUCTURE.md §3.1–3.8, §3.33–3.36).
import type { IconName } from '../components/icons/icon-map'

export type ShipmentStatus = 'atRisk' | 'delayed' | 'inTransit' | 'outForDelivery' | 'pickedUp' | 'booked'
export type Risk = 'low' | 'medium' | 'high'

export interface Customer {
  name: string
  short: string
  color: string
  icon: IconName
  dark?: boolean
}

export const CUSTOMERS: Record<string, Customer> = {
  acme: { name: 'Acme Retail', short: 'Acme Retail', color: '#6c3bff', icon: 'package' },
  atlas: { name: 'Atlas Home Goods', short: 'Atlas Home Goods', color: '#f5a524', icon: 'warehouse' },
  vertex: { name: 'Vertex Commerce', short: 'Vertex Commerce', color: '#18a058', icon: 'flash' },
  northstar: { name: 'Northstar Supply', short: 'Northstar Supply', color: '#111113', icon: 'star', dark: true },
  bluepeak: { name: 'BluePeak Distribution', short: 'BluePeak Distribution', color: '#9b7bff', icon: 'layers' },
  summit: { name: 'Summit Foods', short: 'Summit Foods', color: '#f0484a', icon: 'fuel' },
  golden: { name: 'Golden State Grocers', short: 'Golden State Grocers', color: '#c4f03a', icon: 'storefront', dark: true },
}

export interface Shipment {
  id: string
  pallets: number
  weightLb: number
  customer: keyof typeof CUSTOMERS
  origin: string
  destination: string
  lane: string
  miles: number
  driver: string
  vehicle: string
  vehicleType: string
  status: ShipmentStatus
  statusMinutes?: number
  eta: string
  window: string
  late?: boolean
  risk: Risk
}

export const SHIPMENTS: Shipment[] = [
  { id: 'SF-48291', pallets: 14, weightLb: 8420, customer: 'acme', origin: 'Oakland, CA', destination: 'Sacramento, CA', lane: 'I-80 E', miles: 81, driver: 'Marcus Johnson', vehicle: 'V-204', vehicleType: 'Sleeper tractor', status: 'atRisk', eta: '3:49 PM', window: '3:00–3:30', late: true, risk: 'medium' },
  { id: 'SF-49281', pallets: 8, weightLb: 5100, customer: 'atlas', origin: 'Tracy, CA', destination: 'Pleasanton, CA', lane: 'I-580 W', miles: 24, driver: 'Emily Rodriguez', vehicle: 'V-118', vehicleType: "Box 26'", status: 'delayed', statusMinutes: 22, eta: '1:05 PM', window: '12:30–1:00', late: true, risk: 'high' },
  { id: 'SF-49120', pallets: 11, weightLb: 6980, customer: 'vertex', origin: 'Oakland, CA', destination: 'Fremont, CA', lane: 'I-880 S', miles: 26, driver: 'Daniel Carter', vehicle: 'V-162', vehicleType: 'Sleeper', status: 'inTransit', eta: '12:40 PM', window: '12:00–2:00', risk: 'low' },
  { id: 'SF-48977', pallets: 18, weightLb: 12300, customer: 'northstar', origin: 'Stockton, CA', destination: 'Sacramento, CA', lane: 'I-5 N', miles: 48, driver: 'Andre Williams', vehicle: 'V-231', vehicleType: 'Day cab', status: 'outForDelivery', eta: '12:04 PM', window: '11:30–12:30', risk: 'low' },
  { id: 'SF-48802', pallets: 6, weightLb: 3900, customer: 'bluepeak', origin: 'Napa, CA', destination: 'Benicia, CA', lane: 'SR-29 S', miles: 24, driver: 'Tyler Brooks', vehicle: 'V-090', vehicleType: "Box 24'", status: 'inTransit', eta: '12:15 PM', window: '12:00–1:00', risk: 'low' },
  { id: 'SF-48755', pallets: 4, weightLb: 2150, customer: 'acme', origin: 'San Francisco, CA', destination: 'Oakland, CA', lane: 'Bay Bridge', miles: 12, driver: 'Jasmine Lee', vehicle: 'V-145', vehicleType: 'Sprinter', status: 'pickedUp', eta: '12:35 PM', window: '12:00–1:00', risk: 'low' },
  { id: 'SF-49033', pallets: 9, weightLb: 5760, customer: 'summit', origin: 'Antioch, CA', destination: 'Walnut Creek, CA', lane: 'SR-4 W', miles: 21, driver: 'Robert Kim', vehicle: 'V-077', vehicleType: "Reefer 53'", status: 'inTransit', eta: '12:05 PM', window: '12:00–12:30', risk: 'medium' },
  { id: 'SF-49305', pallets: 10, weightLb: 6300, customer: 'golden', origin: 'Stockton, CA', destination: 'Fremont, CA', lane: 'I-880 S', miles: 62, driver: 'Luis Hernandez', vehicle: 'V-118', vehicleType: "Box 26'", status: 'booked', eta: '2:40 PM', window: '2:00–3:00', risk: 'low' },
]

export const KPI_OVERVIEW = [
  { key: 'active', value: '1,284', delta: '+8.4%', tone: 'success', sub: 'vs 1,184 last Saturday' },
  { key: 'inTransit', value: '842', delta: '65.6%', tone: 'neutral', sub: '214 vehicles on road' },
  { key: 'delivered', value: '612', delta: '+11%', tone: 'success', sub: 'on pace for 1,040' },
  { key: 'delayed', value: '37', delta: '+6', tone: 'danger', sub: 'since 9:00 AM' },
  { key: 'atRisk', value: '18', delta: 'aiWatching', tone: 'ai', sub: 'may miss their window' },
  { key: 'exceptions', value: '24', delta: '4critical', tone: 'danger', sub: '7 high · 13 open' },
] as const

export const BRIEF_CAUSES = [
  { key: 'routeDelays', pct: 100, n: '07' },
  { key: 'dockBacklog', pct: 71, n: '05' },
  { key: 'scheduleConflicts', pct: 57, n: '04' },
  { key: 'missingConfirmations', pct: 29, n: '02' },
] as const

export const DISPATCH_TIMELINE = [
  { driver: 'Marcus J.', code: 'SF-48291', initials: 'MJ', blocks: [{ from: 8, to: 12.6, label: '48291', tone: 'brand', start: 8 }], pre: '48117' },
  { driver: 'Emily R.', code: 'SF-49281', initials: 'ER', blocks: [{ from: 9.5, to: 13.2, label: '49281', tone: 'danger' }], pre: '49102' },
  { driver: 'Luis H.', code: 'Available', initials: 'LH', blocks: [{ from: 10.6, to: 13.2, label: '49305', tone: 'ai' }], pre: '48874' },
] as const

// Live network / dispatch map pins (viewBox 1000 x 600).
export interface MapPinSeed { id: string; x: number; y: number; kind: 'warehouse' | 'drop' | 'vehicle' | 'alert' | 'stop'; tone?: 'ontime' | 'warn' | 'danger' | 'ai' | 'brand'; label?: string; num?: number }

export const NETWORK_PINS: MapPinSeed[] = [
  { id: 'oak', x: 690, y: 330, kind: 'warehouse', label: 'Oakland DC' },
  { id: 'sac', x: 880, y: 90, kind: 'warehouse', label: 'Sacramento Hub' },
  { id: 'stk', x: 920, y: 240, kind: 'warehouse', label: 'Stockton Cross-dock' },
  { id: 'acme', x: 520, y: 300, kind: 'drop', tone: 'ontime', label: 'Acme Retail' },
  { id: 'vertex', x: 600, y: 470, kind: 'drop', tone: 'ontime', label: 'Vertex Commerce' },
  { id: 'atlas', x: 760, y: 380, kind: 'drop', tone: 'warn', label: 'Atlas Home Goods' },
  { id: 'northstar', x: 430, y: 180, kind: 'drop', tone: 'ontime', label: 'Northstar Supply' },
  { id: 'v1', x: 330, y: 260, kind: 'vehicle', tone: 'ontime' },
  { id: 'v2', x: 480, y: 420, kind: 'vehicle', tone: 'warn' },
  { id: 'v3', x: 740, y: 150, kind: 'vehicle', tone: 'ontime' },
  { id: 'sf48291', x: 330, y: 380, kind: 'alert', tone: 'danger', label: 'SF-48291' },
  { id: 'sf49120', x: 560, y: 200, kind: 'vehicle', tone: 'ai' },
]

export const ROUTE_STOPS_OVERVIEW = [
  { key: 'oakland', time: '09:48', state: 'done' },
  { key: 'richmond', time: '10:41', state: 'done' },
  { key: 'truck', time: '', state: 'current' },
  { key: 'fairfield', time: '12:55', state: 'todo' },
  { key: 'sacramento', time: '15:49', state: 'end' },
] as const

// R-1042 East Bay loop (Edit stops modal order).
export interface RouteStop { num: number; customer: keyof typeof CUSTOMERS; name: string; city: string; window: string; eta: string; note?: 'movedUp' | 'late' | 'early' }

export const ROUTE_STOPS: RouteStop[] = [
  { num: 1, customer: 'acme', name: 'Acme', city: 'Emeryville', window: '7:00–9:00', eta: '7:24 AM', note: 'movedUp' },
  { num: 2, customer: 'vertex', name: 'Vertex', city: 'Berkeley', window: '7:30–10:00', eta: '7:52 AM' },
  { num: 3, customer: 'bluepeak', name: 'BluePeak', city: 'Richmond', window: '9:00–11:00', eta: '8:31 AM' },
  { num: 4, customer: 'golden', name: 'Golden State', city: 'Pinole', window: '9:00–11:00', eta: '9:05 AM', note: 'movedUp' },
  { num: 5, customer: 'atlas', name: 'Atlas', city: 'Hercules', window: '9:30–12:00', eta: '9:34 AM' },
  { num: 6, customer: 'northstar', name: 'Northstar', city: 'Vallejo', window: '10:00–12:00', eta: '10:12 AM' },
  { num: 7, customer: 'summit', name: 'Summit', city: 'Benicia', window: '10:30–12:30', eta: '10:48 AM' },
  { num: 8, customer: 'bluepeak', name: 'Harbor', city: 'Martinez', window: '11:00–1:00', eta: '11:26 AM', note: 'late' },
  { num: 9, customer: 'acme', name: 'Acme', city: 'Concord', window: '12:00–2:00', eta: '12:11 PM' },
  { num: 10, customer: 'vertex', name: 'Vertex', city: 'Walnut Creek', window: '12:30–2:30', eta: '12:50 PM' },
  { num: 11, customer: 'atlas', name: 'Atlas', city: 'Pleasanton', window: '1:00–3:00', eta: '1:18 PM' },
]

export const ROUTE_STOPS_EDIT = [
  { num: 1, name: 'Acme · Emeryville', window: '7:00 to 9:00', eta: '7:24 AM' },
  { num: 2, name: 'Vertex · Berkeley', window: '7:30 to 10:00', eta: '7:52 AM' },
  { num: 3, name: 'BluePeak · Richmond', window: '9:00 to 11:00', eta: '8:31 AM' },
  { num: 4, name: 'Atlas · Hercules', window: '9:30 to 12:00', eta: '8:58 AM', early: true },
  { num: 5, name: 'Golden State · Pinole', window: '9:00 to 11:00', eta: '9:21 AM' },
  { num: 6, name: 'Northstar · Vallejo', window: '10:00 to 12:00', eta: '10:18 AM' },
  { num: 7, name: 'Summit · Benicia', window: '10:30 to 12:30', eta: '10:54 AM' },
  { num: 8, name: 'Harbor · Martinez', window: '11:00 to 1:00', eta: '11:32 AM' },
  { num: 9, name: 'Acme · Concord', window: '12:00 to 2:00', eta: '12:11 PM' },
  { num: 10, name: 'Vertex · Walnut Creek', window: '12:30 to 2:30', eta: '12:50 PM' },
]

export const ROUTE_COMPARISON = [
  { key: 'distance', current: '86.0 mi', optimized: '79.8 mi', change: '−7.2%', good: true },
  { key: 'driveTime', current: '6h 24m', optimized: '5h 58m', change: '−26 min', good: true },
  { key: 'fuelCost', current: '$96.40', optimized: '$89.10', change: '−$7.30', good: true },
  { key: 'stopsInWindow', current: '9 of 11', optimized: '11 of 11', change: '+2', good: true },
  { key: 'co2', current: '118 kg', optimized: '109 kg', change: '−7.6%', good: true },
] as const

export const EXCEPTIONS = [
  { id: 'EX-2291', severity: 'critical', time: '11:48 AM', shipment: 'SF-48612', title: 'Failed delivery · no receiver', customer: 'Atlas Home Goods · Davis', impact: '+1 day', impactSub: 'Redelivery $180', agent: 'exception', recommendation: 'Rebook 8:00 AM slot and text s…', owner: 'Priya N.', status: 'needsApproval' },
  { id: 'EX-2290', severity: 'critical', time: '11:32 AM', shipment: 'SF-48291', title: 'Delivery likely to miss window', customer: 'Acme Retail · Sacramento', impact: '+47 min', impactSub: 'Window 3:00–3:30 PM', agent: 'route', recommendation: 'Reroute via I-680 and notify cus…', owner: 'James W.', status: 'inReview' },
  { id: 'EX-2289', severity: 'high', time: '11:20 AM', shipment: 'SF-49281', title: 'Dock appointment conflict', customer: 'Atlas Home Goods · Pleasanton', impact: '+22 min', impactSub: 'Window 12:30–1:00 PM', agent: 'dispatch', recommendation: 'Reassign to Luis Hernandez, sa…', owner: 'James W.', status: 'needsApproval' },
  { id: 'EX-2288', severity: 'high', time: '10:58 AM', shipment: 'SF-49033', title: 'Reefer temperature drift', customer: 'Summit Foods · Walnut Creek', impact: '36.8°F', impactSub: 'Limit 38°F', agent: 'fleet', recommendation: 'Pre-cool check at next stop, ale…', owner: 'Kevin O.', status: 'monitoring' },
  { id: 'EX-2287', severity: 'high', time: '10:41 AM', shipment: 'SF-48530', title: 'Missing proof of delivery', customer: 'Northstar Supply · Antioch', impact: '$2,140 hold', impactSub: 'Delivered 9:52 AM', agent: 'customer', recommendation: 'Requested POD photo from driv…', owner: 'Priya N.', status: 'autoResolving' },
  { id: 'EX-2286', severity: 'medium', time: '10:22 AM', shipment: 'SF-49120', title: 'Driver hours conflict', customer: 'Vertex Commerce · Fremont', impact: '41 min left', impactSub: 'After stop 2 of 3', agent: 'dispatch', recommendation: 'Hand final stop to relay driver in…', owner: 'James W.', status: 'inReview' },
  { id: 'EX-2285', severity: 'medium', time: '10:05 AM', shipment: 'SF-48802', title: 'Address validation failed', customer: 'BluePeak Distribution · Benicia', impact: 'Hold', impactSub: 'Awaiting address', agent: 'customer', recommendation: 'Confirmed dock address with store…', owner: 'Priya N.', status: 'autoResolving' },
] as const

export const EXCEPTION_RULES = [
  { key: 'reefer', when: 'Reefer above 38°F for 10 min', then: 'High · book the nearest reefer tech', mode: 'askFirst', on: true },
  { key: 'noReceiver', when: 'No receiver after 20 min on site', then: 'Critical · hold freight and offer the next 3 slots', mode: 'askFirst', on: true },
  { key: 'eta', when: 'ETA slips 30 min past the window', then: 'Medium · draft an update to the customer', mode: 'automatic', on: true },
  { key: 'hours', when: 'Driver within 30 min of the hours limit', then: 'High · find a relief driver nearby', mode: 'askFirst', on: true },
  { key: 'fuel', when: 'Fuel below 15% with over 60 mi left', then: 'Low · route to the nearest WEX station', mode: 'automatic', on: true },
  { key: 'detention', when: 'Detention over 2 hours at a dock', then: 'Medium · start detention billing', mode: 'draft', on: true },
] as const

export const DISPATCH_QUEUE = [
  { id: 'SF-48291', status: 'atRisk', customer: 'acme', pallets: 14, origin: 'Oakland, CA', destination: 'Sacramento, CA', t1: '09:14', t2: '15:49', driver: 'Marcus Johnson', risk: 'medium' },
  { id: 'SF-49281', status: 'delayed', customer: 'atlas', pallets: 8, origin: 'Tracy, CA', destination: 'Pleasanton, CA', t1: '10:05', t2: '13:05', driver: 'Emily Rodriguez', risk: 'high' },
  { id: 'SF-49305', status: 'booked', customer: 'golden', pallets: 10, origin: 'Stockton, CA', destination: 'Fremont, CA', t1: '11:10', t2: '14:40', driver: '', risk: 'low' },
] as const

export const ASSIGN_LOADS = [
  { id: 'SF-49436', customer: 'Acme Retail', lane: 'Sacramento DC → Oakland DC · pickup 4:30 PM · 88 mi', fit: 97, best: true, note: 'Fills his empty run home to Oakland' },
  { id: 'SF-49441', customer: 'Golden State Grocers', lane: 'West Sacramento → Stockton · pickup 5:00 PM · 52 mi', fit: 82, note: 'Ends 60 mi from Oakland' },
  { id: 'SF-49447', customer: 'Summit Foods', lane: 'Sacramento → San Jose · pickup 6:30 PM · 120 mi', fit: 0, over: true, note: 'Needs 5h 10m · he has 4h 48m left' },
] as const

export const AUTO_ASSIGN = [
  { id: 'SF-49305', lane: 'Stockton → Fremont', driver: 'Luis Hernandez', why: '4.2 mi to pickup · 7h 40m left', fit: 96, checked: true },
  { id: 'SF-49412', lane: 'Oakland → San Jose', driver: 'Michael Thompson', why: 'Free at 11:30 AM in Oakland', fit: 94, checked: true },
  { id: 'SF-49318', lane: 'Tracy → Modesto', driver: 'Emily Rodriguez', why: 'Already at Tracy DC · 5h 10m left', fit: 91, checked: true },
  { id: 'SF-49322', lane: 'Oakland → Hayward', driver: 'Andre Williams', why: 'Back in Oakland at 1:10 PM', fit: 88, checked: true },
  { id: 'SF-49311', lane: 'Oakland → San Jose', driver: 'Darnell Price', why: 'Vertex needs a dock slot first', fit: 0, checked: false, blocked: true },
  { id: 'SF-49330', lane: 'Richmond → Concord', driver: 'Tyler Brooks', why: 'Back in Richmond at 12:40 PM', fit: 87, checked: true },
  { id: 'SF-49337', lane: 'Hayward → Livermore', driver: 'Daniel Carter', why: '3.1 mi to pickup · 6h 05m left', fit: 86, checked: true },
  { id: 'SF-49344', lane: 'Fremont → Oakland', driver: 'Ana Ruiz', why: 'Idle at Fremont DC · 8h left', fit: 85, checked: true },
  { id: 'SF-49351', lane: 'Vallejo → Sacramento', driver: 'Sam Ortiz', why: 'Finishes Vallejo at 12:15 PM', fit: 83, checked: true },
  { id: 'SF-49358', lane: 'Stockton → Tracy', driver: 'Chris Morales', why: '2.8 mi to pickup · 7h 20m left', fit: 82, checked: true },
  { id: 'SF-49363', lane: 'Napa → Benicia', driver: 'Priya Nair', why: 'Next to Napa DC · 5h 50m left', fit: 80, checked: true },
  { id: 'SF-49369', lane: 'Berkeley → Emeryville', driver: 'Jordan Lee', why: 'Free after 1:00 PM · 9h left', fit: 79, checked: true },
] as const

export const REASSIGN_OPTIONS = [
  { key: 'lauren', name: 'Lauren Diaz', detail: 'Oakland · shares V-118 on split shifts', meta: '98% on time · Class A', tag: 'bestFit' },
  { key: 'marcus', name: 'Marcus Johnson', detail: 'Keeps V-204 · current driver', meta: 'No change', tag: 'current' },
  { key: 'kyle', name: 'Kyle Dawson', detail: 'Starts Mon, Oct 12 · onboarding', meta: 'Checks not finished', tag: 'notReady', disabled: true },
] as const

export const SHIPMENT_DETAIL = {
  id: 'SF-48291',
  customer: 'acme',
  po: '77341 · 5531',
  pickup: '09:14 · Dock 4',
  trailer: "53′ reefer TR-5531",
  positions: { used: 14, total: 26 },
  weight: { used: '8,420', total: '44,000' },
  documents: 3,
  timeline: [
    { time: '09:14', text: 'Shipment picked up', state: 'done' },
    { time: '09:48', text: 'Departed Oakland DC', state: 'done' },
    { time: '10:41', text: 'Passed Richmond checkpoint', state: 'done' },
    { time: '12:55', text: 'Fairfield · planned stop', state: 'todo' },
    { time: '15:49', text: 'Acme · Sacramento ETA', state: 'todo' },
  ],
} as const

export const ACTIVE_VEHICLES = [
  { id: 'V-204', shipment: 'SF-48291', driver: 'Marcus Johnson', mph: 38, vs: '−24% vs plan', status: 'atRisk', place: 'I-80 E · Vallejo', progress: 62 },
  { id: 'V-118', shipment: 'SF-49281', driver: 'Emily Rodriguez', mph: 0, vs: 'Dwell 42 min', status: 'delayed', place: 'Tracy DC', progress: 18 },
  { id: 'V-162', shipment: 'SF-49120', driver: 'Daniel Carter', mph: 54, vs: 'On plan', status: 'inTransit', place: 'I-880 S · Hayward', progress: 71 },
  { id: 'V-231', shipment: 'SF-48977', driver: 'Andre Williams', mph: 22, vs: 'Arriving', status: 'outForDelivery', place: 'I-5 N · Stockton', progress: 40 },
  { id: 'V-090', shipment: 'SF-48802', driver: 'Tyler Brooks', mph: 47, vs: 'On plan', status: 'inTransit', place: 'SR-29 S · Napa', progress: 33 },
  { id: 'V-077', shipment: 'SF-49033', driver: 'Robert Kim', mph: 51, vs: 'On plan', status: 'inTransit', place: 'SR-4 W · Pittsburg', progress: 56 },
] as const

export const TRACKING_FILTERS = { all: 214, moving: 186, alerts: 7 } as const
