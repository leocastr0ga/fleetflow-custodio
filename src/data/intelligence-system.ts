// Sample data for the system screens: the in-app screen index and the mobile "More" page.
// Routes are the ones in docs/extraction/STRUCTURE.md section 1.
import type { IconName } from '../components/icons/icon-map'

/** The original Screen index: 85 linked screens (s01 to s81, with variants), in its groups and order. */
export const SCREEN_GROUPS: { key: string; title: string; items: { id: string; name: string; to: string }[] }[] = [
  {
    key: 'operations', title: 'Operations',
    items: [
      { id: 's01', name: 'Operations Overview', to: '/' },
      { id: 's02', name: 'AI Dispatch Center', to: '/dispatch' },
      { id: 's03', name: 'Live Tracking', to: '/tracking' },
      { id: 's03b', name: 'Live Tracking · Reroute approved', to: '/tracking?state=rerouted' },
      { id: 's04', name: 'Shipments', to: '/shipments' },
      { id: 's04s', name: 'Shipments · Bulk selection', to: '/shipments?state=selected' },
      { id: 's05', name: 'Shipment Detail · SF-48291', to: '/shipments/SF-48291' },
      { id: 's05b', name: 'Shipment Detail · Reroute approved', to: '/shipments/SF-48291?state=rerouted' },
      { id: 's06', name: 'Routes · R-1042', to: '/routes/R-1042' },
    ],
  },
  {
    key: 'exceptionsAi', title: 'Exceptions and AI agents',
    items: [
      { id: 's07', name: 'Exceptions', to: '/exceptions' },
      { id: 's08', name: 'Exception · EX-2291', to: '/exceptions/EX-2291' },
      { id: 's09', name: 'AI Approval · Reroute SF-48291', to: '/shipments/SF-48291?modal=approve-reroute' },
      { id: 's10', name: 'AI Agents', to: '/agents' },
      { id: 's11', name: 'AI Agent · Dispatch Agent', to: '/agents/dispatch' },
      { id: 's12', name: 'AI Activity Log', to: '/agents/activity' },
    ],
  },
  {
    key: 'customersDriversFleet', title: 'Customers, drivers and fleet',
    items: [
      { id: 's13', name: 'Customers', to: '/customers' },
      { id: 's14', name: 'Customer · Acme Retail', to: '/customers/acme-retail' },
      { id: 's15', name: 'Communication', to: '/communication' },
      { id: 's15m', name: 'Inbox thread (mobile)', to: '/communication/acme-retail' },
      { id: 's16', name: 'Drivers', to: '/drivers' },
      { id: 's17', name: 'Driver · Marcus Johnson', to: '/drivers/marcus-johnson' },
      { id: 's18', name: 'Vehicles', to: '/vehicles' },
      { id: 's19', name: 'Vehicle · V-204', to: '/vehicles/V-204' },
    ],
  },
  {
    key: 'insights', title: 'Insights and global overlays',
    items: [
      { id: 's20', name: 'Analytics', to: '/analytics' },
      { id: 's21', name: 'Documents', to: '/documents' },
      { id: 's22', name: 'Global search', to: '/?overlay=search' },
      { id: 's23', name: 'Notifications', to: '/?overlay=notifications' },
      { id: 's24', name: 'FleetFlow AI assistant', to: '/?overlay=assistant' },
      { id: 's25', name: 'Account menu', to: '/?overlay=profile' },
    ],
  },
  {
    key: 'settings', title: 'Settings',
    items: [
      { id: 's26', name: 'Settings · Organization', to: '/settings/organization' },
      { id: 's27', name: 'Settings · Team & roles', to: '/settings/team' },
      { id: 's28', name: 'Settings · Notifications', to: '/settings/notifications' },
      { id: 's29', name: 'Settings · Integrations', to: '/settings/integrations' },
      { id: 's30', name: 'Settings · AI & automation', to: '/settings/ai' },
      { id: 's31', name: 'Settings · Billing', to: '/settings/billing' },
      { id: 's32', name: 'Settings · Security', to: '/settings/security' },
      { id: 's33', name: 'Settings · Audit logs', to: '/settings/audit' },
    ],
  },
  {
    key: 'create', title: 'Create',
    items: [
      { id: 's34', name: 'New shipment', to: '/shipments/new' },
      { id: 's35', name: 'Add driver', to: '/drivers/new' },
      { id: 's36', name: 'Add vehicle', to: '/vehicles/new' },
      { id: 's37', name: 'New customer', to: '/customers/new' },
    ],
  },
  {
    key: 'modals', title: 'Dialogs',
    items: [
      { id: 's38', name: 'Auto-assign review', to: '/dispatch?modal=auto-assign' },
      { id: 's39', name: 'Assign load', to: '/dispatch?modal=assign-load' },
      { id: 's40', name: 'Log exception', to: '/exceptions?modal=log-exception' },
      { id: 's41', name: 'Schedule service', to: '/vehicles/V-204?modal=schedule-service' },
      { id: 's42', name: 'Share tracking', to: '/shipments/SF-48291?modal=share-tracking' },
      { id: 's43', name: 'Upload documents', to: '/documents?modal=upload' },
      { id: 's44', name: 'Invite member', to: '/settings/team?modal=invite' },
      { id: 's45', name: 'Schedule report', to: '/analytics?modal=schedule-report' },
      { id: 's46', name: 'New message', to: '/communication?modal=new-message' },
      { id: 's47', name: 'Pause all agents', to: '/agents?modal=pause-all' },
      { id: 's48', name: 'Reassign driver', to: '/shipments/SF-48291?modal=reassign-driver' },
      { id: 's49', name: 'Edit stops', to: '/routes/R-1042?modal=edit-stops' },
      { id: 's50', name: 'Resolve exception', to: '/exceptions/EX-2291?modal=resolve' },
      { id: 's51', name: 'Exception rules', to: '/exceptions?modal=rules' },
      { id: 's52', name: 'Test in sandbox', to: '/agents/dispatch?modal=sandbox' },
      { id: 's53', name: 'Import customers', to: '/customers?modal=import' },
      { id: 's54', name: 'Edit role', to: '/settings/team?modal=edit-role' },
      { id: 's55', name: 'Add integration', to: '/settings/integrations?modal=add' },
      { id: 's56', name: 'API keys', to: '/settings/integrations?modal=api-keys' },
      { id: 's57', name: 'Change plan', to: '/settings/billing?modal=change-plan' },
      { id: 's58', name: 'Add location', to: '/settings/organization?modal=add-location' },
      { id: 's59', name: 'Request documents', to: '/documents?modal=request' },
      { id: 's60', name: 'Retention policy', to: '/settings/audit?modal=retention' },
      { id: 's61', name: 'Message templates', to: '/communication?modal=templates' },
      { id: 's62', name: 'Account brief', to: '/customers/acme-retail?modal=brief' },
    ],
  },
  {
    key: 'account', title: 'Account and errors',
    items: [
      { id: 's63', name: 'Sign in', to: '/login' },
      { id: 's64', name: 'Sign in · Error', to: '/login?state=error' },
      { id: 's65', name: 'Two-step verification', to: '/login/verify' },
      { id: 's66', name: 'Reset your password', to: '/forgot-password' },
      { id: 's67', name: 'Check your email', to: '/forgot-password/sent' },
      { id: 's68', name: 'Set a new password', to: '/reset-password' },
      { id: 's69', name: 'Join your team', to: '/invite' },
    ],
  },
  {
    key: 'states', title: 'Loading, empty and error states',
    items: [
      { id: 's70', name: 'Shipments · Loading', to: '/shipments?state=loading' },
      { id: 's71', name: 'Operations Overview · Loading', to: '/?state=loading' },
      { id: 's72', name: 'Shipments · No results', to: '/shipments?state=empty' },
      { id: 's73', name: 'Exceptions · All clear', to: '/exceptions?state=empty' },
      { id: 's74', name: 'Documents · First run', to: '/documents?state=empty' },
      { id: 's75', name: 'Notifications · All caught up', to: '/?overlay=notifications&state=empty' },
      { id: 's76', name: 'Global search · No results', to: '/?overlay=search&state=empty' },
      { id: 's77', name: 'Page not found', to: '/this-page-does-not-exist' },
      { id: 's78', name: 'Something went wrong', to: '/?state=error' },
      { id: 's79', name: 'Operations Overview · Offline', to: '/?state=offline' },
      { id: 's80', name: 'Settings · Billing · No access', to: '/settings/billing?state=no-access' },
      { id: 's81', name: 'New shipment · Validation errors', to: '/shipments/new?state=errors' },
    ],
  },
]

