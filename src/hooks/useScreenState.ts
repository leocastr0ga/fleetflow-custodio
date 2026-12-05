import { useSearchParams } from 'react-router'

/** Current `?state=` variant of a screen, or null for the default state. */
export function useScreenState(): string | null {
  const [params] = useSearchParams()
  return params.get('state')
}
