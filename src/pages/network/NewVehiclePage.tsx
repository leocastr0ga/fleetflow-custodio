import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { Icon, type IconProps } from '../../components/icons/Icon'
import { AgentCard, AgentLabel, AiOrb } from '../../components/ui/AgentCard'
import { Badge } from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { PageHeader } from '../../components/ui/PageHeader'
import { ChoiceEntry, StepHeading, TextEntry } from '../../components/network/form'
import { cn } from '../../lib/cn'

const SUGGESTIONS: { key: string; icon: IconProps['name']; iconTone: string; action: 'applied' | 'book' | 'pair' }[] = [
  { key: 'pmA', icon: 'wrench', iconTone: 'text-ff-brand-500', action: 'applied' },
  { key: 'recall', icon: 'alert', iconTone: 'text-ff-warning-500', action: 'book' },
  { key: 'eld', icon: 'gps', iconTone: 'text-ff-brand-500', action: 'pair' },
]

export function NewVehiclePage() {
  const { t } = useTranslation()
  return (
    <>
      <PageHeader
        back={{ to: '/vehicles', label: t('network.vehicles.backToList') }}
        breadcrumb={t('network.newVehicle.crumb')}
        title={t('network.newVehicle.title')}
        actions={
          <>
            <Button variant="secondary" icon="file">{t('network.newDriver.saveDraft')}</Button>
            <Button variant="primary" icon="check">{t('network.newVehicle.submit')}</Button>
          </>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="flex min-w-0 flex-col gap-6">
          <AgentCard className="flex flex-wrap items-center gap-4 p-5">
            <AiOrb size={40} />
            <div className="min-w-0 flex-1">
              <div className="text-body-md font-medium text-primary">{t('network.newVehicle.banner.title', { vin: '4V4NC9EH5RN642118' })}</div>
              <div className="mt-0.5 text-caption text-secondary">{t('network.newVehicle.banner.meta')}</div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon="file">{t('network.newVehicle.scan')}</Button>
              <Button variant="ghost" size="sm" icon="edit">{t('network.newVehicle.editVin')}</Button>
            </div>
          </AgentCard>

          <Card className="p-6">
            <StepHeading n="01" title={t('network.newVehicle.step1.title')} description={t('network.newVehicle.step1.description')} />
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2 xl:grid-cols-4">
              <TextEntry label={t('network.newVehicle.fields.unit')} value="V-232" tone="readonly" />
              <TextEntry label={t('network.newVehicle.fields.vin')} value="4V4NC9EH5RN642118" tone="ai" />
              <TextEntry label={t('network.newVehicle.fields.year')} value="2024" tone="ai" />
              <ChoiceEntry label={t('network.newVehicle.fields.type')} value={t('network.newVehicle.values.sleeper')} options={[t('network.newVehicle.values.sleeper'), t('network.newVehicle.values.day')]} tone="ai" />
              <TextEntry label={t('network.newVehicle.fields.make')} value="Volvo" tone="ai" />
              <TextEntry label={t('network.newVehicle.fields.model')} value="VNL 760" tone="ai" />
              <TextEntry label={t('network.newVehicle.fields.engine')} value="Volvo D13 · 500 hp" tone="ai" />
              <ChoiceEntry label={t('network.newVehicle.fields.fuel')} value={t('network.newVehicle.values.diesel')} options={[t('network.newVehicle.values.diesel'), t('network.newVehicle.values.electric')]} />
            </div>
          </Card>

          <Card className="p-6">
            <StepHeading
              n="02"
              title={t('network.newVehicle.step2.title')}
              description={t('network.newVehicle.step2.description')}
              aside={<Badge tone="warning" icon="alert">{t('network.newVehicle.step2.odometer')}</Badge>}
            />
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2 xl:grid-cols-4">
              <TextEntry label={t('network.newVehicle.fields.plate')} value="8Y41207" tone="ai" />
              <ChoiceEntry label={t('network.newVehicle.fields.plateState')} value="California" options={['California', 'Nevada', 'Oregon']} tone="ai" />
              <TextEntry label={t('network.newVehicle.fields.regExpires')} value="Jun 30, 2027" tone="ai" />
              <TextEntry label={t('network.newVehicle.fields.gvwr')} value="52,000 lb" tone="ai" />
              <TextEntry label={t('network.newVehicle.fields.odometer')} placeholder={t('network.newVehicle.fields.odometerPlaceholder')} tone="warn" />
              <ChoiceEntry label={t('network.newVehicle.fields.axles')} value={t('network.newVehicle.values.tandem')} options={[t('network.newVehicle.values.tandem'), t('network.newVehicle.values.single')]} />
              <ChoiceEntry label={t('network.newVehicle.fields.ownership')} value={t('network.newVehicle.values.owned')} options={[t('network.newVehicle.values.owned'), t('network.newVehicle.values.leased')]} />
              <ChoiceEntry label={t('network.newVehicle.fields.inService')} value="Mon, Oct 12" options={['Mon, Oct 12', 'Tue, Oct 13']} />
            </div>
          </Card>
        </div>

        <aside className="flex min-w-0 flex-col gap-4">
          <Card tone="surface" padded={false} className="overflow-hidden">
            <div className="relative flex h-44 items-center justify-center bg-gradient-to-br from-ff-neutral-50 to-muted">
              <Icon name="truck" size={64} className="text-tertiary" />
            </div>
            <div className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-h2 text-primary">V-232</div>
                  <div className="text-caption uppercase text-tertiary">2024 Volvo VNL 760</div>
                </div>
                <Badge>{t('network.newVehicle.notInService')}</Badge>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {(['sleeper', 'diesel', 'base', 'driver'] as const).map((k) => (
                  <Badge key={k}>{t(`network.newVehicle.tags.${k}`)}</Badge>
                ))}
              </div>
            </div>
          </Card>

          <AgentCard>
            <div className="mb-4 flex items-center justify-between gap-3">
              <AgentLabel>{t('network.newVehicle.suggest.label')}</AgentLabel>
              <span className="text-caption text-secondary">{t('network.newVehicle.suggest.from', { count: 14 })}</span>
            </div>
            <ul className="flex flex-col gap-3">
              {SUGGESTIONS.map((s) => (
                <li key={s.key} className="flex items-center gap-3 rounded-card bg-surface p-4">
                  <Icon name={s.icon} size={18} className={cn('shrink-0', s.iconTone)} />
                  <div className="min-w-0 flex-1">
                    <div className="text-body-md font-medium text-primary">{t(`network.newVehicle.suggest.items.${s.key}.title`)}</div>
                    <div className="text-caption text-secondary">{t(`network.newVehicle.suggest.items.${s.key}.body`)}</div>
                  </div>
                  {s.action === 'applied' ? (
                    <Badge tone="success" icon="check">{t('network.newVehicle.suggest.applied')}</Badge>
                  ) : (
                    <Button variant="secondary" size="sm">{t(`network.newVehicle.suggest.${s.action}`)}</Button>
                  )}
                </li>
              ))}
            </ul>
          </AgentCard>

          <Card>
            <h2 className="mb-3 text-h2 text-primary">{t('network.newVehicle.documents')}</h2>
            <div className="flex items-center gap-3 rounded-md bg-surface p-3">
              <Icon name="fileText" size={18} className="text-secondary" />
              <div className="min-w-0 flex-1">
                <div className="truncate text-body-sm font-medium text-primary">registration.pdf</div>
                <div className="text-caption text-secondary">{t('network.newVehicle.readBy')}</div>
              </div>
            </div>
          </Card>
        </aside>
      </div>
    </>
  )
}
