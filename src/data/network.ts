// Sample data for the Network area (drivers, vehicles, customers, inbox).
// Values are as rendered in the original demo (docs/extraction/screens). Pre-formatted strings on purpose.

export type DriverStatus = 'driving' | 'loading' | 'available' | 'break' | 'offDuty'

export interface DriverRow {
  id: string
  name: string
  code: string
  status: DriverStatus
  location: string
  locationNote: string
  locationNoteTone?: 'muted' | 'danger'
  shipment: string
  onTime: number
  hours: string
  hoursLimit: string
  hoursPct: number
  vehicle: string
  vehicleType: string
  rating: string
}

export const DRIVERS: DriverRow[] = [
  { id: 'marcus-johnson', name: 'Marcus Johnson', code: 'DRV-2081', status: 'driving', location: 'I-80 E · Vallejo', locationNote: 'Updated 1 min ago', shipment: 'SF-48291', onTime: 96.4, hours: '6h 12m', hoursLimit: '11h', hoursPct: 56, vehicle: 'V-204', vehicleType: 'Sleeper tractor', rating: '4.9' },
  { id: 'emily-rodriguez', name: 'Emily Rodriguez', code: 'DRV-2114', status: 'loading', location: 'Tracy DC · Dock 7', locationNote: 'Dwell 42 min', locationNoteTone: 'danger', shipment: 'SF-49281', onTime: 93.8, hours: '4h 05m', hoursLimit: '11h', hoursPct: 37, vehicle: 'V-118', vehicleType: "Box truck 26'", rating: '4.7' },
  { id: 'daniel-carter', name: 'Daniel Carter', code: 'DRV-2047', status: 'driving', location: 'I-880 S · Hayward', locationNote: 'Updated 1 min ago', shipment: 'SF-49120', onTime: 97.1, hours: '5h 20m', hoursLimit: '11h', hoursPct: 48, vehicle: 'V-162', vehicleType: 'Day cab', rating: '4.8' },
  { id: 'andre-williams', name: 'Andre Williams', code: 'DRV-2093', status: 'driving', location: 'West Sacramento', locationNote: 'Arriving in 6 min', shipment: 'SF-48977', onTime: 98.2, hours: '8h 48m', hoursLimit: '11h', hoursPct: 80, vehicle: 'V-231', vehicleType: 'Day cab', rating: '4.9' },
  { id: 'luis-hernandez', name: 'Luis Hernandez', code: 'DRV-2126', status: 'available', location: 'Stockton Cross-dock', locationNote: 'Next pickup 2:40 PM', shipment: 'SF-49305', onTime: 95.5, hours: '3h 20m', hoursLimit: '11h', hoursPct: 30, vehicle: 'V-212', vehicleType: 'Day cab', rating: '4.8' },
  { id: 'robert-kim', name: 'Robert Kim', code: 'DRV-2068', status: 'driving', location: 'SR-4 W · Concord', locationNote: 'Updated 2 min ago', shipment: 'SF-49033', onTime: 94.9, hours: '5h 02m', hoursLimit: '11h', hoursPct: 46, vehicle: 'V-077', vehicleType: "Reefer 53'", rating: '4.6' },
  { id: 'jasmine-lee', name: 'Jasmine Lee', code: 'DRV-2139', status: 'break', location: 'Oakland · Jack London', locationNote: 'Break · 25 min', shipment: 'SF-48755', onTime: 97.6, hours: '4h 30m', hoursLimit: '11h', hoursPct: 41, vehicle: 'V-145', vehicleType: 'Day cab', rating: '4.9' },
]

export const DRIVER_TABS: { key: 'all' | DriverStatus; count: number }[] = [
  { key: 'all', count: 64 },
  { key: 'driving', count: 30 },
  { key: 'loading', count: 6 },
  { key: 'available', count: 9 },
  { key: 'break', count: 3 },
  { key: 'offDuty', count: 16 },
]

