import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { Icon } from '../../components/icons/Icon'
import { Switch } from '../../components/ui/Switch'
import { AgentCard, AgentLabel, AiOrb } from '../../components/ui/AgentCard'
import { Badge } from '../../components/ui/Badge'
import { Card } from '../../components/ui/Card'
import { Delta } from '../../components/ui/Stats'
import { PageHeader } from '../../components/ui/PageHeader'
import { ChoiceEntry, StepHeading, TextEntry } from '../../components/network/form'
import { NEW_CUSTOMER_CONTACTS } from '../../data/network'

export function NewCustomerPage() {
  const { t } = useTranslation()
  return (
    <>
      <PageHeader
        back={{ to: '/customers', label: t('network.customers.backToList') }}
        breadcrumb={t('network.newCustomer.crumb')}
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
            <AiOrb size={40} />
            <div className="min-w-0 flex-1">
              <div className="text-body-md font-medium text-primary">{t('network.newCustomer.banner.title')}</div>
              <div className="mt-0.5 text-caption text-secondary">{t('network.newCustomer.banner.meta')}</div>
            </div>
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" size="sm" icon="edit">{t('network.newCustomer.changeDomain')}</Button>
              <Button variant="ghost" size="sm" icon="mail">{t('network.newCustomer.importEmail')}</Button>
            </div>
          </AgentCard>

          <Card className="p-6">
            <StepHeading n="01" title={t('network.newCustomer.step1.title')} description={t('network.newCustomer.step1.description')} />
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2 xl:grid-cols-4">
              <TextEntry label={t('network.newCustomer.fields.legalName')} value="Redwood Market Co." tone="ai" />
              <TextEntry label={t('network.newCustomer.fields.website')} value="redwoodmarket.co" tone="readonly" />
              <ChoiceEntry label={t('network.newCustomer.fields.industry')} value={t('network.newCustomer.values.industry')} options={[t('network.newCustomer.values.industry')]} tone="ai" />
              <TextEntry label={t('network.newCustomer.fields.hq')} value="Sacramento, CA" tone="ai" />
              <ChoiceEntry label={t('network.newCustomer.fields.owner')} value="Sarah Bennett" options={['Sarah Bennett', 'Priya Nair']} />
              <ChoiceEntry label={t('network.newCustomer.fields.payment')} value="Net 30" options={['Net 30', 'Net 45', 'Net 60']} />
              <TextEntry label={t('network.newCustomer.fields.creditLimit')} value="$40,000" tone="ai" />
              <ChoiceEntry label={t('network.newCustomer.fields.rateCard')} value={t('network.newCustomer.values.rateCard')} options={[t('network.newCustomer.values.rateCard')]} />
            </div>
          </Card>

          <Card className="p-6">
            <StepHeading
              n="02"
              title={t('network.newCustomer.step2.title')}
              description={t('network.newCustomer.step2.description')}
              aside={
                <Button variant="ghost" size="sm" icon="plus">{t('network.newCustomer.step2.add')}</Button>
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
                  <Badge tone="neutral">{t(`network.newCustomer.tags.${c.tag}`)}</Badge>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <aside className="flex min-w-0 flex-col gap-4">
          <Card>
            <div className="flex items-start gap-3">
              <span className="inline-flex size-12 shrink-0 items-center justify-center rounded-md bg-ff-danger-500 text-white">
                <Icon name="badgeCheck" size={22} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate text-body-md font-medium text-primary">Redwood Market Co.</span>
                  <Badge>{t('network.newCustomer.prospect')}</Badge>
                </div>
                <div className="text-caption uppercase text-tertiary">Grocery · Sacramento, CA</div>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {(['midMarket', 'locations', 'reefer', 'net30'] as const).map((k) => (
                <Badge key={k}>{t(`network.newCustomer.tags.${k}`)}</Badge>
              ))}
            </div>
          </Card>

          <AgentCard>
            <div className="mb-4 flex items-center justify-between gap-3">
              <AgentLabel>{t('network.newCustomer.suggests.label')}</AgentLabel>
              <Button variant="ghost" size="sm">{t('network.newCustomer.suggests.why')}</Button>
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

          <Card>
            <h2 className="mb-3 text-h3 text-primary">{t('network.newCustomer.portal.title')}</h2>
            <label className="flex items-center justify-between gap-4 text-body-sm text-primary">
              {t('network.newCustomer.portal.invite', { name: 'Natalie' })}
              <Switch defaultChecked label={t('network.newCustomer.portal.invite', { name: 'Natalie' })} />
            </label>
          </Card>
        </aside>
      </div>
    </>
  )
}
