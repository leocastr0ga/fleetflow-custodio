import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Button } from '../../components/ui/Button'
import { Checkbox } from '../../components/ui/Checkbox'
import { OpsHeader } from '../../components/operations/OpsHeader'
import { AgentTag, AiOrb, Chip, Panel, Initials } from '../../components/operations/primitives'
import { useScreenState } from '../../hooks/useScreenState'
import { CUSTOMERS } from '../../data/operations'
import { cn } from '../../lib/cn'
import { Icon } from '../../components/icons/Icon'

type Tone = 'default' | 'ai' | 'warning' | 'error'

const FIELD_TONE: Record<Tone, string> = {
  default: 'border-strong bg-surface',
  ai: 'border-ff-brand-100 bg-ff-ai-50',
  warning: 'border-ff-warning-500 bg-ff-warning-50',
  error: 'border-ff-danger-500 bg-surface',
}

export function NewShipmentPage() {
  const { t } = useTranslation()
  const errors = useScreenState() === 'errors'
  const pallets = errors ? '30' : '12'

  return (
    <>
      <OpsHeader
        back={{ to: '/shipments', label: t('operations.common.back') }}
        breadcrumb={t('operations.newShipment.crumb')}
        title={t('operations.newShipment.title')}
        actions={
          <>
            <Button variant="secondary" icon="file">{t('operations.newShipment.saveDraft')}</Button>
            <Button variant="primary" icon="check">{t('operations.newShipment.create')}</Button>
          </>
        }
      />

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_380px]">
        <div className="flex min-w-0 flex-col gap-5">
          {errors && (
            <div role="alert" className="rounded-card bg-ff-danger-50 p-5">
              <div className="flex items-start gap-3">
                <Icon name="warningCircle" size={18} className="mt-0.5 text-ff-danger-500" />
                <div className="min-w-0">
                  <div className="font-semibold text-ff-danger-700">{t('operations.newShipment.errors.title')}</div>
                  <p className="mt-1 text-body-sm text-primary">{t('operations.newShipment.errors.body')}</p>
                  <a href="#po" className="focus-ring mt-2 inline-block text-body-sm font-medium text-ff-danger-700 underline">{t('operations.newShipment.errors.goto')}</a>
                </div>
              </div>
            </div>
          )}

          <section className="flex flex-wrap items-center gap-4 rounded-card bg-ff-ai-50 p-5">
            <AiOrb size={36} />
            <div className="min-w-0 flex-1">
              <div className="font-medium text-primary">{t('operations.newShipment.filled.title')}</div>
              <div className="text-caption text-secondary">{t('operations.newShipment.filled.body')}</div>
            </div>
            <Button variant="secondary" size="sm" icon="fileUpload">{t('operations.newShipment.filled.replace')}</Button>
            <Button variant="ghost" size="sm" icon="mail">{t('operations.newShipment.filled.paste')}</Button>
          </section>

          <FormSection n="01" title={t('operations.newShipment.s1.title')} sub={t('operations.newShipment.s1.sub')}>
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
              <Field label={t('operations.newShipment.fields.customer')} value={CUSTOMERS.vertex.name} icon="factory" tone="ai" />
              <Field label={t('operations.newShipment.fields.contact')} value="Rachel Adams" icon="userCircle" tone="ai" />
              <Field id="po" label={t('operations.newShipment.fields.po')} value={errors ? '' : '77341-118'} tone={errors ? 'error' : 'ai'} message={errors ? t('operations.newShipment.errors.po') : undefined} />
              <Field label={t('operations.newShipment.fields.billTo')} value={t('operations.newShipment.fields.billToValue')} icon="invoice" />
            </div>
          </FormSection>

          <FormSection n="02" title={t('operations.newShipment.s2.title')} sub={t('operations.newShipment.s2.sub')} action={<a className="text-body-sm font-medium text-ff-brand-600" href="#">{t('operations.newShipment.s2.addStop')}</a>}>
            <div className="grid gap-4 md:grid-cols-2">
              <Panel tone="surface" className="flex flex-col gap-4 border-line">
                <div className="flex items-center gap-2 text-overline uppercase text-tertiary"><Icon name="package" size={14} />{t('operations.newShipment.s2.pickup')}</div>
                <Field label={t('operations.newShipment.fields.location')} value={t('operations.newShipment.fields.pickupValue')} icon="warehouse" />
                <div className="grid grid-cols-2 gap-3">
                  <Field label={t('operations.newShipment.fields.date')} value={t('operations.newShipment.fields.dateValue')} icon="calendar" tone="ai" />
                  <Field label={t('operations.newShipment.fields.window')} value="8:00 to 10:00 AM" tone="ai" />
                </div>
              </Panel>
              <Panel tone="surface" className="flex flex-col gap-4 border-line">
                <div className="flex items-center gap-2 text-overline uppercase text-tertiary"><Icon name="checkCircle" size={14} />{t('operations.newShipment.s2.delivery')}</div>
                <Field label={t('operations.newShipment.fields.location')} value={t('operations.newShipment.fields.deliveryValue')} icon="storefront" />
                <div className="grid grid-cols-2 gap-3">
                  <Field label={t('operations.newShipment.fields.date')} value={t('operations.newShipment.fields.dateValue')} icon="calendar" tone="ai" />
                  <Field label={t('operations.newShipment.fields.window')} value="1:00 to 3:00 PM" tone="warning" />
                </div>
                <p className="flex items-start gap-2 text-caption text-ff-warning-700">
                  <Icon name="alert" size={12} className="mt-0.5" />
                  {t('operations.newShipment.s2.receiving')}
                </p>
              </Panel>
            </div>
          </FormSection>

          <FormSection n="03" title={t('operations.newShipment.s3.title')} sub={t('operations.newShipment.s3.sub')}>
            <div className="grid gap-4 md:grid-cols-3">
              <Field label={t('operations.newShipment.fields.pallets')} value={pallets} tone={errors ? 'error' : 'default'} message={errors ? t('operations.newShipment.errors.pallets') : undefined} />
              <Field label={t('operations.newShipment.fields.weight')} value="7,400" />
              <Field label={t('operations.newShipment.fields.equipment')} value={t('operations.newShipment.fields.equipmentValue')} icon="truck" />
              <Field label={t('operations.newShipment.fields.commodity')} value={t('operations.newShipment.fields.commodityValue')} className="md:col-span-2" />
              <Field label={t('operations.newShipment.fields.instructions')} value="" placeholder={t('operations.newShipment.fields.instructionsPh')} />
            </div>
          </FormSection>
        </div>

        <aside className="flex min-w-0 flex-col gap-5">
          <Panel className="p-5">
            <div className="flex items-start justify-between">
              <span className="font-medium tabular text-primary">SF-49412</span>
              <Chip tone="neutral">{t('operations.newShipment.preview.draft')}</Chip>
            </div>
            <ol className="mt-4 flex flex-col gap-3 text-body-sm">
              <li className="flex gap-3"><span className="mt-1 size-2.5 shrink-0 rounded-full bg-inverse" /><span><span className="block font-medium text-primary">Oakland DC · Dock 4</span><span className="text-caption text-secondary">{t('operations.newShipment.preview.pickup')}</span></span></li>
              <li className="flex gap-3"><span className="mt-1 size-2.5 shrink-0 rounded-full border-2 border-inverse bg-surface" /><span><span className="block font-medium text-primary">Vertex Commerce · San Jose</span><span className="text-caption text-secondary">{t('operations.newShipment.preview.delivery')}</span></span></li>
            </ol>
            <div className="mt-4 flex flex-wrap gap-2">
              {[t('operations.newShipment.preview.miles'), t('operations.newShipment.preview.minutes'), 'I-880 S', t('operations.newShipment.preview.pallets', { count: Number(pallets) })].map((c) => (
                <Chip key={c} tone="neutral" className="tabular">{c}</Chip>
              ))}
            </div>
          </Panel>

          <section className="rounded-card border border-ff-brand-100 bg-ff-ai-50 p-5">
            <div className="flex items-center justify-between">
              <AgentTag>{t('operations.newShipment.suggest.title')}</AgentTag>
              <span className="text-caption text-ff-brand-600">{t('operations.newShipment.suggest.confidence')}</span>
            </div>
            <div className="mt-4 rounded-card bg-surface p-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-overline uppercase text-tertiary">{t('operations.newShipment.suggest.rate')}</div>
                  <div className="mt-1 text-metric-md tabular text-primary">$612</div>
                </div>
                <Button size="sm" variant="secondary">{t('operations.newShipment.suggest.use')}</Button>
              </div>
              <div className="relative mt-3 h-1.5 rounded-full bg-muted">
                <span className="absolute inset-y-0 start-[40%] end-[25%] rounded-full bg-ff-ai-400" />
              </div>
              <div className="mt-2 text-caption text-secondary">{t('operations.newShipment.suggest.market')}</div>
            </div>
            <div className="mt-3 flex items-center gap-3 rounded-card bg-surface p-4">
              <Initials name="Michael Thompson" size={36} />
              <div className="min-w-0 flex-1">
                <div className="font-medium text-primary">Michael Thompson</div>
                <div className="truncate text-caption text-secondary">V-184 · Day cab · {t('operations.newShipment.suggest.free')}</div>
              </div>
              <Chip tone="lime">98.9% on time</Chip>
            </div>
            <div className="mt-3">
              <Checkbox label={t('operations.newShipment.suggest.assign')} defaultChecked />
            </div>
            <p className="mt-4 flex items-start gap-2 text-caption text-ff-warning-700">
              <Icon name="alert" size={12} className="mt-0.5" />
              {t('operations.newShipment.suggest.warning')}
            </p>
          </section>
        </aside>
      </div>
    </>
  )
}

