import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { AuthFrame, AuthHeading } from '../../components/auth/AuthFrame'
import { AuthDivider, AuthField, PasswordField, PasswordStrength } from '../../components/auth/AuthParts'
import { Avatar } from '../../components/ui/Avatar'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Checkbox } from '../../components/ui/Checkbox'

export function AcceptInvitePage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    navigate('/')
  }
  return (
    <AuthFrame>
      <Card tone="subtle" padded={false} className="mb-8 flex items-center gap-3 p-4">
        <Avatar name="Sarah Bennett" size={40} />
        <div className="min-w-0">
          <div className="text-body-md font-medium text-primary">{t('intelligence.auth.inviteBy')}</div>
          <div className="text-caption text-secondary">{t('intelligence.auth.inviteRole')}</div>
        </div>
      </Card>
      <AuthHeading sub={t('intelligence.auth.inviteSub')}>{t('intelligence.auth.inviteTitle')}</AuthHeading>
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <AuthField label={t('intelligence.auth.fullName')} defaultValue="Dana Ortiz" autoComplete="name" />
        <AuthField label={t('intelligence.auth.workEmail')} icon="mail" type="email" defaultValue="dana.ortiz@westbay.com" disabled />
        <div>
          <PasswordField label={t('intelligence.auth.createPassword')} value={password} onChange={setPassword} />
          <PasswordStrength value={password} />
        </div>
        <Checkbox defaultChecked label={t('intelligence.auth.agreeTerms')} />
        <Button type="submit" variant="primary" className="h-11 w-full">{t('intelligence.auth.joinTeam')}</Button>
      </form>
      <AuthDivider label={t('intelligence.auth.or')} />
      <Button variant="secondary" icon="key" className="h-11 w-full">{t('intelligence.auth.continueSso')}</Button>
    </AuthFrame>
  )
}
