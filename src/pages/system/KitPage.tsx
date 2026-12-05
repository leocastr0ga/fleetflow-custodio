import { useTranslation } from 'react-i18next'
import { Link, useParams } from 'react-router'
import { PageHeader } from '../../components/shell/PageHeader'
import { KIT_SECTIONS, KitSectionContent, type KitSectionKey } from '../../components/system/KitSections'
import { cn } from '../../lib/cn'

export function KitPage() {
  const { t } = useTranslation()
  const { section } = useParams()
  const current: KitSectionKey = (KIT_SECTIONS as readonly string[]).includes(section ?? '') ? (section as KitSectionKey) : 'ai'
  return (
    <>
      <PageHeader breadcrumb={t('intelligence.system.kit.crumb')} title={t('intelligence.system.kit.title')} />
      <nav aria-label={t('intelligence.system.kit.sections')} className="mb-8 flex flex-wrap gap-2 border-b border-line pb-6">
        {KIT_SECTIONS.map((s) => (
          <Link
            key={s}
            to={`/kit/${s}`}
            aria-current={s === current ? 'page' : undefined}
            className={cn('focus-ring inline-flex h-8 items-center rounded-full border px-3.5 text-body-sm', s === current ? 'border-inverse bg-inverse text-inverse-text' : 'border-strong bg-surface text-primary hover:bg-subtle')}
          >
            {s}
          </Link>
        ))}
      </nav>
      <div className="flex flex-col gap-8">
        <KitSectionContent section={current} />
      </div>
    </>
  )
}
