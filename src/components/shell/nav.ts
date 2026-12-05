import type { IconName } from '../icons/icon-map'

export interface NavItem {
  key: string
  to: string
  icon: IconName
  /** Count badge on the rail (exceptions 24, inbox 6, agents 3). */
  badge?: number
  end?: boolean
}

export const NAV_GROUPS: { key: 'operations' | 'network' | 'intelligence'; items: NavItem[] }[] = [
  {
    key: 'operations',
    items: [
      { key: 'overview', to: '/', icon: 'dashboard', end: true },
      { key: 'shipments', to: '/shipments', icon: 'package' },
      { key: 'dispatch', to: '/dispatch', icon: 'send' },
      { key: 'tracking', to: '/tracking', icon: 'tracking' },
      { key: 'routes', to: '/routes/R-1042', icon: 'route' },
      { key: 'exceptions', to: '/exceptions', icon: 'alert', badge: 24 },
    ],
  },
  {
    key: 'network',
    items: [
      { key: 'drivers', to: '/drivers', icon: 'steering' },
      { key: 'vehicles', to: '/vehicles', icon: 'truck' },
      { key: 'customers', to: '/customers', icon: 'building' },
      { key: 'communication', to: '/communication', icon: 'messages', badge: 6 },
    ],
  },
  {
    key: 'intelligence',
    items: [
      { key: 'agents', to: '/agents', icon: 'aiBrain', badge: 3 },
      { key: 'analytics', to: '/analytics', icon: 'analytics' },
      { key: 'documents', to: '/documents', icon: 'file' },
    ],
  },
]
