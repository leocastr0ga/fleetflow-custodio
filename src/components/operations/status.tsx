import { useTranslation } from 'react-i18next'
import { Chip, type ChipTone } from './primitives'
import type { ShipmentStatus } from '../../data/operations'
import type { IconName } from '../icons/icon-map'

const STATUS_TONE: Record<ShipmentStatus, { tone: ChipTone; icon: IconName }> = {
  atRisk: { tone: 'warning', icon: 'alert' },
  delayed: { tone: 'danger', icon: 'delay' },
  inTransit: { tone: 'ai', icon: 'truck' },
  outForDelivery: { tone: 'ai', icon: 'truckDelivery' },
  pickedUp: { tone: 'ai', icon: 'package' },
  booked: { tone: 'neutral', icon: 'calendar' },
}

/** Shipment status chip. `minutes` adds the "· 22 min" suffix used for delays. */
export function ShipmentStatusChip({ status, minutes }: { status: ShipmentStatus; minutes?: number }) {
  const { t } = useTranslation()
  const s = STATUS_TONE[status]
  return (
    <Chip tone={s.tone} icon={s.icon}>
      {t(`operations.status.${status}`)}
      {minutes !== undefined && ` · ${t('operations.common.minutes', { count: minutes })}`}
    </Chip>
  )
}
