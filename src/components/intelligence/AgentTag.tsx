import { useTranslation } from 'react-i18next'
import { Icon } from '../icons/Icon'
import { cn } from '../../lib/cn'

/** The agent's orb mark (small, decorative). */
export function AiOrb({ className }: { className?: string }) {
  return (
    <span aria-hidden="true" className={cn('relative inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-ff-brand-500', className)}>
      <span className="size-1.5 rounded-full bg-white" />
    </span>
  )
}

/** AI tag shown next to anything an agent produced ("Exception Agent"). */
export function AgentTag({ name, dark = false, className }: { name: string; dark?: boolean; className?: string }) {
  return (
    <span className={cn('inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 text-caption font-medium', dark ? 'bg-inverse text-inverse-text' : 'bg-ff-ai-50 text-ff-brand-600', className)}>
      <AiOrb className="size-3.5" />
      {name}
    </span>
  )
}

/** Agent logo tile (black square with a white glyph), as on the agent cards. */
export function AgentTile({ icon, label, size = 40 }: { icon: Parameters<typeof Icon>[0]['name']; label?: string; size?: number }) {
  return (
    <span className="inline-flex shrink-0 items-center justify-center rounded-md bg-inverse text-inverse-text" style={{ width: size, height: size }}>
      <Icon name={icon} size={Math.round(size * 0.45)} label={label} />
    </span>
  )
}

/** Lavender "needs you" pill used on agent cards. */
export function NeedsYou({ count }: { count: number }) {
  const { t } = useTranslation()
  if (count === 0) return null
  return (
    <span className="inline-flex h-6 items-center gap-1.5 rounded-full bg-ff-warning-50 px-2.5 text-caption font-medium text-ff-warning-700">
      <span className="size-1.5 rounded-full bg-ff-warning-500" />
      {t('intelligence.agents.needsYou', { count })}
    </span>
  )
}
