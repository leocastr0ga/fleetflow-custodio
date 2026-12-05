import { useTranslation } from 'react-i18next'
import { useNavigate } from 'react-router'
import { PageHeader } from '../../components/shell/PageHeader'
import { Button } from '../../components/ui/Button'
import { Icon } from '../../components/icons/Icon'
import { AgentCard } from '../../components/intelligence/AgentCard'
import { AiOrb } from '../../components/intelligence/AgentTag'
import { PauseAgentsDialog } from '../../components/intelligence/Modals'
import { useOverlayParam } from '../../hooks/useOverlayParam'
import { AGENTS, AGENT_SUMMARY, ASKS_FIRST, RUNS_ON_OWN } from '../../data/intelligence'

export function AgentsPage() {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const modal = useOverlayParam('modal')

  const actions = (
    <>
      <label className="relative hidden lg:block">
        <span className="sr-only">{t('intelligence.agents.search')}</span>
        <Icon name="search" size={16} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-tertiary" />
        <input type="search" placeholder={t('intelligence.agents.searchPlaceholder')} className="focus-ring h-10 w-72 rounded-full bg-muted ps-10 pe-12 text-body-md text-primary placeholder:text-tertiary" />
        <kbd className="pointer-events-none absolute end-3 top-1/2 -translate-y-1/2 rounded-sm bg-surface px-1.5 text-caption text-tertiary">⌘K</kbd>
      </label>
      <Button variant="secondary" icon="file" onClick={() => navigate('/agents/activity')}>{t('intelligence.agents.activityLog')}</Button>
      <Button variant="secondary" icon="shield">{t('intelligence.agents.permissions')}</Button>
      <Button variant="dark" icon="lock" onClick={() => modal.open('pause-all')}>{t('intelligence.agents.pauseAll')}</Button>
    </>
  )

  return (
    <>
      <PageHeader breadcrumb={t('intelligence.agents.crumb')} title={t('nav.agents')} actions={actions} />

      <section aria-label={t('intelligence.agents.summaryLabel')} className="grid gap-6 rounded-card bg-inverse p-6 text-inverse-text lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)] lg:p-8">
        <div className="flex min-w-0 flex-col gap-6">
          <div className="flex items-center gap-3 text-caption uppercase tracking-wide text-inverse-muted">
            <AiOrb className="size-5" />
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
      </section>

      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {AGENTS.map((a) => <AgentCard key={a.key} agent={a} />)}
      </div>

      <PauseAgentsDialog open={modal.isOpen('pause-all')} onClose={modal.close} />
    </>
  )
}
