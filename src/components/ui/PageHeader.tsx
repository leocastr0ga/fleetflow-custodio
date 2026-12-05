import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { IconButton } from './Button'
import { CountBadge } from './Badge'
import { Icon } from '../icons/Icon'
import { SearchField } from './SearchField'
import { Separator } from './Separator'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { cn } from '../../lib/cn'

export type PageHeaderVariant = 'default' | 'overview' | 'detail' | 'settings'

export interface PageHeaderProps {
  breadcrumb?: ReactNode
  title: ReactNode
  /** Under the title (overview greeting, network sub-line). */
  subtitle?: ReactNode
  /** Round back button before the title. Used by detail screens. */
  back?: { to: string; label: string }
  /** Entity avatar before the title (customer, driver). */
  avatar?: ReactNode
  /** Search in the header. Without onChange it launches global search. */
  search?: { placeholder: string; value?: string; onChange?: (v: string) => void }
  /** Page-specific actions, placed before the shared utilities. */
  actions?: ReactNode
  /** Notifications bell and help button. On by default. */
  utilities?: boolean
  variant?: PageHeaderVariant
  className?: string
}

/** The one page header. Variants: default, overview (greeting, larger title), detail (back button), settings. */
export function PageHeader({ breadcrumb, title, subtitle, back, avatar, search, actions, utilities = true, variant = 'default', className }: PageHeaderProps) {
  const overlay = useOverlayParam('overlay')
  return (
    <header className={cn('mb-7 flex flex-wrap items-start justify-between gap-x-4 gap-y-4', className)}>
      <div className="flex min-w-0 items-start gap-4">
        {back && (
          <Link to={back.to} aria-label={back.label} title={back.label} className="focus-ring mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-secondary hover:bg-subtle hover:text-primary">
            <Icon name="arrowLeft" size={16} />
          </Link>
        )}
        {avatar}
        <div className="min-w-0 max-w-80">
          {breadcrumb && <div className="text-overline uppercase text-tertiary">{breadcrumb}</div>}
          <h1 className={cn('mt-1 text-h1 text-primary md:text-display-lg', variant === 'overview' && 'text-display-lg')}>{title}</h1>
          {subtitle && <p className="mt-2 text-body-md text-secondary">{subtitle}</p>}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-end gap-2">
        {search && <SearchField value={search.value} onChange={search.onChange} placeholder={search.placeholder} label={search.placeholder} onLaunch={() => overlay.open('search')} />}
        {actions}
        {utilities && (actions || search) && <Separator orientation="vertical" />}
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
