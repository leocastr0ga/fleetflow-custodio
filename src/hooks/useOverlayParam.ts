import { useCallback } from 'react'
import { useSearchParams } from 'react-router'

/**
 * Query-driven overlay state. Keys used by the app:
 *  - `modal`   per-page dialogs (e.g. ?modal=invite)
 *  - `overlay` global overlays hosted by OverlayHost (search, notifications, assistant, profile)
 *  - `state`   screen variants (loading, empty, error ...) read with useScreenState
 */
export type OverlayKey = 'modal' | 'overlay' | 'state'

export function useOverlayParam(key: OverlayKey = 'modal') {
  const [params, setParams] = useSearchParams()
  const value = params.get(key)

  const open = useCallback(
    (next: string) => {
      setParams((prev) => {
        const n = new URLSearchParams(prev)
        n.set(key, next)
        return n
      })
    },
    [key, setParams],
  )

  const close = useCallback(() => {
    setParams((prev) => {
      const n = new URLSearchParams(prev)
      n.delete(key)
      return n
    })
  }, [key, setParams])

  return { value, isOpen: (name: string) => value === name, open, close }
}
