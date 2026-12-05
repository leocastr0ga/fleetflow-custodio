import * as RadixToast from '@radix-ui/react-toast'
import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react'
import { cn } from '../../lib/cn'
import { Icon } from '../icons/Icon'
import type { Tone } from './Badge'

interface ToastItem { id: number; title: ReactNode; description?: ReactNode; tone: Tone }
interface ToastApi { toast: (t: { title: ReactNode; description?: ReactNode; tone?: Tone }) => void }

const ToastContext = createContext<ToastApi | null>(null)

const ICON: Partial<Record<Tone, 'checkCircle' | 'errorCircle' | 'info'>> = { success: 'checkCircle', danger: 'errorCircle', ai: 'info' }

/** Mount once at the app root. Pages call useToast().toast({ title }) for "Saved" and approve confirmations. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<ToastItem[]>([])
  const toast = useCallback<ToastApi['toast']>((t) => {
    setItems((prev) => [...prev, { id: Date.now() + Math.random(), title: t.title, description: t.description, tone: t.tone ?? 'success' }])
  }, [])
  const api = useMemo(() => ({ toast }), [toast])
  return (
    <ToastContext.Provider value={api}>
      <RadixToast.Provider swipeDirection="right" duration={4000}>
        {children}
        {items.map((it) => (
          <RadixToast.Root
            key={it.id}
            onOpenChange={(open) => { if (!open) setItems((prev) => prev.filter((x) => x.id !== it.id)) }}
            className="flex items-start gap-3 rounded-card border border-line bg-surface p-4 shadow-drop-lg"
          >
            {ICON[it.tone] && <Icon name={ICON[it.tone]!} size={18} className={cn(it.tone === 'danger' ? 'text-ff-danger-500' : it.tone === 'ai' ? 'text-ff-brand-500' : 'text-ff-success-500')} />}
            <div className="min-w-0 flex-1">
              <RadixToast.Title className="text-body-md font-medium text-primary">{it.title}</RadixToast.Title>
              {it.description && <RadixToast.Description className="mt-0.5 text-body-sm text-secondary">{it.description}</RadixToast.Description>}
            </div>
          </RadixToast.Root>
        ))}
        <RadixToast.Viewport className="fixed bottom-4 end-4 z-[60] flex w-96 max-w-[calc(100%-2rem)] flex-col gap-2 outline-none" />
      </RadixToast.Provider>
    </ToastContext.Provider>
  )
}

export function useToast(): ToastApi {
  const ctx = useContext(ToastContext)
  if (!ctx) throw new Error('useToast must be used inside ToastProvider')
  return ctx
}