function FormSection({ n, title, sub, action, children }: { n: string; title: string; sub: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="rounded-card bg-subtle p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div className="flex items-start gap-3">
          <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-md bg-inverse text-caption font-semibold text-white">{n}</span>
          <div>
            <h2 className="text-h2 text-primary">{title}</h2>
            <p className="text-caption text-secondary">{sub}</p>
          </div>
        </div>
        {action}
      </div>
      {children}
    </section>
  )
}

function Field({
  id,
  label,
  value,
  placeholder,
  icon,
  tone = 'default',
  message,
  className,
}: {
  id?: string
  label: string
  value: string
  placeholder?: string
  icon?: 'factory' | 'userCircle' | 'invoice' | 'warehouse' | 'calendar' | 'storefront' | 'truck' | 'package'
  tone?: Tone
  message?: string
  className?: string
}) {
  return (
    <div className={cn('flex min-w-0 flex-col gap-1.5', className)}>
      <label htmlFor={id} className="text-body-sm font-medium text-primary">{label}</label>
      <div className={cn('flex h-10 items-center gap-2 rounded-md border px-3', FIELD_TONE[tone])}>
        {icon && <Icon name={icon} size={14} className="shrink-0 text-tertiary" />}
        <input id={id} defaultValue={value} placeholder={placeholder} aria-invalid={tone === 'error' || undefined} className="min-w-0 flex-1 bg-transparent text-body-md text-primary outline-none placeholder:text-tertiary" />
        {!message && <Icon name="chevronDown" size={12} className="shrink-0 text-tertiary" />}
      </div>
      {message && <p className="flex items-start gap-1.5 text-caption text-ff-danger-700"><Icon name="warningCircle" size={12} className="mt-0.5" />{message}</p>}
    </div>
  )
}

