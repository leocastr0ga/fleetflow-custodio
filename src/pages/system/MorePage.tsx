import { useTranslation } from 'react-i18next'
import { Link, useNavigate } from 'react-router'
import { PageHeader } from '../../components/shell/PageHeader'
import { Avatar } from '../../components/ui/Avatar'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Icon } from '../../components/icons/Icon'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { MORE_GROUPS } from '../../data/intelligence-system'

export function MorePage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const overlay = useOverlayParam('overlay')
  const groups = MORE_GROUPS.filter((g) => g.key !== 'workspace')
  const workspace = MORE_GROUPS.find((g) => g.key === 'workspace')!

  const renderGroup = (g: (typeof MORE_GROUPS)[number]) => (
    <section key={g.key} aria-labelledby={`more-${g.key}`} className="flex flex-col gap-2">
      <h2 id={`more-${g.key}`} className="text-overline uppercase text-tertiary">{t(`intelligence.system.more.group.${g.key}`)}</h2>
      <Card tone="surface" padded={false} className="divide-y divide-line overflow-hidden">
        {g.items.map((item) => {
          const row = (
            <>
              <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-md bg-subtle"><Icon name={item.icon} size={18} /></span>
              <span className="min-w-0 flex-1 text-body-md text-primary">{item.label}</span>
              {item.count && <span className="tabular text-body-sm text-secondary">{item.count}</span>}
              {item.badge !== undefined && <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-inverse px-1.5 text-[11px] font-semibold leading-5 text-inverse-text">{item.badge}</span>}
              <Icon name="chevronRight" size={14} className="text-tertiary" />
            </>
          )
          const cls = 'focus-ring flex min-h-14 items-center gap-3 px-4 py-2 hover:bg-subtle'
          if (item.overlay) return <button key={item.label} type="button" onClick={() => overlay.open(item.overlay!)} className={`${cls} w-full text-start`}>{row}</button>
          return <Link key={item.label} to={item.to} className={cls}>{row}</Link>
        })}
      </Card>
    </section>
  )

  return (
    <>
      <PageHeader title={t('intelligence.system.more.title')} />
      <Link to="/settings/organization" className="focus-ring mb-7 flex max-w-2xl items-center gap-4 rounded-card border border-line bg-surface p-4 hover:bg-subtle">
        <Avatar name={t('shell.userName')} size={56} />
        <span className="min-w-0 flex-1">
          <span className="block text-h3 text-primary">{t('shell.userName')}</span>
          <span className="block text-body-sm text-secondary">{t('intelligence.system.more.role')}</span>
        </span>
        <Icon name="chevronRight" size={16} className="text-tertiary" />
      </Link>
      <div className="grid items-start gap-6 md:grid-cols-2 xl:grid-cols-3">
        {groups.map(renderGroup)}
        <div className="flex flex-col gap-6">
          {renderGroup(workspace)}
          <Button variant="secondary" icon="logout" className="w-fit" onClick={() => navigate('/login')}>{t('nav.signOut')}</Button>
        </div>
      </div>
    </>
  )
}
