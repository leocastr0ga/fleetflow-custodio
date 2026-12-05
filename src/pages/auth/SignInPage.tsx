import { useState, type FormEvent } from 'react'
import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router'
import { AuthFrame, AuthHeading } from '../../components/auth/AuthFrame'
import { AuthDivider, AuthField, AuthNotice, PasswordField } from '../../components/auth/AuthParts'
import { Button } from '../../components/ui/Button'
import { Checkbox } from '../../components/ui/Checkbox'
import { useScreenState } from '../../hooks/useScreenState'

export function SignInPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const error = useScreenState() === 'error'
  const [password, setPassword] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    navigate('/login/verify')
  }
  return (
    <AuthFrame>
      <AuthHeading sub={t('intelligence.auth.signInSub')}>{t('intelligence.auth.signInTitle')}</AuthHeading>
      {error && (
        <AuthNotice tone="danger" icon="warningCircle" title={t('intelligence.auth.signInError')}>
          {t('intelligence.auth.signInErrorSub')}
          <div className="mt-1"><Link to="/forgot-password" className="focus-ring font-medium text-ff-danger-700 underline">{t('intelligence.auth.resetPassword')}</Link></div>
        </AuthNotice>
      )}
      <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
        <AuthField label={t('intelligence.auth.workEmail')} icon="mail" type="email" defaultValue="sarah.bennett@westbay.com" autoComplete="username" />
        <PasswordField label={t('intelligence.auth.password')} value={password} onChange={setPassword} autoFocus={error} />
        <div className="flex items-center justify-between gap-4">
          <Checkbox defaultChecked label={t('intelligence.auth.keepSignedIn')} />
          <Link to="/forgot-password" className="focus-ring rounded-sm text-body-sm font-medium text-ff-brand-500">{t('intelligence.auth.forgot')}</Link>
        </div>
        <Button type="submit" variant="primary" className="h-11 w-full">{t('intelligence.auth.signIn')}</Button>
      </form>
      <AuthDivider label={t('intelligence.auth.or')} />
      <div className="flex flex-col gap-3">
        <Button variant="secondary" icon="key" className="h-11 w-full">{t('intelligence.auth.continueSso')}</Button>
        {!error && <Button variant="secondary" icon="aiMail" className="h-11 w-full">{t('intelligence.auth.emailLink')}</Button>}
      </div>
    </AuthFrame>
  )
}
