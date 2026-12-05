import type { ReactNode } from 'react'
import { cn } from '../../lib/cn'

/** The dark AI orb with a violet ring. Every agent is marked with it. */
export function AiOrb({ size = 20, className }: { size?: number; className?: string }) {
  return (
    <span aria-hidden style={{ width: size, height: size }} className={cn('relative inline-flex shrink-0 items-center justify-center rounded-full bg-inverse', className)}>
      <span className="block rounded-full bg-gradient-to-br from-ff-brand-500 to-ff-ai-400" style={{ width: size * 0.5, height: size * 0.5 }} />
      <span className="absolute -end-0.5 -top-0.5 size-1.5 rounded-full bg-ff-lime-400" />
    </span>
  )
}

/** Agent label: orb + name, violet on the ai tint. */
export function AgentTag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span className={cn('inline-flex h-6 items-center gap-1.5 rounded-full bg-ff-ai-50 pe-2.5 ps-1 text-caption font-medium text-ff-brand-600', className)}>
      <AiOrb size={18} />
      {children}
    </span>
  )
}

/** Uppercase kicker above AI cards ("ROUTE AGENT FLAGGED · 26 MIN AGO"). */
export function AgentKicker({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex h-7 items-center gap-2 rounded-full bg-ff-ai-50 ps-1.5 pe-3 text-overline font-medium uppercase text-ff-brand-600">
      <AiOrb size={18} />
      {children}
    </span>
  )
}

/** Agent label row used as the header of an AgentCard. */
export function AgentLabel({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <div className={cn('flex items-center gap-2 text-overline font-medium uppercase text-ff-brand-600', className)}>
      <AiOrb size={18} />
      {children}
    </div>
  )
}

/** Tinted AI surface: any card that carries an agent's reasoning or recommendation. */
export function AgentCard({ children, className }: { children: ReactNode; className?: string }) {
  return <section className={cn('rounded-card border border-ff-brand-100 bg-ff-ai-50 p-5', className)}>{children}</section>
}
