import { useTranslation } from 'react-i18next'
import { SettingsFrame } from '../../components/settings/SettingsFrame'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { Dialog } from '../../components/ui/Dialog'
import { KeyValueRow } from '../../components/ui/KeyValueRow'
import { Switch } from '../../components/ui/Switch'
import { TextField } from '../../components/ui/TextField'
import { Select } from '../../components/ui/Select'
import { Icon } from '../../components/icons/Icon'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { LOCATIONS, OPERATING_DEFAULTS, ORG } from '../../data'

export function OrganizationPage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')

  return (
    <SettingsFrame
      section="organization"
      actions={
        <>
          <Button variant="secondary" icon="file">{t('settings.actions.previewDocuments')}</Button>
          <Button variant="primary" icon="check">{t('settings.actions.saveChanges')}</Button>
        </>
      }
    >
      <section aria-labelledby="org-heading">
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div>
            <h2 id="org-heading" className="text-h2 text-primary">{t('settings.nav.organization')}</h2>
            <p className="mt-0.5 text-body-md text-secondary">{t('settings.org.description')}</p>
          </div>
          <div className="flex gap-2">
            <Badge tone="success" icon="checkCircle">{t('settings.org.verified')}</Badge>
            <Badge tone="neutral" icon="building">{ORG.workspace}</Badge>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-2">
          <Card tone="subtle" className="p-6">
            <div className="flex items-center gap-4 pb-5">
              <span className="inline-flex size-14 shrink-0 items-center justify-center rounded-rail bg-inverse text-white">
                <Icon name="truck" size={26} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-h2 text-primary">{ORG.name}</div>
                <div className="text-caption text-secondary">{t('settings.org.regional')}</div>
              </div>
              <Button variant="secondary" size="sm" icon="edit">{t('settings.org.changeLogo')}</Button>
            </div>
            <dl>
              <KeyValueRow label={t('settings.fields.legalName')} value={ORG.legalName} />
              <KeyValueRow label={t('settings.fields.usdot')} value={ORG.usdot} />
              <KeyValueRow label={t('settings.fields.mc')} value={ORG.mc} />
              <KeyValueRow label={t('settings.fields.headquarters')} value={ORG.headquarters} />
              <KeyValueRow label={t('settings.fields.mainPhone')} value={ORG.phone} />
              <KeyValueRow label={t('settings.fields.website')} value={ORG.website} />
            </dl>
          </Card>

          <Card tone="subtle" className="p-6">
            <CardHeader title={t('settings.org.operatingDefaults')} action={<Button variant="ghost" size="sm" icon="edit">{t('common.edit')}</Button>} />
            <dl>
              {OPERATING_DEFAULTS.map((d) => (
                <KeyValueRow key={d.key} label={t(`settings.fields.${d.key}`)} value={d.value} />
              ))}
            </dl>
          </Card>

          <Card tone="subtle" className="p-6">
            <CardHeader
              title={t('settings.org.locations', { count: LOCATIONS.length })}
              action={<Button variant="ghost" size="sm" icon="plus" onClick={() => modal.open('add-location')}>{t('settings.org.addLocation')}</Button>}
            />
            <ul className="flex flex-col">
              {LOCATIONS.map((loc) => (
                <li key={loc.name} className="flex flex-wrap items-center gap-3 border-b border-line py-3 last:border-b-0">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-surface text-secondary"><Icon name="warehouse" size={18} /></span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-body-md font-medium text-primary">{loc.name}</div>
                    <div className="truncate text-caption text-secondary">{loc.address}</div>
                  </div>
                  <span className="text-caption text-secondary tabular">{t('settings.org.docks', { count: loc.docks })} · {t('settings.org.vehicles', { count: loc.vehicles })}</span>
                  {loc.headquarters && <Badge tone="brand" icon="shield">{t('settings.org.headquartersBadge')}</Badge>}
                </li>
              ))}
            </ul>
          </Card>

          <Card tone="subtle" className="p-6">
            <CardHeader title={t('settings.org.customerIdentity')} description={t('settings.org.customerIdentityHint')} />
            <dl>
              <KeyValueRow label={t('settings.fields.senderName')} value={ORG.senderName} />
              <KeyValueRow label={t('settings.fields.replyTo')} value={ORG.replyTo} />
              <div className="flex items-center justify-between gap-4 border-b border-line py-3">
                <span className="text-body-md text-secondary">{t('settings.org.includeTracking')}</span>
                <Switch defaultChecked label={t('settings.org.includeTracking')} />
              </div>
            </dl>
            <p className="mt-4 rounded-sm bg-surface p-3 text-body-sm text-secondary">{t('settings.org.sample')}</p>
          </Card>
        </div>
      </section>

      <Dialog
        open={modal.isOpen('add-location')}
        onOpenChange={(o) => !o && modal.close()}
        title={t('settings.org.addLocationTitle')}
        description={t('settings.org.addLocationDescription')}
        footer={
          <>
            <Button variant="ghost" onClick={modal.close}>{t('common.cancel')}</Button>
            <Button variant="primary" onClick={modal.close}>{t('common.add')}</Button>
          </>
        }
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <TextField label={t('settings.org.name')} defaultValue="Richmond Yard" />
          <TextField label={t('settings.org.address')} defaultValue="1 Harbour Way, Richmond, CA" />
          <div className="flex flex-col gap-1.5">
            <span className="text-body-sm font-medium text-primary">{t('settings.org.type')}</span>
            <Select value="yard" onValueChange={() => undefined} label={t('settings.org.type')} options={[{ value: 'yard', label: t('settings.org.typeYard') }]} className="w-full" />
          </div>
          <TextField label={t('settings.org.docksField')} defaultValue="4" />
          <TextField label={t('settings.org.hoursField')} defaultValue={t('settings.org.hours247')} />
          <TextField label={t('settings.org.geofence')} defaultValue={t('settings.org.geofenceValue')} />
        </div>
      </Dialog>
    </SettingsFrame>
  )
}
