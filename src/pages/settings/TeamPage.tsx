import { useTranslation } from 'react-i18next'
import { SettingsFrame } from '../../components/settings/SettingsFrame'
import { Avatar } from '../../components/ui/Avatar'
import { Badge, type Tone } from '../../components/ui/Badge'
import { Button, IconButton } from '../../components/ui/Button'
import { Card, CardHeader } from '../../components/ui/Card'
import { Dialog } from '../../components/ui/Dialog'
import { RadioGroup } from '../../components/ui/RadioGroup'
import { Checkbox } from '../../components/ui/Checkbox'
import { Table, type Column } from '../../components/ui/Table'
import { TextField } from '../../components/ui/TextField'
import { Icon } from '../../components/icons/Icon'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { MEMBERS, PENDING_INVITE, ROLES, type Member, type RoleKey } from '../../data'
import { cn } from '../../lib/cn'

const ROLE_TONE: Record<RoleKey, { tone: Tone; className?: string }> = {
  admin: { tone: 'neutral', className: 'bg-inverse text-white' },
  operationsManager: { tone: 'brand', className: 'bg-ff-brand-500 text-white' },
  dispatcher: { tone: 'ai' },
  customerSuccess: { tone: 'success' },
  fleetManager: { tone: 'warning' },
  readOnly: { tone: 'neutral' },
}

const AREAS = ['areaShipments', 'areaDispatch', 'areaFleet', 'areaCustomers', 'areaBilling'] as const

