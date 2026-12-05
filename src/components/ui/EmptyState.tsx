import type { ReactNode } from 'react'
import { Icon, type IconProps } from '../icons/Icon'

export function EmptyState({ icon = 'inbox', title, description, action }: { icon?: IconProps['name']; title: ReactNode; description?: ReactNode; action?: ReactNode }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 px-6 py-16 text-center">
      <span className="inline-flex size-12 items-center justify-center rounded-full bg-muted text-secondary">
        <Icon name={icon} size={22} />
      </span>
      <h3 className="text-h2 text-primary">{title}</h3>
      {description && <p className="max-w-sm text-body-md text-secondary">{description}</p>}
      {action && <div className="mt-2 flex gap-2">{action}</div>}
    </div>
  )
}
