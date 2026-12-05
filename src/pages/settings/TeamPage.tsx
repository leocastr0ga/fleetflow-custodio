import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { SaveAction, SettingsFrame } from '../../components/settings/SettingsFrame'
import { Avatar } from '../../components/ui/Avatar'
import { Badge, type Tone } from '../../components/ui/Badge'
import { Button, IconButton } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { DataTable, type Column } from '../../components/ui/DataTable'
import { Field } from '../../components/ui/Field'
import { Label } from '../../components/ui/Label'
import { Modal } from '../../components/ui/Modal'
import { RadioGroup } from '../../components/ui/RadioGroup'
import { Checkbox } from '../../components/ui/Checkbox'
import { TextField } from '../../components/ui/TextField'
import { Icon } from '../../components/icons/Icon'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { MEMBERS, PENDING_INVITE, ROLES, type Member, type RoleKey } from '../../data'
import { cn } from '../../lib/cn'

const ROLE_TONE: Record<RoleKey, Tone> = {
  admin: 'dark',
  operationsManager: 'brand',
  dispatcher: 'ai',
  customerSuccess: 'success',
  fleetManager: 'warning',
  readOnly: 'neutral',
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
      cell: (m) => <Badge tone={ROLE_TONE[m.role]}>{t(`settings.roles.${m.role}`)}</Badge>,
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
          <DataTable columns={columns} rows={MEMBERS} rowKey={(m) => m.email} caption={t('settings.team.members')} />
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
          <Card tone="subtle" title={t('settings.team.roles')} action={<Button variant="ghost" size="sm" icon="chevronRight" iconEnd onClick={() => modal.open('edit-role')}>{t('settings.team.editRoles')}</Button>}>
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
          <Card tone="subtle" title={t('settings.team.adminAuditLog')} action={<Button variant="ghost" size="sm" icon="chevronRight" iconEnd>{t('settings.team.fullAuditLog')}</Button>}>
            <ul className="flex flex-col text-body-sm">
              <li className="flex justify-between gap-3 border-b border-line py-3"><span>Olivia Grant changed role Dispatcher</span><span className="text-tertiary">10:05 AM</span></li>
              <li className="flex justify-between gap-3 border-b border-line py-3"><span>Sarah Bennett invited dana.ortiz@westbay.com</span><span className="text-tertiary">Yesterday</span></li>
              <li className="flex justify-between gap-3 py-3"><span>James Whitaker enabled 2FA</span><span className="text-tertiary">Mon</span></li>
            </ul>
          </Card>
        </div>
      </section>

      <Modal
        open={modal.isOpen('invite')}
        onOpenChange={(o) => !o && modal.close()}
        title={t('settings.team.inviteTitle')}
        description={t('settings.team.inviteDescription')}
        footer={<><Button variant="ghost" onClick={modal.close}>{t('common.cancel')}</Button><Button variant="primary" onClick={modal.close}>{t('settings.team.invite')}</Button></>}
      >
        <InviteMemberFlow />
      </Modal>

      <Modal
        open={modal.isOpen('edit-role')}
        onOpenChange={(o) => !o && modal.close()}
        title={t('settings.team.editRoleTitle', { role: t('settings.roles.dispatcher') })}
        description={t('settings.team.editRoleDescription')}
        footer={<><Button variant="ghost" onClick={modal.close}>{t('common.cancel')}</Button><SaveAction onClick={modal.close} /></>}
      >
        <EditRoleFlow />
      </Modal>
    </SettingsFrame>
  )
}

/** Body of the invite-member modal: email, role, locations. */
function InviteMemberFlow() {
  const { t } = useTranslation()
  const [role, setRole] = useState('dispatcher')
  return (
    <div className="flex flex-col gap-5">
      <Field label={t('settings.fields.workEmail')}>
        <TextField type="email" placeholder="name@westbay.com" />
      </Field>
      <div className="flex flex-col gap-2">
        <Label asChild><span>{t('settings.team.roleLabel')}</span></Label>
        <RadioGroup
          label={t('settings.team.roleLabel')}
          value={role}
          onValueChange={setRole}
          options={[
            { value: 'dispatcher', label: t('settings.roles.dispatcher') },
            { value: 'operationsManager', label: t('settings.roles.operationsManager') },
            { value: 'fleetManager', label: t('settings.roles.fleetManager') },
            { value: 'readOnly', label: t('settings.roles.readOnly') },
          ]}
        />
      </div>
      <div className="flex flex-col gap-2">
        <Label asChild><span>{t('settings.team.locationChips')}</span></Label>
        <div className="flex flex-wrap gap-2">
          {['Oakland DC', 'Sacramento Hub'].map((loc) => (
            <span key={loc} className="rounded-full border border-strong px-3 py-1.5">
              <Checkbox defaultChecked label={loc} />
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}

type Area = (typeof AREAS)[number]

/** Body of the edit-role modal: the area x permission matrix. */
function EditRoleFlow() {
  const { t } = useTranslation()
  const perm = (p: 'view' | 'edit' | 'approve', header: string): Column<Area> => ({
    key: p,
    header,
    width: '96px',
    cell: (area) => <Checkbox defaultChecked={p === 'view' && area !== 'areaBilling'} label={`${t(`settings.team.${area}`)} ${p}`} hideLabel />,
  })
  const columns: Column<Area>[] = [
    { key: 'scope', header: t('settings.fields.scope'), cell: (area) => t(`settings.team.${area}`) },
    perm('view', t('settings.team.permView')),
    perm('edit', t('settings.team.permEdit')),
    perm('approve', t('settings.team.permApprove')),
  ]
  return <DataTable columns={columns} rows={[...AREAS]} rowKey={(area) => area} caption={t('settings.team.editRoleDescription')} />
}
