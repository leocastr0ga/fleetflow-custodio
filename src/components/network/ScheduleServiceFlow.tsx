import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../ui/Button'
import { AgentTag } from '../ui/AgentCard'
import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { Checkbox } from '../ui/Checkbox'
import { Modal } from '../ui/Modal'
import { PressableRow } from '../ui/PressableRow'
import { Icon } from '../icons/Icon'
import { ChoiceEntry } from './form'
import { cn } from '../../lib/cn'

const WINDOWS = [
  { day: 'Tue, Oct 6', time: '6:00 AM', note: 'No loads until 11 AM', best: true },
  { day: 'Wed, Oct 7', time: '2:00 PM', note: 'Moves SF-49452 to Andre', best: false },
  { day: 'Sat, Oct 10', time: '8:00 AM', note: 'Shop has 1 bay left', best: false },
]

export function ScheduleServiceFlow({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t } = useTranslation()
  const [win, setWin] = useState(0)
  const [brakes, setBrakes] = useState(true)
  const [steer, setSteer] = useState(false)
  const picked = WINDOWS[win]
  const title = t('network.vehicles.schedule.title', { unit: 'V-204' })

  return (
    <Modal
      open={open}
      onOpenChange={onOpenChange}
      label={title}
      eyebrow={<AgentTag className="normal-case">{t('network.vehicles.agent.name')}</AgentTag>}
      title={title}
      description={t('network.vehicles.schedule.description')}
      footer={
        <>
          <span className="me-auto flex min-w-0 items-center gap-2 text-caption text-secondary">
            <Icon name="shield" size={14} />
            {t('network.vehicles.schedule.note')}
          </span>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('common.cancel')}</Button>
          <Button variant="primary" onClick={() => onOpenChange(false)}>{t('network.vehicles.schedule.book', { day: picked.day.split(',')[0], time: picked.time })}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <ChoiceEntry label={t('network.vehicles.schedule.service')} value="PM-B · oil, filters, lube" options={['PM-B · oil, filters, lube', 'PM-A · oil and filters', 'Brake inspection']} />
          <ChoiceEntry label={t('network.vehicles.schedule.shop')} value="Westbay shop · Oakland DC" options={['Westbay shop · Oakland DC', 'Westbay shop · Stockton']} />
        </div>

        <div>
          <div className="mb-2 text-body-sm font-medium text-primary">{t('network.vehicles.schedule.pickWindow')}</div>
          <div role="radiogroup" aria-label={t('network.vehicles.schedule.pickWindow')} className="grid gap-3 sm:grid-cols-3">
            {WINDOWS.map((w, i) => {
              const active = i === win
              return (
                <PressableRow
                  key={w.day}
                  role="radio"
                  aria-checked={active}
                  onClick={() => setWin(i)}
                  className={cn('flex-col items-start! gap-1! rounded-card! border bg-surface p-4', active ? 'border-2 border-ff-brand-500' : 'border-strong')}
                >
                  <span className="flex w-full items-center justify-between gap-2 text-caption text-secondary">
                    {w.day}
                    {w.best ? (
                      <Badge tone="lime">{t('network.vehicles.schedule.best')}</Badge>
                    ) : (
                      <span className={cn('size-4 rounded-full border', active ? 'border-4 border-ff-brand-500' : 'border-strong')} />
                    )}
                  </span>
                  <span className="text-metric-md tabular text-primary">{w.time}</span>
                  <span className={cn('text-caption', w.best ? 'text-ff-brand-500' : 'text-secondary')}>{w.note}</span>
                </PressableRow>
              )
            })}
          </div>
        </div>

        <div>
          <div className="mb-2 text-body-sm font-medium text-primary">{t('network.vehicles.schedule.sameVisit')}</div>
          <Card className="flex flex-col gap-4 p-4">
            <label className="flex items-start gap-3">
              <span className="pt-0.5"><Checkbox checked={brakes} onCheckedChange={setBrakes} label={t('network.vehicles.schedule.brakes')} /></span>
              <span>
                <span className="block text-body-md font-medium text-primary">{t('network.vehicles.schedule.brakes')}</span>
                <span className="block text-caption text-secondary">{t('network.vehicles.schedule.brakesNote')}</span>
              </span>
            </label>
            <label className="flex items-start gap-3">
              <span className="pt-0.5"><Checkbox checked={steer} onCheckedChange={setSteer} label={t('network.vehicles.schedule.steer')} /></span>
              <span>
                <span className="block text-body-md font-medium text-primary">{t('network.vehicles.schedule.steer')}</span>
                <span className="block text-caption text-secondary">{t('network.vehicles.schedule.steerNote')}</span>
              </span>
            </label>
          </Card>
        </div>

        <div className="flex items-center gap-2 text-body-sm text-ff-success-700">
          <Icon name="calendarCheck" size={16} />
          {t('network.vehicles.schedule.offNote')}
        </div>
      </div>
    </Modal>
  )
}
