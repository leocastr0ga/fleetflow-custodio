import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router'
import { AuthFrame, AuthHeading } from '../../components/auth/AuthFrame'
import { AuthField, AuthNotice } from '../../components/auth/AuthParts'
import { Button } from '../../components/ui/Button'
import { Icon } from '../../components/icons/Icon'

export function ForgotPasswordPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  return (
    <AuthFrame>
      <Link to="/login" className="focus-ring mb-6 inline-flex items-center gap-1.5 rounded-sm text-body-sm text-secondary hover:text-primary">
        <Icon name="arrowLeft" size={14} />
        {t('intelligence.auth.backToSignIn')}
      </Link>
      <AuthHeading sub={t('intelligence.auth.forgotSub')}>{t('intelligence.auth.forgotTitle')}</AuthHeading>
      <form onSubmit={(e) => { e.preventDefault(); navigate('/forgot-password/sent') }} className="flex flex-col gap-6">
        <AuthField label={t('intelligence.auth.workEmail')} icon="mail" type="email" defaultValue="sarah.bennett@westbay.com" autoFocus />
        <Button type="submit" variant="primary" className="h-11 w-full">{t('intelligence.auth.sendReset')}</Button>
      </form>
      <div className="mt-6">
        <AuthNotice tone="ai" icon="info" title={t('intelligence.auth.oktaTitle')}>{t('intelligence.auth.oktaBody')}</AuthNotice>
      </div>
    </AuthFrame>
  )
}
