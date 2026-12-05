import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { EmptyState } from '../../components/ui/EmptyState'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'

/** Catch-all (`*`) inside the shell. */
export function NotFoundPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  return (
    <Card tone="subtle" className="mt-16">
      <EmptyState
        icon="fileNotFound"
        title={t('notFound.title')}
        description={`${t('notFound.code')} · ${t('notFound.description')}`}
        action={
          <>
            <Button variant="secondary" icon="search">{t('notFound.search')}</Button>
            <Button variant="primary" onClick={() => navigate("/")}>{t("notFound.home")}</Button>
          </>
        }
      />
    </Card>
  )
}
