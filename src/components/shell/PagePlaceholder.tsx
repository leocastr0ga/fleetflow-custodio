import type { ReactNode } from 'react'
import { useTranslation } from 'react-i18next'
import { PageHeader } from '../ui/PageHeader'
import { Card } from '../ui/Card'

/** Stand-in for a screen that a later phase builds. Replace the page file, not this component. */
export function PagePlaceholder({ title, breadcrumb, actions, utilities = true }: { title: string; breadcrumb?: ReactNode; actions?: ReactNode; utilities?: boolean }) {
  const { t } = useTranslation()
  return (
    <>
      <PageHeader breadcrumb={breadcrumb} title={title} actions={actions} utilities={utilities} />
      <Card tone="subtle" className="flex min-h-64 items-center justify-center px-6 py-16 text-center">
        <p className="max-w-md text-body-md text-secondary">{t('placeholder.body')}</p>
      </Card>
    </>
  )
}