/* Driver detail: Marcus Johnson */
export const MARCUS = {
  name: 'Marcus Johnson',
  code: 'DRV-2081',
  license: 'CDL-A',
  homeBase: 'Oakland DC',
  shipment: 'SF-48291',
  customer: 'Acme Retail',
  pallets: '14 pallets',
  etaNow: '15:49',
  withDetour: '15:18',
  detourMinutes: '−31 min',
  hos: [
    { key: 'driving', value: '6h 12m of 11h', pct: 56, tone: 'ink' },
    { key: 'onDuty', value: '7h 40m of 14h', pct: 55, tone: 'ink' },
    { key: 'cycle', value: '52h of 70h', pct: 74, tone: 'warn' },
  ] as const,
  onTime: '96.4%',
  rating: '4.9',
  deliveries: '162',
  safety: '98',
  profile: [
    { key: 'phone', value: '(510) 555-0148' },
    { key: 'homeBase', value: 'Oakland DC' },
    { key: 'hired', value: 'Jun 2019 · 7 yrs' },
    { key: 'cdl', value: 'Expires Aug 2027' },
    { key: 'endorsements', value: 'Tanker · Doubles' },
  ],
  recent: [
    { id: 'SF-48105', route: 'Acme Retail · Oakland → Sacramento', when: 'Oct 2 · 2:58 PM', onTime: true },
  ],
}

/* Vehicles */
export interface VehicleCard {
  unit: string
  model: string
  status: 'needsCheck' | 'inService' | 'inShop'
  health?: number
  driver: string | null
  fuelPct: number
  odometer: string
  service: string
  serviceTone: 'danger' | 'warn' | 'neutral'
  location: string
  tint: string
}

export const VEHICLES: VehicleCard[] = [
  { unit: 'V-077', model: '2022 Freightliner Cascadia · Reefer', status: 'needsCheck', health: 64, driver: 'Robert Kim', fuelPct: 41, odometer: '118,760 mi', service: 'Due today', serviceTone: 'danger', location: 'On SF-49033 · I-5 N, Lodi', tint: 'bg-ff-danger-500' },
  { unit: 'V-231', model: '2024 Volvo VNL 760 · Sleeper', status: 'inService', health: 72, driver: 'Andre Williams', fuelPct: 22, odometer: '91,330 mi', service: 'Tires 4/32 in', serviceTone: 'warn', location: 'I-80 W · Davis · 58 mph', tint: 'bg-ff-brand-500' },
  { unit: 'V-311', model: '2022 Peterbilt 389 · Sleeper', status: 'inShop', driver: null, fuelPct: 90, odometer: '102,215 mi', service: 'Back Oct 4', serviceTone: 'neutral', location: 'Westbay shop · Oakland', tint: 'bg-ff-neutral-500' },
  { unit: 'V-204', model: '2023 Peterbilt 389 · Sleeper', status: 'inService', health: 86, driver: 'Marcus Johnson', fuelPct: 64, odometer: '82,420 mi', service: 'PM-B in 12 d', serviceTone: 'warn', location: 'I-80 E · Vallejo · 38 mph', tint: 'bg-ff-brand-700' },
  { unit: 'V-162', model: '2023 Kenworth T680 · Day cab', status: 'inService', health: 95, driver: 'Daniel Carter', fuelPct: 58, odometer: '74,905 mi', service: 'Back Oct 9', serviceTone: 'neutral', location: 'I-880 S · Hayward · 61 mph', tint: 'bg-ff-success-500' },
  { unit: 'V-145', model: '2021 Volvo VNL 860 · Day cab', status: 'inService', health: 93, driver: 'Jasmine Lee', fuelPct: 73, odometer: '131,088 mi', service: 'Oil due Oct 11', serviceTone: 'warn', location: 'Oakland · Jack London', tint: 'bg-ff-warning-500' },
]

export const VEHICLE_FILTERS: { key: string; count: number }[] = [
  { key: 'all', count: 86 },
  { key: 'inService', count: 74 },
  { key: 'inShop', count: 5 },
  { key: 'serviceDue', count: 6 },
  { key: 'lowFuel', count: 3 },
  { key: 'reefers', count: 18 },
]

export const VEHICLE_AGENT_ITEMS = [
  { unit: 'V-077', title: 'Service V-077 reefer unit today', body: 'Compressor runs 38% longer than baseline. Temperature drift on SF-49033.', impact: 'Protects a $12.4k load' },
  { unit: 'V-231', title: 'Swap V-231 drive tires at Stockton', body: 'Tread at 4/32" with two long hauls booked this week.', impact: 'Avoids a 6h roadside stop' },
  { unit: 'V-118', title: 'Move V-118 brake service to Tuesday', body: 'Pad wear is trending up on the Tracy run. Tuesday has an open bay.', impact: 'Keeps the Thursday loads on time' },
]

