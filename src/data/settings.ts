export type Level = 'observe' | 'recommend' | 'draft' | 'approveFirst' | 'autonomous'

export const LEVELS: Level[] = ['observe', 'recommend', 'draft', 'approveFirst', 'autonomous']

export const AI_CAPABILITIES: { key: string; agent: string; level: Level }[] = [
  { key: 'assignDrivers', agent: 'Dispatch Agent', level: 'approveFirst' },
  { key: 'routineEta', agent: 'Customer Agent', level: 'autonomous' },
  { key: 'reassign', agent: 'Dispatch Agent', level: 'approveFirst' },
  { key: 'notifyDrivers', agent: 'Dispatch Agent', level: 'recommend' },
  { key: 'rebook', agent: 'Exception Agent', level: 'draft' },
]

export const NOTIFICATION_EVENTS: { key: string; group: 'decision' | 'operations'; channels: { inApp: boolean | 'locked'; email: boolean; sms: boolean; push: boolean } }[] = [
  { key: 'aiApprovals', group: 'decision', channels: { inApp: 'locked', email: true, sms: true, push: true } },
  { key: 'approvalEscalate', group: 'decision', channels: { inApp: true, email: false, sms: true, push: true } },
  { key: 'shipmentAtRisk', group: 'operations', channels: { inApp: true, email: false, sms: false, push: true } },
  { key: 'criticalExceptions', group: 'operations', channels: { inApp: true, email: true, sms: true, push: true } },
  { key: 'driverHours', group: 'operations', channels: { inApp: true, email: false, sms: false, push: false } },
]

export const INTEGRATIONS: { key: string; name: string; category: 'eld' | 'routing' | 'road' | 'crm' | 'email' | 'sms' | 'accounting' | 'fleet' | 'chat'; status: 'connected' | 'attention' | 'available' }[] = [
  { key: 'samsara', name: 'Samsara', category: 'eld', status: 'connected' },
  { key: 'gmaps', name: 'Google Maps Platform', category: 'routing', status: 'connected' },
  { key: 'caltrans', name: 'Caltrans QuickMap', category: 'road', status: 'connected' },
  { key: 'salesforce', name: 'Salesforce', category: 'crm', status: 'connected' },
  { key: 'gworkspace', name: 'Google Workspace', category: 'email', status: 'connected' },
  { key: 'twilio', name: 'Twilio', category: 'sms', status: 'connected' },
  { key: 'qbo', name: 'QuickBooks Online', category: 'accounting', status: 'attention' },
  { key: 'wex', name: 'WEX Fleet', category: 'fleet', status: 'available' },
  { key: 'slack', name: 'Slack', category: 'chat', status: 'available' },
]

export const INVOICES = [
  { id: 'INV-2026-010', date: 'Nov 1, 2026', amount: '$2,640.00', status: 'paid' },
  { id: 'INV-2026-009', date: 'Oct 1, 2026', amount: '$2,640.00', status: 'paid' },
  { id: 'INV-2026-008', date: 'Sep 1, 2026', amount: '$2,310.00', status: 'paid' },
  { id: 'INV-2026-007', date: 'Aug 1, 2026', amount: '$2,310.00', status: 'paid' },
  { id: 'INV-2026-006', date: 'Jul 1, 2026', amount: '$2,310.00', status: 'paid' },
  { id: 'INV-2026-005', date: 'Jun 1, 2026', amount: '$1,980.00', status: 'paid' },
  { id: 'INV-2026-004', date: 'May 1, 2026', amount: '$1,980.00', status: 'paid' },
]

export const SESSIONS = [
  { id: 's1', device: 'MacBook Pro · Chrome', place: 'Oakland, CA', current: true, lastActive: 'Now' },
  { id: 's2', device: 'iPhone 15 · FleetFlow app', place: 'Oakland, CA', current: false, lastActive: '2 min ago' },
]

export const AUDIT_EVENTS = [
  { time: 'Today 11:42 AM', actor: 'Sarah Bennett', action: 'Approved reroute', target: 'SF-48291', source: 'Web' },
  { time: 'Today 11:20 AM', actor: 'Dispatch Agent', action: 'Proposed reassignment', target: 'SF-49305', source: 'Agent' },
  { time: 'Today 10:05 AM', actor: 'Olivia Grant', action: 'Changed role', target: 'Dispatcher', source: 'Web' },
  { time: 'Yesterday 4:18 PM', actor: 'James Whitaker', action: 'Exported shipments', target: 'CSV · 1,284 rows', source: 'Web' },
  { time: 'Yesterday 9:31 AM', actor: 'Priya Nair', action: 'Sent customer message', target: 'Acme Retail', source: 'Mobile' },
]

export const RETENTION = [
  { key: 'people', years: 2 },
  { key: 'agents', years: 2 },
  { key: 'signins', years: 1 },
  { key: 'exports', years: 1 },
]
