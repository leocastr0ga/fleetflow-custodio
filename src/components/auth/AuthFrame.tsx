// Full-viewport split layout for the auth screens: form on the start side, dark product panel on the other.
// AuthLayout (shell) wraps every auth route in a centred card; this frame covers it with a fixed layer,
// because the shell is not editable from the screens. It is the auth screens' own frame.
import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { Icon } from '../icons/Icon'
import { AiOrb } from '../intelligence/AgentTag'
import { setLanguage } from '../../i18n'

export function AuthFrame({ children, footerLinks = true }: { children: ReactNode; footerLinks?: boolean }) {
  const { t, i18n } = useTranslation()
  const year = 2026
  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-surface lg:grid lg:grid-cols-2">
      <div className="flex min-h-dvh flex-col px-6 py-6 sm:px-12">
        <header className="flex items-center justify-between gap-4">
          <Link to="/login" className="focus-ring flex items-center gap-2.5 rounded-sm">
            <span className="inline-flex size-8 items-center justify-center rounded-md bg-inverse"><Icon name="route" size={16} className="text-white" /></span>
            <span className="text-body-md font-semibold text-primary">FleetFlow</span>
            <span className="rounded-sm bg-ff-brand-500 px-1.5 py-0.5 text-[10px] font-semibold text-white">AI</span>
          </Link>
          <p className="text-body-sm text-secondary">
            {t('intelligence.auth.newHere')} <Link to="/screens" className="focus-ring font-medium text-ff-brand-500">{t('intelligence.auth.bookDemo')}</Link>
          </p>
        </header>
        <main className="flex flex-1 items-center justify-center py-10">
          <div className="w-full max-w-[400px]">{children}</div>
        </main>
        {footerLinks && (
          <footer className="flex flex-wrap items-center justify-between gap-4 text-caption text-secondary">
            <span>© {year} FleetFlow AI · <Link to="/screens" className="focus-ring hover:text-primary">{t('intelligence.auth.viewIndex')}</Link></span>
            <nav aria-label={t('intelligence.auth.legal')} className="flex items-center gap-4">
              <span>{t('intelligence.auth.privacy')}</span>
              <span>{t('intelligence.auth.terms')}</span>
              <span>{t('intelligence.auth.status')}</span>
              <span>{t('intelligence.auth.help')}</span>
              <button type="button" onClick={() => setLanguage(i18n.language === 'ar' ? 'en' : 'ar')} className="focus-ring inline-flex items-center gap-1 rounded-sm hover:text-primary">
                <Icon name="translate" size={12} />{i18n.language === 'ar' ? 'English' : 'العربية'}
              </button>
            </nav>
          </footer>
        )}
      </div>
      <aside aria-label={t('intelligence.auth.product')} className="m-4 hidden overflow-hidden rounded-panel bg-inverse p-12 text-inverse-text lg:flex lg:flex-col">
        <span className="inline-flex w-fit items-center gap-2 rounded-full bg-inverse-2 px-3 py-1.5 text-caption">
          <AiOrb className="size-3.5" />
          {t('intelligence.auth.agentsWatching')}
        </span>
        <h2 className="mt-8 max-w-md text-display-lg text-inverse-text">{t('intelligence.auth.tagline')}</h2>
        <p className="mt-4 max-w-md text-body-md text-inverse-muted">{t('intelligence.auth.taglineSub')}</p>
        <ul className="mt-5 flex flex-wrap gap-5 text-caption text-inverse-muted">
          <li className="flex items-center gap-1.5"><Icon name="shield" size={13} />{t('intelligence.auth.soc2')}</li>
          <li className="flex items-center gap-1.5"><Icon name="key" size={13} />{t('intelligence.auth.sso')}</li>
          <li className="flex items-center gap-1.5"><Icon name="file" size={13} />{t('intelligence.auth.logged')}</li>
        </ul>
        <div className="relative mt-auto min-h-72">
          <div className="absolute inset-x-0 top-6 rounded-t-card bg-surface p-5 text-primary shadow-drop-lg">
            <div className="text-caption uppercase text-tertiary">{t('intelligence.auth.mockDate')}</div>
            <div className="mt-1 text-h1">{t('intelligence.auth.mockHello')}</div>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div><div className="text-caption text-secondary">{t('intelligence.auth.mockActive')}</div><div className="text-metric-md tabular">1,284</div></div>
              <div><div className="text-caption text-secondary">{t('intelligence.auth.mockTransit')}</div><div className="text-metric-md tabular">842</div></div>
              <div><div className="text-caption text-secondary">{t('intelligence.auth.mockDelivered')}</div><div className="text-metric-md tabular">612</div></div>
            </div>
            <div className="mt-4 rounded-card bg-subtle p-4 text-body-sm">Oakland → Sacramento · SF-48291</div>
          </div>
          <div className="absolute bottom-6 start-6 end-6 rounded-card bg-surface p-4 text-primary shadow-drop-lg">
            <div className="flex items-center gap-3">
              <span className="inline-flex size-7 items-center justify-center rounded-full bg-ff-brand-500 text-caption font-semibold text-white">01</span>
              <span className="text-body-sm font-medium">{t('intelligence.auth.mockAssign')}</span>
            </div>
            <div className="mt-2 text-caption text-secondary">{t('intelligence.auth.mockDriver')}</div>
          </div>
        </div>
      </aside>
    </div>
  )
}

export function AuthHeading({ children, sub }: { children: ReactNode; sub?: ReactNode }) {
  return (
    <div className="mb-8">
      <h1 className="text-h1 text-primary">{children}</h1>
      {sub && <p className="mt-2 text-body-md text-secondary">{sub}</p>}
    </div>
  )
}
