import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { Avatar } from '../../components/ui/Avatar'
import { Icon } from '../../components/icons/Icon'
import { AgentCard, AgentLabel, AgentMark, Chip, FieldSelect, FieldText, NetHeader, Panel, StepHeader } from '../../components/network/primitives'
import { NEW_DRIVER_CHECKS } from '../../data/network'
import { cn } from '../../lib/cn'

const CHECK_ICON = { done: 'checkCircle', pending: 'clock', warn: 'alert' } as const
const CHECK_TONE = { done: 'text-ff-success-500', pending: 'text-tertiary', warn: 'text-ff-warning-500' } as const

export function NewDriverPage() {
  const { t } = useTranslation()
  const done = NEW_DRIVER_CHECKS.filter((c) => c.state === 'done').length

  return (
    <>
      <NetHeader
        back={{ to: '/drivers', label: t('network.drivers.backToList') }}
        crumb={t('network.newDriver.crumb')}
        title={t('network.newDriver.title')}
        actions={
          <>
            <Button variant="secondary" icon="file">{t('network.newDriver.saveDraft')}</Button>
            <Button variant="primary" icon="check">{t('network.newDriver.submit')}</Button>
          </>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="flex min-w-0 flex-col gap-6">
          <AgentCard className="flex flex-wrap items-center gap-4 p-5">
            <AgentMark size={40} />
            <div className="min-w-0 flex-1">
              <div className="text-body-md font-medium text-primary">{t('network.newDriver.readBanner.title')}</div>
              <div className="mt-0.5 text-caption text-secondary">{t('network.newDriver.readBanner.files')}</div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon="file">{t('network.newDriver.replaceScans')}</Button>
              <Button variant="ghost" size="sm" icon="messages">{t('network.newDriver.askUpload')}</Button>
            </div>
          </AgentCard>

          <Panel className="p-6">
            <StepHeader n="01" title={t('network.newDriver.step1.title')} description={t('network.newDriver.step1.description')} />
            <div className="grid gap-6 md:grid-cols-[120px_minmax(0,1fr)]">
              <div className="flex flex-col items-center gap-2 text-center">
                <span className="rounded-full p-1 ring-2 ring-ff-brand-200">
                  <Avatar name="Kyle Dawson" size={96} />
                </span>
                <span className="text-caption text-secondary">{t('network.newDriver.photoFrom')}</span>
                <button type="button" className="focus-ring text-caption font-medium text-ff-brand-500 hover:underline">{t('network.newDriver.replacePhoto')}</button>
              </div>
              <div className="grid gap-x-4 gap-y-5 sm:grid-cols-3">
                <FieldText label={t('network.newDriver.fields.firstName')} value="Kyle" tone="ai" />
                <FieldText label={t('network.newDriver.fields.lastName')} value="Dawson" tone="ai" />
                <FieldText label={t('network.newDriver.fields.dob')} value="Mar 14, 1988" tone="ai" />
                <FieldText label={t('network.newDriver.fields.mobile')} value="(510) 555-0187" tone="ai" />
                <FieldText label={t('network.newDriver.fields.email')} value="kyle.dawson@westbay.com" tone="ai" />
                <FieldSelect label={t('network.newDriver.fields.preferredContact')} value="SMS" options={['SMS', 'Call', 'Email']} icon="messages" />
              </div>
            </div>
          </Panel>

          <Panel className="p-6">
            <StepHeader
              n="02"
              title={t('network.newDriver.step2.title')}
              description={t('network.newDriver.step2.description')}
              aside={<Chip tone="warn" icon="alert">{t('network.newDriver.step2.hazmat')}</Chip>}
            />
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2 xl:grid-cols-4">
              <FieldText label={t('network.newDriver.fields.cdlNumber')} value="D4417920" tone="ai" />
              <FieldSelect label={t('network.newDriver.fields.issuingState')} value="California" options={['California', 'Nevada', 'Oregon']} icon="pin" tone="ai" />
              <FieldSelect label={t('network.newDriver.fields.class')} value="Class A" options={['Class A', 'Class B', 'Class C']} icon="truck" tone="ai" />
              <FieldText label={t('network.newDriver.fields.cdlExpires')} value="Aug 14, 2029" tone="ai" />
              <FieldSelect label={t('network.newDriver.fields.endorsements')} value="Hazmat · Tanker" options={['Hazmat · Tanker', 'Tanker', 'Doubles']} icon="shield" tone="warn" />
              <FieldText label={t('network.newDriver.fields.restrictions')} value="None" tone="ai" />
              <FieldText label={t('network.newDriver.fields.medicalExpires')} value="Mar 2, 2027" tone="ai" />
              <FieldText label={t('network.newDriver.fields.yearsDriving')} value={t('network.newDriver.fields.yearsValue', { count: 9 })} tone="readonly" />
            </div>
          </Panel>
        </div>

        <aside className="flex min-w-0 flex-col gap-4">
          <Panel>
            <div className="flex items-start gap-3">
              <Avatar name="Kyle Dawson" size={48} />
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-body-md font-medium text-primary">Kyle Dawson</span>
                  <Chip>{t('network.newDriver.onboarding')}</Chip>
                </div>
                <div className="text-caption text-tertiary">DRV-2147 · Oakland DC</div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {(['classA', 'tanker', 'years', 'sleeper'] as const).map((k) => (
                <span key={k} className="inline-flex h-6 items-center rounded-full bg-surface px-2.5 text-caption text-secondary">{t(`network.newDriver.tags.${k}`)}</span>
              ))}
            </div>
          </Panel>

          <AgentCard>
            <div className="mb-4 flex items-center justify-between gap-3">
              <AgentLabel>{t('network.newDriver.checks.label')}</AgentLabel>
              <span className="text-caption text-secondary tabular">{t('network.newDriver.checks.progress', { done, total: NEW_DRIVER_CHECKS.length })}</span>
            </div>
            <ul className="flex flex-col rounded-card bg-surface">
              {NEW_DRIVER_CHECKS.map((c) => {
                const action = c.key === 'clearinghouse' ? 'send' : c.key === 'tsa' ? 'upload' : null
                return (
                  <li key={c.key} className="flex items-center gap-3 border-b border-line px-4 py-3.5 last:border-b-0">
                    <Icon name={CHECK_ICON[c.state]} size={18} className={cn('shrink-0', CHECK_TONE[c.state])} />
                    <div className="min-w-0 flex-1">
                      <div className="text-body-md font-medium text-primary">{t(`network.newDriver.checks.items.${c.key}`)}</div>
                      <div className="text-caption text-secondary">{c.when}</div>
                    </div>
                    {action && <Button variant="secondary" size="sm">{t(`network.newDriver.checks.actions.${action}`)}</Button>}
                  </li>
                )
              })}
            </ul>
          </AgentCard>
        </aside>
      </div>
    </>
  )
}
