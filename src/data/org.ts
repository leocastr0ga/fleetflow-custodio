// Seed data: Westbay Freight Co. (organization shown in Settings). Values as rendered in the original.
export const ORG = {
  name: 'Westbay Freight Co.',
  legalName: 'Westbay Freight Co., Inc.',
  descriptor: 'Regional carrier · Oakland, California · since 2011',
  usdot: '3184207',
  mc: 'MC-1120458',
  headquarters: '1450 Maritime St, Oakland, CA 94607',
  phone: '(510) 555-0100',
  website: 'westbayfreight.com',
  workspace: 'westbay',
  senderName: 'Westbay Dispatch',
  replyTo: 'dispatch@westbay.com',
} as const

export const OPERATING_DEFAULTS = [
  { key: 'timezone', value: 'Pacific Time (PT)' },
  { key: 'distanceWeight', value: 'Miles · pounds' },
  { key: 'temperature', value: 'Fahrenheit' },
  { key: 'currency', value: 'US dollar (USD)' },
  { key: 'weekStart', value: 'Monday' },
  { key: 'hours', value: 'Mon to Sat · 5 AM to 9 PM' },
] as const

export interface Location {
  name: string
  address: string
  docks: number
  vehicles: number
  headquarters?: boolean
}

export const LOCATIONS: Location[] = [
  { name: 'Oakland DC', address: '1450 Maritime St, Oakland, CA', docks: 12, vehicles: 52, headquarters: true },
  { name: 'Sacramento Hub', address: '2200 Rail Yard Blvd, Sacramento, CA', docks: 8, vehicles: 18 },
  { name: 'Stockton Cross-dock', address: '4800 Trade Center Dr, Stockton, CA', docks: 6, vehicles: 14 },
  { name: 'Fairfield Yard', address: '1100 Cordelia Rd, Fairfield, CA', docks: 2, vehicles: 6 },
]