/* Vehicle detail: V-204. Engine hours for the last 14 days (driving, idle), in minutes. */
export const V204 = {
  unit: 'V-204',
  model: '2023 Peterbilt 389 · Sleeper',
  driver: 'Marcus Johnson',
  location: 'I-80 E · Vallejo · 38 mph',
  plate: 'CA 8XKT214 · 1XPBD49X1PD823114',
  modelYear: '2023 · Class 8 tractor',
  homeBase: 'Oakland DC',
  odometer: '82,420 mi',
  odometerNote: '+1,940 this month',
  fuel: '64%',
  fuelNote: '412 mi range',
  utilization: '88%',
  utilizationNote: 'fleet average 82%',
  costPerMile: '$1.92',
  costNote: '−$0.08 vs Aug',
  nextService: '12 days',
  nextServiceNote: 'PM-B · Oct 15',
  health: 86,
  engine: {
    labels: ['Sep 21', 'Sep 22', 'Sep 23', 'Sep 24', 'Sep 25', 'Sep 26', 'Sep 28', 'Sep 29', 'Sep 30', 'Oct 1', 'Oct 2', 'Oct 3', 'Oct 4', 'Oct 5'],
    driving: [9.4, 10.6, 10.1, 9.8, 10.9, 10.2, 10.4, 10.7, 9.6, 10.3, 11.1, 10.0, 9.9, 10.2],
    idle: [0.6, 0.4, 0.7, 0.5, 0.8, 0.6, 0.5, 0.9, 0.5, 0.6, 0.7, 0.4, 0.8, 0.5],
  },
  history: [
    { key: 'pmBrakes', date: 'Oct 15', icon: 'calendar' as const, tone: 'warn' as const },
    { key: 'axleTires', date: 'Aug 28', icon: 'check' as const, tone: 'ok' as const },
    { key: 'pmAOil', date: 'Jul 2', icon: 'check' as const, tone: 'ok' as const },
    { key: 'dot', date: 'May 19', icon: 'shield' as const, tone: 'ok' as const },
  ],
}

/* Customers */
export interface CustomerRow {
  id: string
  company: string
  segment: string
  icon: 'box' | 'star' | 'bolt' | 'building' | 'layers'
  tint: string
  contact: string
  contactRole: string
  active: number
  completed: number
  onTime: number
  revenue: string
  lastWhen: string
  lastChannel: string
  lastAi?: boolean
  status: 'active' | 'atRisk' | 'growing'
}

export const CUSTOMERS: CustomerRow[] = [
  { id: 'acme-retail', company: 'Acme Retail', segment: 'Enterprise · 6 locations', icon: 'box', tint: 'bg-ff-brand-500', contact: 'Sarah Mitchell', contactRole: 'VP Supply Chain', active: 12, completed: 284, onTime: 94.0, revenue: '$412.8k', lastWhen: 'Today', lastChannel: 'Email · 11:41 AM', status: 'active' },
  { id: 'northstar-supply', company: 'Northstar Supply', segment: 'Enterprise · 4 DCs', icon: 'star', tint: 'bg-ff-black', contact: 'David Morgan', contactRole: 'Director of Logistics', active: 22, completed: 341, onTime: 97.2, revenue: '$318.4k', lastWhen: 'Today', lastChannel: 'Call · 9:12 AM', status: 'active' },
  { id: 'vertex-commerce', company: 'Vertex Commerce', segment: 'Mid-market · 3 sites', icon: 'bolt', tint: 'bg-ff-success-500', contact: 'Rachel Adams', contactRole: 'Operations Manager', active: 9, completed: 198, onTime: 96.5, revenue: '$276.1k', lastWhen: 'Yesterday', lastChannel: 'Portal · 4:48 PM', status: 'active' },
  { id: 'atlas-home-goods', company: 'Atlas Home Goods', segment: 'Mid-market · 9 stores', icon: 'building', tint: 'bg-ff-warning-500', contact: 'Thomas Reed', contactRole: 'Receiving Lead', active: 8, completed: 162, onTime: 91.4, revenue: '$198.6k', lastWhen: 'Today', lastChannel: 'AI draft · 11:52 AM', lastAi: true, status: 'atRisk' },
  { id: 'bluepeak-distribution', company: 'BluePeak Distribution', segment: 'Mid-market · 2 DCs', icon: 'layers', tint: 'bg-ff-ai-400', contact: 'Amara Okafor', contactRole: 'Logistics Coordinator', active: 6, completed: 121, onTime: 95.8, revenue: '$154.2k', lastWhen: 'Today', lastChannel: 'Email · 9:44 AM', status: 'growing' },
]

