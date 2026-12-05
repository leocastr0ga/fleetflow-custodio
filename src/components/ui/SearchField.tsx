import { useTranslation } from 'react-i18next'
import { Icon } from '../icons/Icon'
import { cn } from '../../lib/cn'

/**
 * The one search field. Controlled (onChange) it filters its page; without onChange it is a
 * launcher: focusing it calls onLaunch (the header opens global search there).
 */
export function SearchField({ value, onChange, onLaunch, placeholder, label, shortcut = true, className }: {
  value?: string
  onChange?: (v: string) => void
  onLaunch?: () => void
  placeholder?: string
  label?: string
  shortcut?: boolean
  className?: string
}) {
  const { t } = useTranslation()
  return (
    <label className={cn('focus-ring flex h-10 w-64 max-w-full items-center gap-2 rounded-full bg-subtle ps-4 pe-2 text-body-md text-tertiary', className)}>
      <Icon name="search" size={14} />
      <input
        type="search"
        aria-label={label ?? t('header.searchLabel')}
        placeholder={placeholder ?? t('header.search')}
        value={onChange ? (value ?? '') : undefined}
        readOnly={!onChange}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={() => {
          if (!onChange) onLaunch?.()
        }}
        className="min-w-0 flex-1 bg-transparent text-primary outline-none placeholder:text-tertiary"
      />
      {shortcut && <kbd className="rounded-md bg-surface px-1.5 py-0.5 text-caption text-tertiary shadow-drop-sm">⌘K</kbd>}
    </label>
  )
}
