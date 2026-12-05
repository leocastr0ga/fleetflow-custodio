import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { HeaderUtilities } from '../shell/PageHeader'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { AiOrb } from './primitives'
import { cn } from '../../lib/cn'
import { Icon } from '../icons/Icon'

/** Operations page header: same grid as the kit PageHeader, plus an optional subtitle under the title. */
export function OpsHeader({
  breadcrumb,
  title,
  subtitle,
  back,
  actions,
  utilities = true,
  className,
}: {
  breadcrumb?: ReactNode
  title: ReactNode
  subtitle?: ReactNode
  back?: { to: string; label: string }
  actions?: ReactNode
  utilities?: boolean
  className?: string
}) {
  return (
    <header className={cn('mb-7 flex flex-wrap items-end justify-between gap-x-4 gap-y-4', className)}>
      <div className="flex min-w-0 items-start gap-4">
        {back && (
          <Link to={back.to} aria-label={back.label} className="focus-ring mt-1 inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-line bg-surface text-secondary hover:bg-subtle hover:text-primary">
            <Icon name="arrowLeft" size={16} />
          </Link>
        )}
        <div className="min-w-0 max-w-[20rem]">
          {breadcrumb && <div className="text-overline uppercase text-tertiary">{breadcrumb}</div>}
          <h1 className="mt-1 text-h1 text-primary md:text-display-lg">{title}</h1>
          {subtitle && <p className="mt-2 max-w-xs text-body-md text-secondary">{subtitle}</p>}
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-end gap-2">
        {actions}
        {utilities && actions ? <span className="mx-1 hidden h-6 w-px bg-line sm:block" aria-hidden="true" /> : null}
        {utilities && <HeaderUtilities />}
      </div>
    </header>
  )
}

/**
 * Search field. Without onChange it is a launcher: focusing it opens global search (?overlay=search).
 * With onChange it filters the page it sits on.
 */
export function SearchPill({ value, onChange, className }: { value?: string; onChange?: (v: string) => void; className?: string }) {
  const { t } = useTranslation()
  const overlay = useOverlayParam('overlay')
  return (
    <label className={cn('focus-ring flex h-10 w-64 max-w-full items-center gap-2 rounded-full bg-subtle ps-4 pe-2 text-body-md text-tertiary', className)}>
      <Icon name="search" size={14} />
      <input
        type="search"
        aria-label={t('header.searchLabel')}
        placeholder={t('header.search')}
        value={onChange ? (value ?? '') : undefined}
        readOnly={!onChange}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={() => {
          if (!onChange) overlay.open('search')
        }}
        className="min-w-0 flex-1 bg-transparent text-primary outline-none placeholder:text-tertiary"
      />
      <kbd className="rounded-md bg-surface px-1.5 py-0.5 text-caption text-tertiary shadow-drop-sm">⌘K</kbd>
    </label>
  )
}

/** "Monitoring 1,284 | 3 approvals" pill, links to the agents screen. */
export function MonitoringPill({ count = '1,284', approvals = 3 }: { count?: string; approvals?: number }) {
  const { t } = useTranslation()
  return (
    <Link to="/agents" className="focus-ring inline-flex h-10 items-center gap-2 rounded-full bg-ff-ai-50 pe-4 ps-1.5 text-body-sm font-medium text-ff-brand-600">
      <AiOrb size={28} />
      <span>{t('operations.common.monitoring', { count })}</span>
      <span className="h-4 w-px bg-ff-brand-100" aria-hidden />
      <span className="font-normal">{t('operations.common.approvals', { count: approvals })}</span>
    </Link>
  )
}