export const CUSTOMER_AGENT_CARDS = [
  { key: 'risk', tag: 'risk', tagTone: 'warn' as const, customer: 'Atlas Home Goods', icon: 'building' as const, tint: 'bg-ff-warning-500', text: 'On-time fell to 91.4% after two store closures. Weekly SLA at risk.', action: 'openBrief' as const, to: 'atlas-home-goods' },
  { key: 'growth', tag: 'growth', tagTone: 'lime' as const, customer: 'BluePeak Distribution', icon: 'layers' as const, tint: 'bg-ff-ai-400', text: 'Volume up 18% in 30 days. Ready for a dedicated Concord lane.', action: 'draftProposal' as const, to: 'bluepeak-distribution' },
  { key: 'service', tag: 'service', tagTone: 'brand' as const, customer: 'Summit Foods', icon: 'factory' as const, tint: 'bg-ff-danger-500', text: 'Two reefer temperature questions this week. Share live temp tracking.', action: 'sendTracking' as const, to: 'summit-foods' },
]

export const ACME = {
  name: 'Acme Retail',
  segment: 'Enterprise',
  score: 86,
  owner: 'Priya Nair',
  customerSince: 'Mar 2021',
  contract: 'Dedicated + LTL · renews Mar 2027',
  paymentTerms: 'Net 30 · $0 overdue',
  locations: '6 · Bay Area + Sacramento',
  prefers: 'Email before 2 PM',
  contacts: [
    { name: 'Sarah Mitchell', role: 'VP Supply Chain', primary: true },
    { name: 'Ethan Cole', role: 'Receiving Manager · Sacramento', primary: false },
    { name: 'Zoe Turner', role: 'Accounts Payable', primary: false },
  ],
  onTime: [
    { d: 'Sep 4', v: 95.4 }, { d: 'Sep 5', v: 94.8 }, { d: 'Sep 6', v: 95.9 }, { d: 'Sep 7', v: 95.1 }, { d: 'Sep 8', v: 94.2 },
    { d: 'Sep 9', v: 93.9 }, { d: 'Sep 10', v: 95.6 }, { d: 'Sep 11', v: 96.2 }, { d: 'Sep 12', v: 96.8 }, { d: 'Sep 13', v: 95.9 },
    { d: 'Sep 14', v: 95.2 }, { d: 'Sep 15', v: 94.6 }, { d: 'Sep 16', v: 93.6 }, { d: 'Sep 17', v: 94.9 }, { d: 'Sep 18', v: 95.7 },
    { d: 'Sep 19', v: 95.1 }, { d: 'Sep 20', v: 94.4 }, { d: 'Sep 21', v: 95.3 }, { d: 'Sep 22', v: 94.7 }, { d: 'Sep 23', v: 94.1 },
    { d: 'Sep 24', v: 95.0 }, { d: 'Sep 25', v: 94.5 }, { d: 'Sep 26', v: 93.8 }, { d: 'Sep 27', v: 94.9 }, { d: 'Sep 28', v: 93.6 },
    { d: 'Sep 29', v: 94.6 }, { d: 'Sep 30', v: 95.2 }, { d: 'Oct 1', v: 94.8 }, { d: 'Oct 2', v: 95.0 }, { d: 'Oct 3', v: 94.8 },
  ],
}

/** Detail record for any customer in CUSTOMERS, same shape as ACME. Acme keeps its own seeded record. */
export type CustomerDetail = typeof ACME

export function customerDetail(row: CustomerRow): CustomerDetail {
  if (row.id === 'acme-retail') return ACME
  const seed = row.id.split('').reduce((n, c) => n + c.charCodeAt(0), 0)
  const base = row.onTime
  return {
    name: row.company,
    segment: row.segment,
    score: Math.max(50, Math.min(99, Math.round(base * 0.9))),
    owner: 'Priya Nair',
    customerSince: ['Jan 2022', 'Jun 2023', 'Sep 2021', 'Feb 2024'][seed % 4],
    contract: 'Dedicated + LTL · renews Mar 2027',
    paymentTerms: 'Net 30 · $0 overdue',
    locations: `${2 + (seed % 5)} · Bay Area + Sacramento`,
    prefers: 'Email before 2 PM',
    contacts: [
      { name: row.contact, role: row.contactRole, primary: true },
      { name: 'Operations desk', role: 'Shared inbox', primary: false },
    ],
    onTime: Array.from({ length: 30 }, (_, i) => {
      const wobble = (((i * 37 + seed) % 11) - 5) * 0.25
      const day = 4 + i
      return { d: day <= 30 ? `Sep ${day}` : `Oct ${day - 30}`, v: Math.round((base + wobble) * 10) / 10 }
    }),
  }
}

