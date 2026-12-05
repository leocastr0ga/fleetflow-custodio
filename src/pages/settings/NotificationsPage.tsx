import { useTranslation } from 'react-i18next'
import { SaveAction, SettingsFrame } from '../../components/settings/SettingsFrame'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Checkbox } from '../../components/ui/Checkbox'
import { DataTable, type Column } from '../../components/ui/DataTable'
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

  return (
    <SettingsFrame
      section="notifications"
      actions={
        <>
          <Button variant="secondary" icon="send">{t('settings.actions.sendTest')}</Button>
          <SaveAction />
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

          <Card
            tone="subtle"
            title={t('settings.notifications.table')}
            description="Sarah Bennett · Operations Manager"
            action={<Button variant="ghost" size="sm">{t('settings.notifications.reset')}</Button>}
          >
            <ChannelMatrix />
          </Card>
        </div>

        <div className="flex flex-col gap-6">
          <Card tone="subtle" title={t('settings.notifications.delivery')}>
            <div className="flex flex-col gap-4">
              <Rule title={t('settings.notifications.quietHours')} hint={t('settings.notifications.quietHoursHint')} defaultChecked />
              <Rule title={t('settings.notifications.bundle')} hint={t('settings.notifications.bundleHint')} defaultChecked />
              <Rule title={t('settings.notifications.escalate')} hint={t('settings.notifications.escalateHint')} defaultChecked />
            </div>
          </Card>
          <Card tone="subtle" title={t('settings.notifications.devices')} action={<Button variant="ghost" size="sm" icon="plus">{t('settings.notifications.addDevice')}</Button>}>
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

type MatrixRow = { kind: 'group'; group: 'decision' | 'operations' } | { kind: 'event'; event: (typeof NOTIFICATION_EVENTS)[number] }

const GROUPS = ['decision', 'operations'] as const

/** Event x channel matrix: one group label row, then its events, per group. */
function ChannelMatrix() {
  const { t } = useTranslation()
  const rows: MatrixRow[] = GROUPS.flatMap((g) => [
    { kind: 'group' as const, group: g },
    ...NOTIFICATION_EVENTS.filter((e) => e.group === g).map((e) => ({ kind: 'event' as const, event: e })),
  ])
  const channel = (ch: 'inApp' | 'email' | 'sms' | 'push'): Column<MatrixRow> => ({
    key: ch,
    header: t(`settings.fields.${ch}`),
    width: '80px',
    cell: (r) => {
      if (r.kind === 'group') return null
      const e = r.event
      const value = e.channels[ch]
      if (value === 'locked') return <Icon name="lock" size={14} className="inline text-tertiary" label={t('settings.fields.inApp')} />
      return <Checkbox defaultChecked={value} label={`${t(`settings.notifications.ev.${e.key}`)} · ${t(`settings.fields.${ch}`)}`} hideLabel />
    },
  })
  const columns: Column<MatrixRow>[] = [
    {
      key: 'event',
      header: t('settings.notifications.event'),
      cell: (r) =>
        r.kind === 'group' ? (
          <span className="text-overline font-medium uppercase text-tertiary">
            {r.group === 'decision' ? t('settings.notifications.needsDecision') : t('settings.notifications.operations')}
          </span>
        ) : (
          <>
            <div className="text-body-md font-medium text-primary">{t(`settings.notifications.ev.${r.event.key}`)}</div>
            <div className="text-caption text-secondary">{t(`settings.notifications.ev.${r.event.key}Hint`)}</div>
          </>
        ),
    },
    channel('inApp'),
    channel('email'),
    channel('sms'),
    channel('push'),
  ]
  return <DataTable columns={columns} rows={rows} rowKey={(r) => (r.kind === 'group' ? `group-${r.group}` : r.event.key)} caption={t('settings.notifications.table')} />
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
