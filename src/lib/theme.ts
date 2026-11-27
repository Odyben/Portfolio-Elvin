import { useCallback, useSyncExternalStore } from 'react'

type Theme = 'light' | 'dark'

const listeners = new Set<() => void>()
const DARK = '(prefers-color-scheme: dark)'

// The theme in force: the visitor's pick if they made one (set on <html> before paint), else the system's
function read(): Theme {
  const picked = document.documentElement.getAttribute('data-theme')
  if (picked === 'light' || picked === 'dark') return picked
  return window.matchMedia(DARK).matches ? 'dark' : 'light'
}

export function useTheme() {
  const theme = useSyncExternalStore<Theme>(
    fn => {
      listeners.add(fn)
      const media = window.matchMedia(DARK)
      media.addEventListener('change', fn)
      return () => {
        listeners.delete(fn)
        media.removeEventListener('change', fn)
      }
    },
    read,
    () => 'light'
  )

  const toggle = useCallback(() => {
    const next: Theme = read() === 'dark' ? 'light' : 'dark'
    document.documentElement.setAttribute('data-theme', next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      /* private mode: the pick lasts for this visit only */
    }
    listeners.forEach(fn => fn())
  }, [])

  return { theme, toggle }
}
