import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { IconButton } from '../ui/Button'
import { CountBadge } from '../ui/Badge'
import { Icon } from '../icons/Icon'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { cn } from '../../lib/cn'

export interface PageHeaderProps {
  breadcrumb?: ReactNode
  title: ReactNode
  back?: { to: string; label: string }
  /** Page-specific actions, placed before the shared utilities. */
  actions?: ReactNode
  /** Notifications bell and help button. On by default. */
  utilities?: boolean
  className?: string
}

export function PageHeader({ breadcrumb, title, back, actions, utilities = true, className }: PageHeaderProps) {
  return (
    <header className={cn('mb-7 flex flex-wrap items-end justify-between gap-x-4 gap-y-4', className)}>
      <div className="min-w-0 max-w-[20rem]">
        {back && (
          <Link to={back.to} className="focus-ring mb-2 inline-flex items-center gap-1 text-body-sm text-secondary hover:text-primary">
            <Icon name="arrowLeft" size={14} />
            {back.label}
          </Link>
        )}
        {breadcrumb && <div className="text-overline uppercase text-tertiary">{breadcrumb}</div>}
        <h1 className="mt-1 text-h1 text-primary md:text-display-lg">{title}</h1>
      </div>
      <div className="flex flex-wrap items-center gap-2">
        {actions}
        {utilities && (actions ? <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" /> : null)}
        {utilities && <HeaderUtilities />}
      </div>
    </header>
  )
}

/** Notifications bell (opens ?overlay=notifications) and help. Shared by every page header. */
export function HeaderUtilities() {
  const { t } = useTranslation()
  const overlay = useOverlayParam('overlay')
  return (
    <>
      <div className="relative">
        <IconButton icon="bell" label={t('header.notifications')} onClick={() => overlay.open('notifications')} />
        <span className="pointer-events-none absolute -end-1 -top-1">
          <CountBadge count={12} />
        </span>
      </div>
      <IconButton icon="help" label={t('header.help')} />
    </>
  )
}
