import { useSyncExternalStore } from 'react'

/**
 * Subscribe to a CSS media query and re-render when it changes.
 * Returns `true` while the query matches, `false` otherwise.
 *
 * Uses `useSyncExternalStore` so there's no effect-driven setState — the
 * subscription is registered directly with the browser's `MediaQueryList`.
 *
 * @example
 *   const isMobile = useMediaQuery('(max-width: 768px)')
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = (callback: () => void) => {
    if (typeof window === 'undefined') return () => {}
    const mql = window.matchMedia(query)
    mql.addEventListener('change', callback)
    return () => mql.removeEventListener('change', callback)
  }
  const getSnapshot = () =>
    typeof window !== 'undefined' && window.matchMedia(query).matches
  const getServerSnapshot = () => false

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot)
}

/** Common breakpoints used across the app, mirroring antd's grid. */
export const BREAKPOINTS = {
  mobile: '(max-width: 767px)',
  tablet: '(max-width: 1023px)',
} as const
