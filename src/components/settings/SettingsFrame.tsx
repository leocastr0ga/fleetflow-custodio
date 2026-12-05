import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { NavLink } from 'react-router'
import { PageHeader } from '../ui/PageHeader'
import { Button, type ButtonVariant } from '../ui/Button'
import { useToast } from '../ui/Toast'
import { Icon, type IconProps } from '../icons/Icon'
import { cn } from '../../lib/cn'

export const SETTINGS_SECTIONS: { key: 'organization' | 'team' | 'notifications' | 'integrations' | 'ai' | 'billing' | 'security' | 'audit'; to: string; icon: IconProps['name'] }[] = [
  { key: 'organization', to: '/settings/organization', icon: 'building' },
  { key: 'team', to: '/settings/team', icon: 'users' },
  { key: 'notifications', to: '/settings/notifications', icon: 'bell' },
  { key: 'integrations', to: '/settings/integrations', icon: 'plug' },
  { key: 'ai', to: '/settings/ai', icon: 'aiBrain' },
  { key: 'billing', to: '/settings/billing', icon: 'creditCard' },
  { key: 'security', to: '/settings/security', icon: 'shield' },
  { key: 'audit', to: '/settings/audit', icon: 'clipboard' },
]

/**
 * Shared frame for the eight settings screens: header with the section's actions,
 * secondary nav on the start side, content on the other.
 */
export function SettingsFrame({ section, actions, children }: { section: (typeof SETTINGS_SECTIONS)[number]['key']; actions: ReactNode; children: ReactNode }) {
  const { t } = useTranslation()
  return (
    <>
      <PageHeader variant="settings" breadcrumb={t(`settings.crumb.${section}`)} title={t('settings.title')} actions={actions} />
      <div className="grid items-stretch gap-6 lg:grid-cols-[232px_minmax(0,1fr)]">
        <nav aria-label={t('settings.title')} className="flex flex-col gap-1 rounded-card bg-subtle p-2">
          {SETTINGS_SECTIONS.map((s) => (
            <NavLink
              key={s.key}
              to={s.to}
              className={({ isActive }) =>
                cn('focus-ring flex h-11 items-center gap-3 rounded-card px-3 text-body-md transition-colors', isActive ? 'bg-surface font-medium text-primary shadow' : 'text-secondary hover:bg-muted hover:text-primary')
              }
            >
              {({ isActive }) => (
                <>
                  <Icon name={s.icon} size={18} className={isActive ? 'text-ff-brand-500' : undefined} />
                  {t(`settings.nav.${s.key}`)}
                </>
              )}
            </NavLink>
          ))}
        </nav>
        <div className="flex min-w-0 flex-col gap-6">{children}</div>
      </div>
    </>
  )
}

/** The settings "Save changes" action: a kit Button that confirms with a toast, as in the original. */
export function SaveAction({ variant = 'primary', onClick }: { variant?: ButtonVariant; onClick?: () => void }) {
  const { t } = useTranslation()
  const { toast } = useToast()
  return (
    <Button
      variant={variant}
      icon="check"
      onClick={() => {
        onClick?.()
        toast({ title: t('common.saved'), tone: 'success' })
      }}
    >
      {t('settings.actions.saveChanges')}
    </Button>
  )
}