/* Communication */
export interface Thread {
  id: string
  name: string
  role: string
  subject: string
  subjectTone: 'brand' | 'muted'
  preview: string
  when: string
  kind: 'customers' | 'drivers' | 'internal' | 'ai'
}

export const THREADS: Thread[] = [
  { id: 'atlas-home-goods', name: 'Thomas Reed', role: 'Receiving Lead', subject: 'Atlas Home Goods · SF-48612', subjectTone: 'brand', preview: 'AI draft waiting for approval: Hi Thomas, our driver reached your Davis store…', when: '11:52 AM', kind: 'ai' },
  { id: 'acme-retail', name: 'Sarah Mitchell', role: 'VP Supply Chain · Acme Retail', subject: 'Acme Retail · SF-48291', subjectTone: 'brand', preview: 'Thanks. If it lands after 3:30 we would need to move it to tomorrow at 8 AM.', when: '11:41 AM', kind: 'customers' },
  { id: 'northstar-supply', name: 'David Morgan', role: 'Director of Logistics', subject: 'Northstar Supply · Booking', subjectTone: 'brand', preview: "Can we add 6 pallets to Thursday's Stockton run?", when: '9:58 AM', kind: 'customers' },
  { id: 'bluepeak-distribution', name: 'Amara Okafor', role: 'Logistics Coordinator', subject: 'BluePeak Distribution · SF-49340', subjectTone: 'brand', preview: 'Please move SF-49340 to tomorrow morning if possible.', when: '9:44 AM', kind: 'customers' },
  { id: 'vertex-commerce', name: 'Rachel Adams', role: 'Operations Manager', subject: 'Vertex Commerce · SF-48640', subjectTone: 'brand', preview: 'POD received, thank you for the quick turnaround!', when: 'Yesterday', kind: 'customers' },
  { id: 'summit-foods', name: 'Chloe Martin', role: 'Quality Lead', subject: 'Summit Foods · SF-49102', subjectTone: 'brand', preview: 'Can you send the reefer temperature log for last night?', when: 'Yesterday', kind: 'customers' },
]

export const THREAD_MESSAGES = [
  { id: 'm1', from: 'them', time: '11:30 AM', text: 'Can you confirm the new arrival time for the Sacramento store? Our receiving team leaves the dock at 3:30.' },
  { id: 'm2', from: 'agent', time: '11:33 AM', text: 'Hi Sarah, SF-48291 is tracking 3:49 PM because of I-80 congestion near Vallejo. We are checking a reroute and will confirm within 15 minutes.', meta: 'Customer Agent · approved by Priya · 11:33 AM' },
  { id: 'm3', from: 'event', time: '11:34 AM', text: 'Route Agent proposed I-680 detour · new ETA 3:18 PM' },
  { id: 'm4', from: 'them', time: '11:41 AM', text: 'Thanks. If it lands after 3:30 we would need to move it to tomorrow at 8 AM.' },
] as const

export const THREAD_SUGGESTIONS = ['Confirm 3:18 PM arrival', 'Offer 8:00 AM tomorrow instead', 'Share live tracking link'] as const

export const NEW_DRIVER_CHECKS = [
  { key: 'cdl', state: 'done' as const, when: 'Checked 9:42 AM · no suspensions' },
  { key: 'medical', state: 'done' as const, when: 'Valid until Mar 2, 2027' },
  { key: 'record', state: 'done' as const, when: '0 violations · 2 prior carriers verified' },
  { key: 'drugTest', state: 'pending' as const, when: 'Booked Thu, Oct 8 at 9:00 AM in Oakland' },
  { key: 'clearinghouse', state: 'pending' as const, when: 'Waiting for Kyle’s consent' },
  { key: 'tsa', state: 'warn' as const, when: 'Required for Hazmat (H)' },
]

export const NEW_CUSTOMER_CONTACTS = [
  { name: 'Natalie Ortiz', role: 'Logistics manager', email: 'natalie@redwoodmarket.co', phone: '(916) 555-0142', tag: 'primary' as const },
  { name: 'Owen Parker', role: 'Accounts payable', email: 'ap@redwoodmarket.co', phone: '(916) 555-0177', tag: 'billing' as const },
]
