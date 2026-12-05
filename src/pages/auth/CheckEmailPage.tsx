import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { AuthFrame, AuthHeading } from '../../components/auth/AuthFrame'
import { Icon } from '../../components/icons/Icon'

export function CheckEmailPage() {
  const { t } = useTranslation()
  return (
    <AuthFrame>
      <span className="mb-6 inline-flex size-12 items-center justify-center rounded-md bg-ff-ai-50 text-ff-brand-600"><Icon name="mailOpen" size={22} /></span>
      <AuthHeading sub={t('intelligence.auth.checkSub', { email: 'sarah.bennett@westbay.com' })}>{t('intelligence.auth.checkTitle')}</AuthHeading>
      <div className="flex flex-col gap-3">
        <Link to="/login" className="focus-ring inline-flex h-11 w-full items-center justify-center rounded-full bg-ff-brand-500 text-body-md font-medium text-white shadow-brand hover:bg-ff-brand-600">{t('intelligence.auth.backToSignIn2')}</Link>
        <button type="button" disabled className="focus-ring inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-strong bg-surface text-body-md font-medium text-primary disabled:text-tertiary">
          <Icon name="refresh" size={16} />
          {t('intelligence.auth.resendIn', { time: '0:59' })}
        </button>
      </div>
      <p className="mt-6 text-body-sm text-secondary">
        {t('intelligence.auth.wrongEmail')}{' '}
        <Link to="/forgot-password" className="focus-ring rounded-sm font-medium text-ff-brand-500">{t('intelligence.auth.useDifferent')}</Link>
      </p>
      <p className="mt-3 text-body-sm text-secondary">{t('intelligence.auth.checkHelp')}</p>
    </AuthFrame>
  )
}
