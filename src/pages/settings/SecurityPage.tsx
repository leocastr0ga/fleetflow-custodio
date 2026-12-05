import { useTranslation } from 'react-i18next'
import { SettingsFrame } from '../../components/settings/SettingsFrame'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { Switch } from '../../components/ui/Switch'
import { Icon } from '../../components/icons/Icon'
import { SESSIONS } from '../../data'

export function SecurityPage() {
  const { t } = useTranslation()
  return (
    <SettingsFrame
      section="security"
      actions={
        <>
          <Button variant="secondary" icon="file">{t('settings.actions.securityReport')}</Button>
          <Button variant="primary" icon="check">{t('settings.actions.saveChanges')}</Button>
        </>
      }
    >
      <section className="grid items-start gap-6 xl:grid-cols-2">
        <div className="flex flex-col gap-6">
          <div className="col-span-full">
            <h2 className="text-h2 text-primary">{t('settings.nav.security')}</h2>
            <p className="mt-0.5 text-body-md text-secondary">{t('settings.security.description')}</p>
          </div>

          <Card tone="subtle">
            <CardHeader title={t('settings.security.sso')} description={t('settings.security.ssoHint')} action={<Switch defaultChecked label={t('settings.security.sso')} />} />
            <Button variant="secondary" size="sm" icon="link">{t('settings.security.oktaSettings')}</Button>
            <div className="mt-4 flex flex-col gap-4 border-t border-line pt-4">
              <ToggleRow title={t('settings.security.twoFactor')} hint={t('settings.security.twoFactorHint')} defaultChecked />
              <ToggleRow title={t('settings.security.officeNetworks')} hint={t('settings.security.officeNetworksHint')} />
            </div>
          </Card>

          <Card tone="subtle">
            <CardHeader title={t('settings.security.compliance')} />
            <div className="flex flex-wrap gap-2">
              <Button variant="secondary" icon="certificate">{t('settings.security.soc2')}</Button>
              <Button variant="secondary" icon="fileText">{t('settings.security.dpa')}</Button>
              <Button variant="secondary" icon="shield">{t('settings.security.pentest')}</Button>
            </div>
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <Card tone="subtle">
            <CardHeader title={t('settings.security.sessions')} action={<Button variant="ghost" size="sm">{t('settings.security.signOutOthers')}</Button>} />
            <ul className="flex flex-col">
              {SESSIONS.map((s) => (
                <li key={s.id} className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-b-0">
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-surface text-secondary"><Icon name={s.device.startsWith('iPhone') ? 'phone' : 'dashboard'} size={16} /></span>
                    <div className="min-w-0">
                      <div className="truncate text-body-md text-primary">{s.device}</div>
                      <div className="text-caption text-secondary">{s.place} · {s.lastActive}</div>
                    </div>
                  </div>
                  {s.current ? <Badge tone="success">{t('settings.security.current')}</Badge> : <Button variant="ghost" size="sm">{t('settings.security.signOut')}</Button>}
                </li>
              ))}
            </ul>
          </Card>

          <Card tone="subtle">
            <CardHeader title={t('settings.security.neverTrain')} description={t('settings.security.neverTrainHint')} action={<Switch defaultChecked disabled label={t('settings.security.neverTrain')} />} />
            <Button variant="secondary" size="sm" icon="fileText">{t('settings.security.dataTerms')}</Button>
          </Card>

          <Card tone="subtle">
            <CardHeader title={t('settings.security.events')} />
            <ul className="flex flex-col text-body-sm">
              <li className="flex justify-between gap-3 border-b border-line py-3"><span>{t('settings.security.evSignIn')}</span><span className="text-tertiary">Today 9:14 AM</span></li>
              <li className="flex justify-between gap-3 border-b border-line py-3"><span>{t('settings.security.evPolicy')}</span><span className="text-tertiary">Sep 12</span></li>
              <li className="flex justify-between gap-3 py-3"><span>{t('settings.security.evSso')}</span><span className="text-tertiary">Sep 2</span></li>
            </ul>
          </Card>
        </div>
      </section>
    </SettingsFrame>
  )
}

function ToggleRow({ title, hint, defaultChecked }: { title: string; hint: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <div className="text-body-md font-medium text-primary">{title}</div>
        <div className="text-caption text-secondary">{hint}</div>
      </div>
      <Switch defaultChecked={defaultChecked} label={title} />
    </div>
  )
}
