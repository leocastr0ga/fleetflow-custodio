import { useTranslation } from 'react-i18next'
import { Card } from '../ui/Card'
import { Badge, StatusBadge } from '../ui/Badge'
import { Icon } from '../icons/Icon'
import type { AgentSpec } from '../../data/intelligence'
import { cn } from '../../lib/cn'

/** Agent logo tile (black square with a white glyph), as on the agent cards. */
export function AgentSpecTile({ icon, label, size = 40 }: { icon: Parameters<typeof Icon>[0]['name']; label?: string; size?: number }) {
  return (
    <span className="inline-flex shrink-0 items-center justify-center rounded-md bg-inverse text-inverse-text" style={{ width: size, height: size }}>
      <Icon name={icon} size={Math.round(size * 0.45)} label={label} />
    </span>
  )
}

/** "Needs you" count shown on agent cards. */
export function NeedsYou({ count }: { count: number }) {
  const { t } = useTranslation()
  if (count === 0) return null
  return <Badge tone="warning" dot>{t('intelligence.agents.needsYou', { count })}</Badge>
}

/** One agent on the AI agents overview: tile, needs-you badge, two metrics, latest action, autonomy bar. */
export function AgentSpecOverview({ agent }: { agent: AgentSpec }) {
  const { t } = useTranslation()
  return (
    <Card tone="subtle" className="flex flex-col gap-4">
      <div className="flex items-start justify-between gap-3">
        <AgentSpecTile icon={agent.icon} />
        <NeedsYou count={agent.needsYou} />
      </div>
      <div>
        <h2 className="text-h2 text-primary">{agent.name}</h2>
        <p className="mt-1 text-body-sm text-secondary">{agent.description}</p>
      </div>
      <div className="grid grid-cols-2 gap-4 px-1">
        {agent.metrics.map((m) => (
          <div key={m.label} className="min-w-0">
            <div className="text-metric-md tabular text-primary">{m.value}</div>
            <div className="text-caption text-secondary">{m.label}</div>
          </div>
        ))}
      </div>
      <div className="flex items-center gap-3 rounded-md bg-surface p-3 shadow-drop-sm">
        <span className="tabular text-caption text-tertiary">{agent.latest.time}</span>
        <span className="min-w-0 flex-1 truncate text-body-sm text-primary">{agent.latest.text}</span>
        <StatusBadge status={agent.latest.status === 'waiting' ? 'agentWaiting' : 'agentDone'}>
          {agent.latest.status === 'waiting' ? t('intelligence.agents.waiting') : t('intelligence.agents.done')}
        </StatusBadge>
      </div>
      <div className="mt-auto">
        <div className="flex items-center justify-between text-caption">
          <span className="text-secondary">{t('intelligence.agents.autonomy')}</span>
          <span className="text-primary">{agent.mode}</span>
        </div>
        <div className="mt-2 grid grid-cols-4 gap-1" aria-hidden="true">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={cn('h-1 rounded-full', i < agent.autonomy ? 'bg-ff-brand-500' : 'bg-muted')} />
          ))}
        </div>
      </div>
    </Card>
  )
}
