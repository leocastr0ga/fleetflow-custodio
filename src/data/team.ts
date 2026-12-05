export type RoleKey = 'admin' | 'operationsManager' | 'dispatcher' | 'customerSuccess' | 'fleetManager' | 'readOnly'

export interface Member {
  name: string
  email: string
  role: RoleKey
  scope: string
  approvals: string
  lastActive: string
  twoFactor: boolean
}

export const MEMBERS: Member[] = [
  { name: 'Sarah Bennett', email: 'sarah.bennett@westbay.com', role: 'operationsManager', scope: 'All regions', approvals: 'All high-impact actions', lastActive: 'Now', twoFactor: true },
  { name: 'Olivia Grant', email: 'olivia.grant@westbay.com', role: 'admin', scope: 'All regions', approvals: 'Settings and billing', lastActive: '12 min ago', twoFactor: true },
  { name: 'James Whitaker', email: 'james.whitaker@westbay.com', role: 'dispatcher', scope: 'Bay Area', approvals: 'Dispatch and routing', lastActive: 'Now', twoFactor: true },
  { name: 'Hannah Price', email: 'hannah.price@westbay.com', role: 'dispatcher', scope: 'Sacramento Valley', approvals: 'Dispatch and routing', lastActive: '1 h ago', twoFactor: true },
  { name: 'Priya Nair', email: 'priya.nair@westbay.com', role: 'customerSuccess', scope: 'All accounts', approvals: 'Customer messages', lastActive: 'Now', twoFactor: true },
  { name: "Kevin O'Brien", email: 'kevin.obrien@westbay.com', role: 'fleetManager', scope: '86 vehicles', approvals: 'Maintenance to $2,500', lastActive: '34 min ago', twoFactor: true },
]

export const PENDING_INVITE = {
  email: 'dana.ortiz@westbay.com',
  role: 'dispatcher' as RoleKey,
  invitedBy: 'Sarah Bennett',
  expiresInDays: 6,
}

export const ROLES: { key: RoleKey; count: number }[] = [
  { key: 'admin', count: 1 },
  { key: 'operationsManager', count: 1 },
  { key: 'dispatcher', count: 3 },
  { key: 'customerSuccess', count: 1 },
  { key: 'fleetManager', count: 1 },
  { key: 'readOnly', count: 0 },
]

export const CURRENT_USER = { name: 'Sarah Bennett', role: 'operationsManager' as RoleKey, organization: 'Westbay Freight' }