export const MORE_GROUPS: { key: 'operations' | 'peopleFleet' | 'aiInsights' | 'workspace'; items: { label: string; to: string; icon: IconName; count?: string; badge?: number; overlay?: 'assistant' }[] }[] = [
  {
    key: 'operations',
    items: [
      { label: 'Shipments', to: '/shipments', icon: 'package', count: '1,284' },
      { label: 'Routes', to: '/routes/R-1042', icon: 'route' },
      { label: 'Documents', to: '/documents', icon: 'file' },
    ],
  },
  {
    key: 'peopleFleet',
    items: [
      { label: 'Drivers', to: '/drivers', icon: 'steering', count: '64' },
      { label: 'Vehicles', to: '/vehicles', icon: 'truck', count: '86' },
      { label: 'Customers', to: '/customers', icon: 'building', count: '48' },
      { label: 'Inbox', to: '/communication', icon: 'messages', badge: 6 },
    ],
  },
  {
    key: 'aiInsights',
    items: [
      { label: 'AI agents', to: '/agents', icon: 'aiBrain', badge: 3 },
      { label: 'Analytics', to: '/analytics', icon: 'analytics' },
      { label: 'Ask FleetFlow AI', to: '/', icon: 'magic', overlay: 'assistant' },
    ],
  },
  {
    key: 'workspace',
    items: [
      { label: 'Settings', to: '/settings/organization', icon: 'settings' },
      { label: 'Screen index', to: '/screens', icon: 'layers' },
    ],
  },
]
