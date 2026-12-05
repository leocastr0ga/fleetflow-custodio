import type { IconName } from '../icons/icon-map'
import type { Tone } from './Badge'

/**
 * One status -> tone map for every area (shipments, exceptions, drivers, vehicles, customers, integrations).
 * Screens pass the key and the translated label; they never pick a tone by hand.
 */
export type StatusKey =
  | 'atRisk' | 'delayed' | 'inTransit' | 'outForDelivery' | 'pickedUp' | 'booked'
  | 'driving' | 'loading' | 'available' | 'break' | 'offDuty'
  | 'needsCheck' | 'inService' | 'inShop'
  | 'needsApproval' | 'inReview' | 'monitoring' | 'autoResolving'
  | 'active' | 'growing' | 'connected' | 'attention'
  | 'agentWaiting' | 'agentDone' | 'decisionPending' | 'decisionApproved'
  | 'docVerified' | 'docMissing' | 'docReview'
  | 'integrationAvailable'

export const STATUS: Record<StatusKey, { tone: Tone; icon?: IconName; dot?: boolean }> = {
  atRisk: { tone: 'warning', icon: 'alert' },
  delayed: { tone: 'danger', icon: 'delay' },
  inTransit: { tone: 'ai', icon: 'truck' },
  outForDelivery: { tone: 'ai', icon: 'truckDelivery' },
  pickedUp: { tone: 'ai', icon: 'package' },
  booked: { tone: 'neutral', icon: 'calendar' },
  driving: { tone: 'ai', dot: true },
  loading: { tone: 'warning', dot: true },
  available: { tone: 'success', dot: true },
  break: { tone: 'neutral', dot: true },
  offDuty: { tone: 'neutral', dot: true },
  needsCheck: { tone: 'warning', dot: true },
  inService: { tone: 'success', dot: true },
  inShop: { tone: 'neutral', dot: true },
  needsApproval: { tone: 'warning' },
  inReview: { tone: 'neutral' },
  monitoring: { tone: 'neutral' },
  autoResolving: { tone: 'ai' },
  active: { tone: 'success', dot: true },
  growing: { tone: 'lime' },
  connected: { tone: 'success', icon: 'checkCircle' },
  attention: { tone: 'warning', icon: 'warningCircle' },
  agentWaiting: { tone: 'warning', dot: true },
  agentDone: { tone: 'success', dot: true },
  decisionPending: { tone: 'warning', dot: true },
  decisionApproved: { tone: 'success', dot: true },
  docVerified: { tone: 'success', icon: 'checkCircle' },
  docMissing: { tone: 'danger', icon: 'close' },
  docReview: { tone: 'warning', icon: 'warningCircle' },
  integrationAvailable: { tone: 'neutral', icon: 'plus' },
}