export function TeamPage() {
  const { t } = useTranslation()
  const modal = useOverlayParam('modal')

  const columns: Column<Member>[] = [
    {
      key: 'member',
      header: t('settings.team.member'),
      cell: (m) => (
        <div className="flex items-center gap-3">
          <Avatar name={m.name} size={32} />
          <div className="min-w-0">
            <div className="truncate font-medium">{m.name}</div>
            <div className="truncate text-caption text-tertiary">{m.email}</div>
          </div>
        </div>
      ),
    },
    {
      key: 'role',
      header: t('settings.fields.role'),
      cell: (m) => <Badge tone={ROLE_TONE[m.role].tone} className={ROLE_TONE[m.role].className}>{t(`settings.roles.${m.role}`)}</Badge>,
    },
    { key: 'scope', header: t('settings.fields.scope'), cell: (m) => m.scope },
    {
      key: 'ai',
      header: t('settings.team.aiApprovals'),
      cell: (m) => (
        <span className="inline-flex items-center gap-2 text-secondary">
          <Icon name="lock" size={14} className="text-ff-brand-500" />
          {m.approvals}
        </span>
      ),
    },
    { key: 'last', header: t('settings.team.lastActive'), cell: (m) => (m.lastActive === 'Now' ? t('common.now') : m.lastActive) },
    {
      key: '2fa',
      header: t('settings.team.twoFactor'),
      cell: (m) => (
        <span className={cn('inline-flex items-center gap-1.5', m.twoFactor ? 'text-ff-success-700' : 'text-tertiary')}>
          <Icon name={m.twoFactor ? 'checkCircle' : 'errorCircle'} size={14} />
          {m.twoFactor ? t('common.on') : t('common.off')}
        </span>
      ),
    },
    {
      key: 'actions',
      header: '',
      align: 'end',
      width: '48px',
      cell: (m) => <IconButton icon="more" label={t('settings.team.rowActions', { name: m.name })} className="size-8 border-0 bg-transparent shadow-none" />,
    },
  ]

  return (
    <SettingsFrame
      section="team"
      actions={
        <>
          <Button variant="secondary" icon="download">{t('settings.actions.exportAuditLog')}</Button>
          <Button variant="primary" icon="plus" onClick={() => modal.open('invite')}>{t('settings.actions.inviteMember')}</Button>
        </>
      }
    >
      <section>
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="max-w-2xl">
            <h2 className="text-h2 text-primary">{t('settings.nav.team')}</h2>
            <p className="mt-0.5 text-body-md text-secondary">{t('settings.team.description', { count: MEMBERS.length, pending: 1 })}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Badge tone="success" icon="shield">{t('settings.team.ssoEnforced')}</Badge>
            <Badge tone="success" icon="lock">{t('settings.team.twoFactorAll')}</Badge>
            <Badge tone="neutral" icon="clock">{t('settings.team.session')}</Badge>
          </div>
        </div>

        <Card tone="surface" padded={false} className="overflow-hidden">
          <Table columns={columns} rows={MEMBERS} rowKey={(m) => m.email} caption={t('settings.team.members')} />
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-subtle px-4 py-3">
            <div className="flex min-w-0 items-center gap-3">
              <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full bg-surface text-secondary"><Icon name="mail" size={14} /></span>
              <span className="truncate text-body-sm text-primary">
                {t('settings.team.pendingInvite', { email: PENDING_INVITE.email, role: t(`settings.roles.${PENDING_INVITE.role}`), by: PENDING_INVITE.invitedBy, days: PENDING_INVITE.expiresInDays })}
              </span>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm">{t('settings.team.revoke')}</Button>
              <Button variant="secondary" size="sm">{t('settings.team.resend')}</Button>
            </div>
          </div>
        </Card>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card tone="subtle">
            <CardHeader title={t('settings.team.roles')} action={<Button variant="ghost" size="sm" icon="chevronRight" iconEnd onClick={() => modal.open('edit-role')}>{t('settings.team.editRoles')}</Button>} />
            <ul className="flex flex-col">
              {ROLES.map((r) => (
                <li key={r.key} className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-b-0">
                  <div className="min-w-0">
                    <div className="text-body-md font-medium text-primary">{t(`settings.roles.${r.key}`)}</div>
                    <div className="truncate text-caption text-secondary">{t(`settings.team.roleDescriptions.${r.key}`)}</div>
                  </div>
                  <span className="text-caption text-secondary tabular">{t('settings.team.roleCount', { count: r.count })}</span>
                </li>
              ))}
            </ul>
          </Card>
          <Card tone="subtle">
            <CardHeader title={t('settings.team.adminAuditLog')} action={<Button variant="ghost" size="sm" icon="chevronRight" iconEnd>{t('settings.team.fullAuditLog')}</Button>} />
            <ul className="flex flex-col text-body-sm">
              <li className="flex justify-between gap-3 border-b border-line py-3"><span>Olivia Grant changed role Dispatcher</span><span className="text-tertiary">10:05 AM</span></li>
              <li className="flex justify-between gap-3 border-b border-line py-3"><span>Sarah Bennett invited dana.ortiz@westbay.com</span><span className="text-tertiary">Yesterday</span></li>
              <li className="flex justify-between gap-3 py-3"><span>James Whitaker enabled 2FA</span><span className="text-tertiary">Mon</span></li>
            </ul>
          </Card>
        </div>
      </section>

      <Dialog
        open={modal.isOpen('invite')}
        onOpenChange={(o) => !o && modal.close()}
        title={t('settings.team.inviteTitle')}
        description={t('settings.team.inviteDescription')}
        footer={<><Button variant="ghost" onClick={modal.close}>{t('common.cancel')}</Button><Button variant="primary" onClick={modal.close}>{t('settings.team.invite')}</Button></>}
      >
        <div className="flex flex-col gap-5">
          <TextField label={t('settings.fields.workEmail')} type="email" placeholder="name@westbay.com" />
          <div className="flex flex-col gap-2">
            <span className="text-body-sm font-medium text-primary">{t('settings.team.roleLabel')}</span>
            <RadioGroup
              label={t('settings.team.roleLabel')}
              value="dispatcher"
              onValueChange={() => undefined}
              options={[
                { value: 'dispatcher', label: t('settings.roles.dispatcher') },
                { value: 'operationsManager', label: t('settings.roles.operationsManager') },
                { value: 'fleetManager', label: t('settings.roles.fleetManager') },
                { value: 'readOnly', label: t('settings.roles.readOnly') },
              ]}
            />
          </div>
          <div className="flex flex-col gap-2">
            <span className="text-body-sm font-medium text-primary">{t('settings.team.locationChips')}</span>
            <div className="flex flex-wrap gap-2">
              {['Oakland DC', 'Sacramento Hub'].map((loc) => (
                <label key={loc} className="flex items-center gap-2 rounded-full border border-strong px-3 py-1.5 text-body-sm">
                  <Checkbox defaultChecked label={loc} />
                  {loc}
                </label>
              ))}
            </div>
          </div>
        </div>
      </Dialog>

      <Dialog
        open={modal.isOpen('edit-role')}
        onOpenChange={(o) => !o && modal.close()}
        title={t('settings.team.editRoleTitle', { role: t('settings.roles.dispatcher') })}
        description={t('settings.team.editRoleDescription')}
        footer={<><Button variant="ghost" onClick={modal.close}>{t('common.cancel')}</Button><Button variant="primary" onClick={modal.close}>{t('settings.actions.saveChanges')}</Button></>}
      >
        <table className="w-full text-body-sm">
          <thead>
            <tr className="text-caption text-tertiary">
              <th className="py-2 text-start font-medium">{t('settings.fields.scope')}</th>
              <th className="py-2 font-medium">{t('settings.team.permView')}</th>
              <th className="py-2 font-medium">{t('settings.team.permEdit')}</th>
              <th className="py-2 font-medium">{t('settings.team.permApprove')}</th>
            </tr>
          </thead>
          <tbody>
            {AREAS.map((area) => (
              <tr key={area} className="border-t border-line">
                <td className="py-3">{t(`settings.team.${area}`)}</td>
                {(['view', 'edit', 'approve'] as const).map((p) => (
                  <td key={p} className="py-3 text-center">
                    <span className="inline-flex">
                      <Checkbox defaultChecked={p === 'view' && area !== 'areaBilling'} label={`${t(`settings.team.${area}`)} ${p}`} />
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Dialog>
    </SettingsFrame>
  )
}
