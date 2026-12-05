import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { PageHeader } from '../../components/shell/PageHeader'
import { Segmented } from '../../components/intelligence/Segmented'
import { Icon } from '../../components/icons/Icon'
import { setLanguage, type Lang } from '../../i18n'
import { SCREEN_GROUPS } from '../../data/intelligence-system'

/** Index of the 85 linked screens of the original (ids s01 to s81), grouped as the original groups them. */
export function ScreensPage() {
  const { t, i18n } = useTranslation()
  const [query, setQuery] = useState('')
  const q = query.trim().toLowerCase()
  const total = SCREEN_GROUPS.reduce((n, g) => n + g.items.length, 0)
  const lang = (i18n.language === 'ar' ? 'ar' : 'en') as Lang

  return (
    <>
      <PageHeader
        breadcrumb={`${total} screens`}
        title="Screen index"
        actions={
          <>
            <label className="relative">
              <span className="sr-only">{t('intelligence.system.screens.find')}</span>
              <Icon name="search" size={16} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-tertiary" />
              <input value={query} onChange={(e) => setQuery(e.target.value)} type="search" placeholder={t('intelligence.system.screens.find')} className="focus-ring h-10 w-64 rounded-full bg-muted ps-10 pe-4 text-body-md text-primary placeholder:text-tertiary" />
            </label>
            <Segmented
              label={t('intelligence.system.screens.language')}
              value={lang}
              onChange={(v) => setLanguage(v)}
              options={[{ value: 'en', label: 'English' }, { value: 'ar', label: 'العربية' }]}
            />
          </>
        }
      />
      <p className="-mt-4 mb-7 text-body-md text-secondary">Every frame in the FleetFlow kit, live in code. Each link opens the screen with its state or dialog.</p>
      <div className="flex flex-col gap-8">
        {SCREEN_GROUPS.map((g) => {
          const items = g.items.filter((s) => !q || s.name.toLowerCase().includes(q) || s.to.toLowerCase().includes(q) || s.id.includes(q))
          if (items.length === 0) return null
          return (
            <section key={g.key} aria-labelledby={`group-${g.key}`}>
              <h2 id={`group-${g.key}`} className="mb-3 text-overline uppercase text-tertiary">
                {g.title} · {items.length}
              </h2>
              <ul className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
                {items.map((s) => (
                  <li key={s.id}>
                    <Link to={s.to} className="focus-ring group flex items-center gap-4 rounded-card border border-line bg-surface p-3 transition-colors hover:bg-subtle">
                      <span className="inline-flex h-10 min-w-12 items-center justify-center rounded-md bg-muted px-2 text-caption tabular text-secondary">{s.id}</span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-body-md font-medium text-primary">{s.name}</span>
                        <span className="block truncate text-caption text-secondary">{s.to}</span>
                      </span>
                      <Icon name="arrowRight" size={16} className="text-tertiary transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>
    </>
  )
}
