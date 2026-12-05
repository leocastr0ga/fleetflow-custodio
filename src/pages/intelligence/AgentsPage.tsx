import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { PageHeader } from '../../components/ui/PageHeader'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import { Icon } from '../../components/icons/Icon'
import { AiOrb } from '../../components/ui/AgentCard'
import { AgentSpecOverview } from '../../components/intelligence/AgentSpec'
import { PauseAgentsFlow } from '../../components/intelligence/Modals'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { AGENTS, AGENT_SUMMARY, ASKS_FIRST, RUNS_ON_OWN } from '../../data/intelligence'

export function AgentsPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const modal = useOverlayParam('modal')

  const actions = (
    <>
      <Button variant="secondary" icon="file" onClick={() => navigate('/agents/activity')}>{t('intelligence.agents.activityLog')}</Button>
      <Button variant="secondary" icon="shield">{t('intelligence.agents.permissions')}</Button>
      <Button variant="dark" icon="lock" onClick={() => modal.open('pause-all')}>{t('intelligence.agents.pauseAll')}</Button>
    </>
  )

  return (
    <>
      <PageHeader breadcrumb={t('intelligence.agents.crumb')} title={t('nav.agents')} search={{ placeholder: t('intelligence.agents.searchPlaceholder') }} actions={actions} />

      <Card tone="inverse" padded={false} role="region" aria-label={t('intelligence.agents.summaryLabel')} className="grid gap-6 p-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:p-8">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex items-center gap-3 text-caption uppercase tracking-wide text-inverse-muted">
            <AiOrb size={20} />
            {t('intelligence.agents.live', { count: 6 })}
          </div>
          <p className="text-statement text-inverse-text md:text-h1">{t('intelligence.agents.headline', { actions: AGENT_SUMMARY.actions, automatic: AGENT_SUMMARY.automatic, awaiting: AGENT_SUMMARY.awaiting })}</p>
          <dl className="mt-auto grid grid-cols-2 gap-6 sm:grid-cols-4">
            <div><dt className="text-caption text-inverse-muted">{t('intelligence.agents.timeSaved')}</dt><dd className="text-metric-md tabular">{AGENT_SUMMARY.time}</dd></div>
            <div><dt className="text-caption text-inverse-muted">{t('intelligence.agents.accuracy')}</dt><dd className="text-metric-md tabular">{AGENT_SUMMARY.accuracy}</dd></div>
            <div><dt className="text-caption text-inverse-muted">{t('intelligence.agents.overrideRate')}</dt><dd className="text-metric-md tabular">{AGENT_SUMMARY.override}</dd></div>
            <div><dt className="text-caption text-inverse-muted">{t('intelligence.agents.awaitingYou')}</dt><dd className="text-metric-md tabular text-ff-lime-400">{AGENT_SUMMARY.awaiting}</dd></div>
          </dl>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="rounded-md bg-inverse-2 p-4">
            <h2 className="mb-3 flex items-center gap-2 text-body-md font-medium"><Icon name="checkCircle" size={16} className="text-ff-success-500" />{t('intelligence.agents.runsOwn')}</h2>
            <ul className="flex flex-col gap-2 text-body-sm text-inverse-muted">
              {RUNS_ON_OWN.map((r) => <li key={r} className="flex items-center gap-2"><Icon name="check" size={12} className="text-ff-success-500" />{r}</li>)}
            </ul>
          </div>
          <div className="rounded-md bg-inverse-2 p-4">
            <h2 className="mb-3 flex items-center gap-2 text-body-md font-medium"><Icon name="lock" size={16} className="text-ff-brand-200" />{t('intelligence.agents.asksFirst')}</h2>
            <ul className="flex flex-col gap-2 text-body-sm text-inverse-muted">
              {ASKS_FIRST.map((r) => <li key={r} className="flex items-center gap-2"><Icon name="lock" size={12} className="text-ff-brand-200" />{r}</li>)}
            </ul>
          </div>
        </div>
      </Card>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {AGENTS.map((a) => <AgentSpecOverview key={a.key} agent={a} />)}
      </div>

      <PauseAgentsFlow open={modal.isOpen('pause-all')} onClose={modal.close} />
    </>
  )
}
