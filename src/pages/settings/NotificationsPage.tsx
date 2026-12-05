import { useTranslation } from 'react-i18next'
import { SettingsFrame } from '../../components/settings/SettingsFrame'
import { Button } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { Checkbox } from '../../components/ui/Checkbox'
import { Switch } from '../../components/ui/Switch'
import { Badge } from '../../components/ui/Badge'
import { Icon } from '../../components/icons/Icon'
import { NOTIFICATION_EVENTS } from '../../data'

const DEVICES = [
  { key: 'phone', icon: 'phone' as const },
  { key: 'laptop', icon: 'dashboard' as const },
  { key: 'sms', icon: 'messages' as const },
]

export function NotificationsPage() {
  const { t } = useTranslation()
  const groups = ['decision', 'operations'] as const

  return (
    <SettingsFrame
      section="notifications"
      actions={
        <>
          <Button variant="secondary" icon="send">{t('settings.actions.sendTest')}</Button>
          <Button variant="primary" icon="check">{t('settings.actions.saveChanges')}</Button>
        </>
      }
    >
      <section className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_340px]">
        <div className="flex min-w-0 flex-col gap-4">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-3">
              <h2 className="text-h2 text-primary">{t('settings.nav.notifications')}</h2>
              <div className="flex gap-2">
                <Badge tone="neutral" icon="clock">{t('settings.notifications.quiet')}</Badge>
                <Badge tone="success" icon="checkCircle">{t('settings.notifications.mobile')}</Badge>
              </div>
            </div>
            <p className="mt-0.5 text-body-md text-secondary">{t('settings.notifications.description')}</p>
          </div>

          <Card tone="subtle" padded={false} className="overflow-x-auto">
            <div className="flex items-center justify-between gap-4 px-5 pb-3 pt-5">
              <div>
                <h3 className="text-h2 text-primary">{t('settings.notifications.table')}</h3>
                <p className="text-caption text-secondary">Sarah Bennett · Operations Manager</p>
              </div>
              <Button variant="ghost" size="sm">{t('settings.notifications.reset')}</Button>
            </div>
            <table className="w-full min-w-[560px] border-collapse">
              <thead>
                <tr className="text-overline uppercase text-tertiary">
                  <th scope="col" className="px-5 py-2 text-start font-medium">{t('settings.notifications.event')}</th>
                  <th scope="col" className="px-2 py-2 text-center font-medium">{t('settings.fields.inApp')}</th>
                  <th scope="col" className="px-2 py-2 text-center font-medium">{t('settings.fields.email')}</th>
                  <th scope="col" className="px-2 py-2 text-center font-medium">{t('settings.fields.sms')}</th>
                  <th scope="col" className="px-2 py-2 text-center font-medium">{t('settings.fields.push')}</th>
                </tr>
              </thead>
              <tbody>
                {groups.map((g) => (
                  <Group key={g} groupKey={g} />
                ))}
              </tbody>
            </table>
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <Card tone="subtle">
            <CardHeader title={t('settings.notifications.delivery')} />
            <div className="flex flex-col gap-4">
              <Rule title={t('settings.notifications.quietHours')} hint={t('settings.notifications.quietHoursHint')} defaultChecked />
              <Rule title={t('settings.notifications.bundle')} hint={t('settings.notifications.bundleHint')} defaultChecked />
              <Rule title={t('settings.notifications.escalate')} hint={t('settings.notifications.escalateHint')} defaultChecked />
            </div>
          </Card>
          <Card tone="subtle">
            <CardHeader title={t('settings.notifications.devices')} action={<Button variant="ghost" size="sm" icon="plus">{t('settings.notifications.addDevice')}</Button>} />
            <ul className="flex flex-col">
              {DEVICES.map((d) => (
                <li key={d.key} className="flex items-center gap-3 border-b border-line py-3 last:border-b-0">
                  <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-sm bg-surface text-secondary"><Icon name={d.icon} size={16} /></span>
                  <div className="min-w-0">
                    <div className="truncate text-body-md text-primary">{t(`settings.notifications.${d.key}`)}</div>
                    <div className="truncate text-caption text-secondary">{t(`settings.notifications.${d.key}Hint`)}</div>
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </section>
    </SettingsFrame>
  )
}

function Group({ groupKey }: { groupKey: 'decision' | 'operations' }) {
  const { t } = useTranslation()
  const events = NOTIFICATION_EVENTS.filter((e) => e.group === groupKey)
  return (
    <>
      <tr className="bg-muted/60">
        <th colSpan={5} scope="colgroup" className="px-5 py-2 text-start text-overline font-medium uppercase text-tertiary">
          {groupKey === 'decision' ? t('settings.notifications.needsDecision') : t('settings.notifications.operations')}
        </th>
      </tr>
      {events.map((e) => (
        <tr key={e.key} className="border-t border-line">
          <td className="px-5 py-3 align-top">
            <div className="text-body-md font-medium text-primary">{t(`settings.notifications.ev.${e.key}`)}</div>
            <div className="text-caption text-secondary">{t(`settings.notifications.ev.${e.key}Hint`)}</div>
          </td>
          <td className="px-2 py-3 text-center align-middle">
            {e.channels.inApp === 'locked' ? (
              <Icon name="lock" size={14} className="inline text-tertiary" label={t('settings.fields.inApp')} />
            ) : (
              <span className="inline-flex"><Checkbox defaultChecked={e.channels.inApp} label={`${t(`settings.notifications.ev.${e.key}`)} · ${t('settings.fields.inApp')}`} /></span>
            )}
          </td>
          {(['email', 'sms', 'push'] as const).map((ch) => (
            <td key={ch} className="px-2 py-3 text-center align-middle">
              <span className="inline-flex"><Checkbox defaultChecked={e.channels[ch]} label={`${t(`settings.notifications.ev.${e.key}`)} · ${t(`settings.fields.${ch}`)}`} /></span>
            </td>
          ))}
        </tr>
      ))}
    </>
  )
}

function Rule({ title, hint, defaultChecked }: { title: string; hint: string; defaultChecked?: boolean }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div className="min-w-0">
        <div className="text-body-md font-medium text-primary">{title}</div>
        <div className="text-caption text-secondary">{hint}</div>
      </div>
      <Switch defaultChecked={defaultChecked} label={title} />
    </div>
  )
}
