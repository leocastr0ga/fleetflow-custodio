import { useTranslation } from 'react-i18next'
import { Icon } from '../icons/Icon'
import { Button } from '../ui/Button'
import { AiOrb } from './AgentTag'
import { ANALYST_CONTRIBUTORS } from '../../data/intelligence'
import { cn } from '../../lib/cn'

/** Operations Analyst chat panel beside the analytics charts. The answer is canned sample copy. */
export function AnalystPanel({ className }: { className?: string }) {
  const { t } = useTranslation()
  return (
    <section aria-label={t('intelligence.analytics.analyst')} className={cn('flex flex-col gap-4 rounded-card border border-ff-brand-100 bg-ff-ai-50 p-5', className)}>
      <header className="flex items-start gap-3">
        <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-inverse"><AiOrb className="size-4" /></span>
        <div className="min-w-0 flex-1">
          <h2 className="text-h2 text-primary">{t('intelligence.analytics.analyst')}</h2>
          <p className="text-overline uppercase text-ff-brand-600">{t('intelligence.analytics.askAnything')}</p>
        </div>
        <span className="text-tertiary"><Icon name="more" size={16} label={t('common.more')} /></span>
      </header>
      <div className="ms-auto max-w-[80%] rounded-card bg-inverse px-4 py-3 text-body-md text-inverse-text">{t('intelligence.analytics.question')}</div>
      <div className="rounded-card bg-surface p-4 shadow-drop-sm">
        <p className="text-body-md text-primary">{t('intelligence.analytics.answer')}</p>
        <div className="mt-4 text-overline uppercase text-tertiary">{t('intelligence.analytics.contributors')}</div>
        <ul className="mt-2 flex flex-col gap-3">
          {ANALYST_CONTRIBUTORS.map((c) => (
            <li key={c.label}>
              <div className="flex justify-between text-body-sm text-primary"><span>{c.label}</span><span className="tabular">{c.pct}%</span></div>
              <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-muted"><div className={cn('h-full rounded-full', c.color)} style={{ width: `${c.pct}%` }} /></div>
            </li>
          ))}
        </ul>
        <p className="mt-4 flex items-center gap-1.5 text-caption text-secondary"><Icon name="database" size={12} />{t('intelligence.analytics.basis')}</p>
      </div>
      <div className="text-overline uppercase text-tertiary">{t('intelligence.analytics.recommended')}</div>
      <div className="flex items-center justify-between gap-3 rounded-card bg-surface p-4 shadow-drop-sm">
        <p className="min-w-0 text-body-sm font-medium text-primary">{t('intelligence.analytics.recommendation')}</p>
        <Button variant="secondary" size="sm">{t('intelligence.analytics.enableRule')}</Button>
      </div>
      <div className="flex items-center gap-2 rounded-full border border-strong bg-surface py-2 ps-4 pe-2 text-body-sm text-tertiary">
        <span className="flex-1 truncate">{t('intelligence.analytics.inputPlaceholder')}</span>
        <span className="inline-flex size-7 items-center justify-center rounded-full bg-ff-brand-500 text-white"><Icon name="send" size={14} label={t('intelligence.analytics.send')} /></span>
      </div>
    </section>
  )
}
