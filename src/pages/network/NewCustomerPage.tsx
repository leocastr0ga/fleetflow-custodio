import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { Icon } from '../../components/icons/Icon'
import { Switch } from '../../components/ui/Switch'
import { AgentCard, AgentLabel, AgentMark, Chip, Delta, FieldSelect, FieldText, NetHeader, Panel, StepHeader } from '../../components/network/primitives'
import { NEW_CUSTOMER_CONTACTS } from '../../data/network'

export function NewCustomerPage() {
  const { t } = useTranslation()
  return (
    <>
      <NetHeader
        back={{ to: '/customers', label: t('network.customers.backToList') }}
        crumb={t('network.newCustomer.crumb')}
        title={t('network.newCustomer.title')}
        actions={
          <>
            <Button variant="secondary" icon="file">{t('network.newDriver.saveDraft')}</Button>
            <Button variant="primary" icon="check">{t('network.newCustomer.submit')}</Button>
          </>
        }
      />

      <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_400px]">
        <div className="flex min-w-0 flex-col gap-6">
          <AgentCard className="flex flex-wrap items-center gap-4 p-5">
            <AgentMark size={40} />
            <div className="min-w-0 flex-1">
              <div className="text-body-md font-medium text-primary">{t('network.newCustomer.banner.title')}</div>
              <div className="mt-0.5 text-caption text-secondary">{t('network.newCustomer.banner.meta')}</div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon="edit">{t('network.newCustomer.changeDomain')}</Button>
              <Button variant="ghost" size="sm" icon="mail">{t('network.newCustomer.importEmail')}</Button>
            </div>
          </AgentCard>

          <Panel className="p-6">
            <StepHeader n="01" title={t('network.newCustomer.step1.title')} description={t('network.newCustomer.step1.description')} />
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2 xl:grid-cols-4">
              <FieldText label={t('network.newCustomer.fields.legalName')} value="Redwood Market Co." tone="ai" />
              <FieldText label={t('network.newCustomer.fields.website')} value="redwoodmarket.co" tone="readonly" />
              <FieldSelect label={t('network.newCustomer.fields.industry')} value={t('network.newCustomer.values.industry')} options={[t('network.newCustomer.values.industry')]} icon="package" tone="ai" />
              <FieldText label={t('network.newCustomer.fields.hq')} value="Sacramento, CA" tone="ai" />
              <FieldSelect label={t('network.newCustomer.fields.owner')} value="Sarah Bennett" options={['Sarah Bennett', 'Priya Nair']} icon="userCircle" />
              <FieldSelect label={t('network.newCustomer.fields.payment')} value="Net 30" options={['Net 30', 'Net 45', 'Net 60']} icon="invoice" />
              <FieldText label={t('network.newCustomer.fields.creditLimit')} value="$40,000" tone="ai" />
              <FieldSelect label={t('network.newCustomer.fields.rateCard')} value={t('network.newCustomer.values.rateCard')} options={[t('network.newCustomer.values.rateCard')]} icon="fileText" />
            </div>
          </Panel>

          <Panel className="p-6">
            <StepHeader
              n="02"
              title={t('network.newCustomer.step2.title')}
              description={t('network.newCustomer.step2.description')}
              aside={
                <button type="button" className="focus-ring inline-flex items-center gap-1.5 text-body-sm font-medium text-ff-brand-500 hover:underline">
                  <Icon name="plus" size={14} />
                  {t('network.newCustomer.step2.add')}
                </button>
              }
            />
            <ul className="flex flex-col gap-3">
              {NEW_CUSTOMER_CONTACTS.map((c) => (
                <li key={c.name} className="flex flex-wrap items-center gap-4 rounded-card border border-ff-brand-100 bg-ff-ai-50 p-4">
                  <span className="inline-flex size-10 items-center justify-center rounded-full bg-ff-brand-100 text-caption font-medium text-ff-brand-700">{c.name.split(' ').map((p) => p[0]).join('')}</span>
                  <div className="min-w-0 flex-1">
                    <div className="text-body-md font-medium text-primary">{c.name}</div>
                    <div className="text-caption text-secondary">{c.role}</div>
                  </div>
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1 text-body-sm text-primary">
                    <span className="inline-flex items-center gap-2"><Icon name="mail" size={14} className="text-secondary" />{c.email}</span>
                    <span className="inline-flex items-center gap-2"><Icon name="phone" size={14} className="text-secondary" />{c.phone}</span>
                  </div>
                  <Chip tone="neutral" className="bg-surface">{t(`network.newCustomer.tags.${c.tag}`)}</Chip>
                </li>
              ))}
            </ul>
          </Panel>
        </div>

        <aside className="flex min-w-0 flex-col gap-4">
          <Panel>
            <div className="flex items-start gap-3">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-md bg-ff-danger-500 text-white">
                <Icon name="badgeCheck" size={22} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-body-md font-medium text-primary">Redwood Market Co.</span>
                  <Chip>{t('network.newCustomer.prospect')}</Chip>
                </div>
                <div className="text-caption uppercase text-tertiary">Grocery · Sacramento, CA</div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {(['midMarket', 'locations', 'reefer', 'net30'] as const).map((k) => (
                <span key={k} className="inline-flex h-6 items-center rounded-full bg-surface px-2.5 text-caption text-secondary">{t(`network.newCustomer.tags.${k}`)}</span>
              ))}
            </div>
          </Panel>

          <AgentCard>
            <div className="mb-4 flex items-center justify-between gap-3">
              <AgentLabel>{t('network.newCustomer.suggests.label')}</AgentLabel>
              <button type="button" className="focus-ring text-caption font-medium text-ff-brand-500 hover:underline">{t('network.newCustomer.suggests.why')}</button>
            </div>
            <div className="rounded-card bg-surface p-4">
              <div className="text-overline uppercase text-tertiary">{t('network.newCustomer.suggests.backhaul')}</div>
              <div className="mt-2 flex items-center justify-between gap-3">
                <span className="text-metric-lg tabular text-primary">9 of 12</span>
                <Delta tone="lime">{t('network.newCustomer.suggests.perMonth', { amount: '$7,400' })}</Delta>
              </div>
              <p className="mt-3 text-caption text-secondary">{t('network.newCustomer.suggests.body')}</p>
              <ul className="mt-4 flex flex-col gap-2">
                {(['lane1', 'lane2'] as const).map((k) => (
                  <li key={k} className="flex items-center justify-between gap-3 rounded-md bg-subtle px-3 py-2.5 text-body-sm">
                    <span className="text-primary">{t(`network.newCustomer.suggests.${k}`)}</span>
                    <span className="text-caption text-secondary tabular">{t(`network.newCustomer.suggests.${k}Meta`)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <ul className="mt-4 flex flex-col gap-2 text-caption text-primary">
              {(['netTerms', 'rateCard'] as const).map((k) => (
                <li key={k} className="flex items-start gap-2">
                  <Icon name="checkCircle" size={14} className="mt-0.5 shrink-0 text-ff-success-500" />
                  {t(`network.newCustomer.suggests.${k}`)}
                </li>
              ))}
            </ul>
          </AgentCard>

          <Panel>
            <h2 className="mb-3 text-h3 text-primary">{t('network.newCustomer.portal.title')}</h2>
            <label className="flex items-center justify-between gap-4 text-body-sm text-primary">
              {t('network.newCustomer.portal.invite', { name: 'Natalie' })}
              <Switch defaultChecked label={t('network.newCustomer.portal.invite', { name: 'Natalie' })} />
            </label>
          </Panel>
        </aside>
      </div>
    </>
  )
}
