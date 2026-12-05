import { useState, type ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { SettingsFrame } from '../../components/settings/SettingsFrame'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DataTable, type Column } from '../../components/ui/DataTable'
import { EmptyState } from '../../components/ui/EmptyState'
import { KeyValueRow } from '../../components/ui/KeyValueRow'
import { MetricTile } from '../../components/ui/MetricTile'
import { Modal } from '../../components/ui/Modal'
import { RadioGroup } from '../../components/ui/RadioGroup'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { useScreenState } from '../../hooks/useScreenState'
import { INVOICES } from '../../data'

type Invoice = (typeof INVOICES)[number]

export function BillingPage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')
  const state = useScreenState()

  const columns: Column<Invoice>[] = [
    { key: 'id', header: t('settings.billing.invoice'), cell: (i) => <span className="font-medium">{i.id}</span> },
    { key: 'date', header: t('settings.billing.date'), cell: (i) => i.date },
    { key: 'amount', header: t('settings.billing.amount'), align: 'end', cell: (i) => <span className="tabular">{i.amount}</span> },
    { key: 'status', header: t('settings.billing.status'), cell: () => <Badge tone="success" icon="checkCircle">{t('settings.billing.paid')}</Badge> },
    { key: 'dl', header: '', align: 'end', cell: () => <Button variant="ghost" size="sm" icon="download">{t('settings.billing.download')}</Button> },
  ]

  return (
    <SettingsFrame
      section="billing"
      actions={
        <>
          <Button variant="secondary" icon="download">{t('settings.actions.downloadInvoices')}</Button>
          <Button variant="dark" onClick={() => modal.open('change-plan')}>{t('settings.actions.changePlan')}</Button>
        </>
      }
    >
      {state === 'no-access' ? (
        <Card tone="subtle">
          <EmptyState icon="lock" title={t('settings.billing.noAccessTitle')} description={t('settings.billing.noAccessDescription')} />
        </Card>
      ) : (
        <section className="flex flex-col gap-6">
          <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
            <Card tone="inverse" className="flex flex-col gap-5">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-overline uppercase text-inverse-muted">{t('settings.billing.planRegion')}</div>
                  <div className="text-metric-md text-inverse-text">Scale</div>
                </div>
                <Badge tone="brand">{t('settings.billing.scaleCurrent')}</Badge>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button variant="secondary" size="sm" onClick={() => modal.open('change-plan')}>{t('settings.billing.compare')}</Button>
                <Button variant="ghost" size="sm" className="text-inverse-muted hover:bg-inverse-2 hover:text-inverse-text">{t('settings.billing.talk')}</Button>
              </div>
            </Card>

            <Card tone="subtle" title={t('settings.billing.usage')} action={<Button variant="ghost" size="sm" icon="chevronRight" iconEnd>{t('settings.billing.usageHistory')}</Button>}>
              <div className="grid grid-cols-2 gap-5">
                <MetricTile label={t('settings.billing.metrics.shipments')} value="1,284" sub="of 2,000" />
                <MetricTile label={t('settings.billing.metrics.drivers')} value="64" sub="of 80" />
                <MetricTile label={t('settings.billing.metrics.vehicles')} value="86" sub="of 100" />
                <MetricTile label={t('settings.billing.metrics.ai')} value="1,912" sub={t('settings.billing.metrics.aiSub')} />
              </div>
            </Card>
          </div>

          <Card tone="surface" padded={false} className="overflow-hidden">
            <div className="flex items-center justify-between gap-3 px-5 pb-2 pt-5">
              <h3 className="text-h2 text-primary">{t('settings.billing.invoices')}</h3>
              <Button variant="ghost" size="sm">{t('settings.billing.viewAll')}</Button>
            </div>
            <DataTable columns={columns} rows={INVOICES} rowKey={(i) => i.id} caption={t('settings.billing.invoices')} />
          </Card>

          <Card tone="subtle" title={t('settings.billing.paymentDetails')}>
            <dl>
              <KeyValueRow label={t('settings.billing.card')} value="Visa •••• 4417 · exp. 12/28" />
              <KeyValueRow label={t('settings.billing.billingEmail')} value={t('settings.billing.billingEmailValue')} />
            </dl>
          </Card>
        </section>
      )}

      <Modal
        open={modal.isOpen('change-plan')}
        onOpenChange={(o) => !o && modal.close()}
        title={t('settings.billing.compareTitle')}
        description={t('settings.billing.compareDescription')}
        size="lg"
        footer={<Button variant="ghost" onClick={modal.close}>{t('common.close')}</Button>}
      >
        <ChangePlanFlow />
      </Modal>
    </SettingsFrame>
  )
}

/** Body of the change-plan modal: billing period and the two plans. */
function ChangePlanFlow() {
  const { t } = useTranslation()
  const [period, setPeriod] = useState('yearly')
  return (
    <>
      <div className="mb-4">
        <RadioGroup label={t('settings.billing.compareTitle')} value={period} onValueChange={setPeriod} options={[{ value: 'monthly', label: t('settings.billing.monthly') }, { value: 'yearly', label: t('settings.billing.yearly') }]} />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        <PlanOption name="Growth" price="$1,650" action={<Button variant="secondary" size="sm">{t('settings.billing.switchGrowth')}</Button>} />
        <PlanOption name="Scale" price="$2,640" current action={<Button variant="secondary" size="sm" disabled>{t('settings.billing.scaleCurrent')}</Button>} />
      </div>
    </>
  )
}

/** One plan in the change-plan modal: a surface Card, brand-tinted when it is the current plan. */
function PlanOption({ name, price, current, action }: { name: string; price: string; current?: boolean; action: ReactNode }) {
  return (
    <Card tone={current ? 'brand' : 'surface'} className="flex flex-col gap-3">
      <div className="text-h3 text-primary">{name}</div>
      <div className="text-metric-md tabular text-primary">{price}<span className="text-caption text-secondary"> / mo</span></div>
      <div className="mt-auto">{action}</div>
    </Card>
  )
}
