import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../ui/Button'
import { Checkbox } from '../ui/Checkbox'
import { Icon } from '../icons/Icon'
import { AgentMark, FieldSelect, NetDialog } from './primitives'
import { cn } from '../../lib/cn'

const WINDOWS = [
  { day: 'Tue, Oct 6', time: '6:00 AM', note: 'No loads until 11 AM', best: true },
  { day: 'Wed, Oct 7', time: '2:00 PM', note: 'Moves SF-49452 to Andre', best: false },
  { day: 'Sat, Oct 10', time: '8:00 AM', note: 'Shop has 1 bay left', best: false },
]

export function ScheduleServiceDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t } = useTranslation()
  const [win, setWin] = useState(0)
  const [brakes, setBrakes] = useState(true)
  const [steer, setSteer] = useState(false)
  const picked = WINDOWS[win]
  const title = t('network.vehicles.schedule.title', { unit: 'V-204' })

  return (
    <NetDialog
      open={open}
      onOpenChange={onOpenChange}
      label={title}
      eyebrow={
        <span className="inline-flex items-center gap-2 rounded-full bg-ff-ai-50 px-2.5 py-1 text-caption font-medium text-ff-brand-600">
          <AgentMark size={16} />
          {t('network.vehicles.agent.name')}
        </span>
      }
      title={title}
      description={t('network.vehicles.schedule.description')}
      footerNote={
        <>
          <Icon name="shield" size={14} />
          {t('network.vehicles.schedule.note')}
        </>
      }
      footer={
        <>
          <Button variant="secondary" onClick={() => onOpenChange(false)}>{t('common.cancel')}</Button>
          <Button variant="primary" onClick={() => onOpenChange(false)}>{t('network.vehicles.schedule.book', { day: picked.day.split(',')[0], time: picked.time })}</Button>
        </>
      }
    >
      <div className="flex flex-col gap-6">
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldSelect label={t('network.vehicles.schedule.service')} value="PM-B · oil, filters, lube" options={['PM-B · oil, filters, lube', 'PM-A · oil and filters', 'Brake inspection']} icon="wrench" />
          <FieldSelect label={t('network.vehicles.schedule.shop')} value="Westbay shop · Oakland DC" options={['Westbay shop · Oakland DC', 'Westbay shop · Stockton']} icon="factory" />
        </div>

        <div>
          <div className="mb-2 text-body-sm font-medium text-primary">{t('network.vehicles.schedule.pickWindow')}</div>
          <div role="radiogroup" aria-label={t('network.vehicles.schedule.pickWindow')} className="grid gap-3 sm:grid-cols-3">
            {WINDOWS.map((w, i) => {
              const active = i === win
              return (
                <button
                  key={w.day}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setWin(i)}
                  className={cn('focus-ring flex flex-col items-start gap-1 rounded-card border p-4 text-start transition-colors', active ? 'border-2 border-ff-brand-500 bg-surface' : 'border-strong bg-surface hover:bg-subtle')}
                >
                  <span className="flex w-full items-center justify-between gap-2 text-caption text-secondary">
                    {w.day}
                    {w.best ? (
                      <span className="rounded-full bg-ff-lime-400 px-2 py-0.5 text-[11px] font-medium text-ff-black">{t('network.vehicles.schedule.best')}</span>
                    ) : (
                      <span className={cn('size-4 rounded-full border', active ? 'border-[5px] border-ff-brand-500' : 'border-strong')} />
                    )}
                  </span>
                  <span className="text-metric-md tabular text-primary">{w.time}</span>
                  <span className={cn('text-caption', w.best ? 'text-ff-brand-500' : 'text-secondary')}>{w.note}</span>
                </button>
              )
            })}
          </div>
        </div>

        <div>
          <div className="mb-2 text-body-sm font-medium text-primary">{t('network.vehicles.schedule.sameVisit')}</div>
          <div className="flex flex-col gap-4 rounded-card bg-subtle p-4">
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
          </div>
        </div>

        <div className="flex items-center gap-2 text-body-sm text-ff-success-700">
          <Icon name="calendarCheck" size={16} />
          {t('network.vehicles.schedule.offNote')}
        </div>
      </div>
    </NetDialog>
  )
}
