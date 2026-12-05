import { useTranslation } from 'react-i18next'
import { NavLink, useNavigate } from 'react-router'
import { Icon } from '../icons/Icon'
import { AiOrb } from '../operations/primitives'
import { BrandMark, UserAvatar } from './brand'
import { CountBadge } from '../ui/Badge'
import { NAV_GROUPS, type NavItem } from './nav'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { setLanguage } from '../../i18n'
import { cn } from '../../lib/cn'

export function Sidebar({ expanded, onToggle }: { expanded: boolean; onToggle: () => void }) {
  const { t, i18n } = useTranslation()
  const overlay = useOverlayParam('overlay')
  const navigate = useNavigate()
  const nextLang = i18n.language === 'ar' ? 'en' : 'ar'
  const langName = i18n.language === 'ar' ? t('shell.languageName') : 'English'

  return (
    <aside
      aria-label="Primary"
      className="relative flex h-dvh shrink-0 flex-col items-stretch gap-1 py-4 transition-[width] duration-150 [width:var(--rail-w)]"
    >
      <div className={cn('flex items-center px-3.5', expanded ? 'justify-between' : 'justify-center')}>
        <button type="button" onClick={() => navigate('/')} aria-label={t('shell.homeLabel')} className="focus-ring inline-flex shrink-0 rounded-[10px]">
          <BrandMark size={40} />
        </button>
      </div>
      <div className="mx-auto mt-3 h-px w-8 bg-line" aria-hidden="true" />
      <button
        type="button"
        onClick={onToggle}
        aria-label={expanded ? t('shell.collapse') : t('shell.expand')}
        aria-expanded={expanded}
        className="focus-ring absolute -end-3 top-5 z-10 inline-flex size-6 items-center justify-center rounded-full border border-line bg-surface text-secondary shadow"
      >
        <Icon name={expanded ? 'chevronLeft' : 'chevronRight'} size={12} />
      </button>

      <nav className="mt-2 flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto px-3.5">
        {NAV_GROUPS.map((group, i) => (
          <div key={group.key} className="flex flex-col gap-0.5">
            {i > 0 && <div className="mx-auto my-2 h-px w-8 bg-line" aria-hidden="true" />}
            {expanded && <div className="px-3 pb-1 pt-1 text-overline uppercase text-tertiary">{t(`groups.${group.key}`)}</div>}
            {group.items.map((item) => (
              <RailLink key={item.key} item={item} expanded={expanded} label={t(`nav.${item.key}`)} />
            ))}
          </div>
        ))}
      </nav>

      <div className="mx-auto mb-1 h-px w-8 bg-line" aria-hidden="true" />
      <div className="flex flex-col gap-1 px-3.5 pt-1">
        <RailLink item={{ key: 'settings', to: '/settings/organization', icon: 'settings' }} expanded={expanded} label={t('nav.settings')} />
        <RailButton
          expanded={expanded}
          icon="translate"
          label={t('shell.languageButton', { name: langName })}
          onClick={() => setLanguage(nextLang)}
        />
        <button
          type="button"
          onClick={() => overlay.open('assistant')}
          aria-label={t('shell.askAi')}
          title={expanded ? undefined : t('shell.askAi')}
          className={cn('focus-ring mt-1 flex h-11 items-center gap-3 rounded-rail bg-surface px-2.5 text-body-md font-medium text-primary shadow-sm', expanded ? 'justify-start' : 'justify-center')}
        >
          <AiOrb size={26} />
          {expanded && <span className="min-w-0 truncate">{t('shell.askAi')}</span>}
        </button>
        <button
          type="button"
          onClick={() => overlay.open('profile')}
          aria-label={t('shell.profile')}
          className={cn('focus-ring mt-2 flex h-12 items-center gap-3 rounded-rail px-2 text-start hover:bg-muted', expanded ? 'w-full' : 'w-full justify-center')}
        >
          <UserAvatar size={32} className="shrink-0 rounded-full" />
          {expanded && (
            <span className="min-w-0">
              <span className="block truncate text-body-sm font-medium text-primary">{t('shell.userName')}</span>
              <span className="block truncate text-caption text-secondary">{t('shell.userRole')}</span>
            </span>
          )}
        </button>
      </div>
    </aside>
  )
}

function RailLink({ item, expanded, label }: { item: NavItem; expanded: boolean; label: string }) {
  return (
    <NavLink
      to={item.to}
      end={item.end}
      aria-label={expanded ? undefined : label}
      title={expanded ? undefined : label}
      className={({ isActive }) =>
        cn(
          'focus-ring relative flex h-10 items-center gap-3 rounded-rail px-2.5 text-body-md transition-colors',
          expanded ? 'justify-start' : 'justify-center',
          isActive ? 'bg-surface text-ff-brand-500 shadow-sm' : 'text-secondary hover:bg-muted hover:text-primary',
        )
      }
    >
      {({ isActive }) => (
        <>
          <Icon name={item.icon} size={18} className={isActive ? 'text-ff-brand-500' : undefined} />
          {expanded && <span className="min-w-0 flex-1 truncate">{label}</span>}
          {item.badge !== undefined && (expanded ? <CountBadge count={item.badge} /> : <span className="absolute -end-0.5 -top-0.5"><CountBadge count={item.badge} /></span>)}
        </>
      )}
    </NavLink>
  )
}

function RailButton({ expanded, icon, label, onClick, accent }: { expanded: boolean; icon: Parameters<typeof Icon>[0]['name']; label: string; onClick: () => void; accent?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={expanded ? undefined : label}
      className={cn('focus-ring flex h-10 items-center gap-3 rounded-rail px-2.5 text-body-md hover:bg-muted hover:text-primary', expanded ? 'justify-start text-secondary' : 'justify-center text-secondary', accent && 'text-ff-brand-500')}
    >
      <Icon name={icon} size={18} />
      {expanded && <span className="min-w-0 truncate">{label}</span>}
    </button>
  )
}
