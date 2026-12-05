import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'
import { AiOrb } from './AgentCard'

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
