import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { AuthFrame, AuthHeading } from '../../components/auth/AuthFrame'
import { PasswordField, PasswordStrength } from '../../components/auth/AuthParts'
import { Button } from '../../components/ui/Button'

export function ResetPasswordPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const [password, setPassword] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    navigate('/login')
  }
  return (
    <AuthFrame>
      <AuthHeading sub={t('intelligence.auth.resetSub')}>{t('intelligence.auth.resetTitle')}</AuthHeading>
      <form onSubmit={submit} className="flex flex-col gap-5" noValidate>
        <div>
          <PasswordField label={t('intelligence.auth.newPassword')} value={password} onChange={setPassword} autoFocus />
          <PasswordStrength value={password} />
        </div>
        <PasswordField label={t('intelligence.auth.confirmPassword')} />
        <Button type="submit" variant="primary" className="h-11 w-full">{t('intelligence.auth.updatePassword')}</Button>
      </form>
      <p className="mt-5 text-center text-caption text-secondary">{t('intelligence.auth.signedOutElsewhere')}</p>
    </AuthFrame>
  )
}
