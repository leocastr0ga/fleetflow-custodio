import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { AuthFrame, AuthHeading } from '../../components/auth/AuthFrame'
import { OtpInput } from '../../components/auth/AuthParts'
import { Button } from '../../components/ui/Button'
import { Checkbox } from '../../components/ui/Checkbox'
import { Icon } from '../../components/icons/Icon'

export function VerifyPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  return (
    <AuthFrame>
      <span className="mb-6 inline-flex size-12 items-center justify-center rounded-md bg-ff-ai-50 text-ff-brand-600"><Icon name="phone2fa" size={22} /></span>
      <AuthHeading sub={t('intelligence.auth.verifySub', { email: 'sarah.bennett@westbay.com' })}>{t('intelligence.auth.verifyTitle')}</AuthHeading>
      <form onSubmit={(e) => { e.preventDefault(); navigate('/') }} className="flex flex-col gap-6">
        <OtpInput label={t('intelligence.auth.code')} />
        <Checkbox label={t('intelligence.auth.trustBrowser')} />
        <Button type="submit" variant="primary" className="h-11 w-full">{t('intelligence.auth.verifyAndSignIn')}</Button>
      </form>
      <p className="mt-6 text-body-sm text-secondary">
        {t('intelligence.auth.cantUseApp')}{' '}
        <button type="button" className="focus-ring rounded-sm font-medium text-ff-brand-500">{t('intelligence.auth.useBackup')}</button>
        {' '}{t('intelligence.auth.or')}{' '}
        <button type="button" className="focus-ring rounded-sm font-medium text-ff-brand-500">{t('intelligence.auth.textMe')}</button>
      </p>
    </AuthFrame>
  )
}
