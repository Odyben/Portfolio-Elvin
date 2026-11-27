import { useSyncExternalStore } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'

/**
 * The visitor's reduced-motion setting. Unlike Motion's own hook it reports false while hydrating a page rendered on
 * the server, so the first client render matches the markup, then follows the visitor's setting.
 */
export function useReducedMotion() {
  return useSyncExternalStore(
    onChange => {
      const media = window.matchMedia(QUERY)
      media.addEventListener('change', onChange)
      return () => media.removeEventListener('change', onChange)
    },
    () => window.matchMedia(QUERY).matches,
    () => false
  )
}
