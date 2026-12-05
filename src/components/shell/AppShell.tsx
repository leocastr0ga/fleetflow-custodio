import { useEffect, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { Outlet } from 'react-router'
import { Sidebar } from './Sidebar'
import { OverlayHost } from '../overlays/OverlayHost'
import { EmptyState } from '../ui/EmptyState'
import { Button } from '../ui/Button'
import { useScreenState } from '../../hooks/useScreenState'

/** Rail + white surface panel. Collapsed (72px) by default; expanded is 232px. */
export function AppShell() {
  const [expanded, setExpanded] = useState(false)
  const state = useScreenState()
  const { t } = useTranslation()

  useEffect(() => {
    document.documentElement.dataset.sidebar = expanded ? 'expanded' : 'collapsed'
  }, [expanded])

  return (
    <div className="flex h-dvh overflow-hidden bg-canvas">
      <Sidebar expanded={expanded} onToggle={() => setExpanded((e) => !e)} />
      <main id="main" className="my-2 me-2 flex min-w-0 flex-1 flex-col overflow-y-auto rounded-panel bg-surface">
        <div className="mx-auto w-full max-w-[1280px] flex-1 px-7 pb-10 pt-7">
          {state === 'error' ? (
            <EmptyState
              icon="warningCircle"
              title={t('error.title')}
              description={`${t('error.code')} · ${t('error.description')}`}
              action={<Button variant="secondary" icon="refresh">{t('error.retry')}</Button>}
            />
          ) : (
            <Outlet />
          )}
        </div>
      </main>
      <OverlayHost />
    </div>
  )
}

/** Centered card for sign-in, reset and invite screens (no rail). */
export function AuthLayout() {
  return (
    <div className="flex min-h-dvh items-center justify-center bg-canvas p-4">
      <div className="w-full max-w-lg rounded-panel bg-surface p-8 shadow-drop-md">
        <Outlet />
      </div>
    </div>
  )
}
