import { useCallback, useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

/** Shared with the bootstrap script in index.html and the NMR Titration planner. */
export const THEME_STORAGE_KEY = 'huanglab-theme'

const THEME_COLOR: Record<Theme, string> = { light: '#f6f4ef', dark: '#0d141e' }

// The source of truth is the data-theme attribute on <html>, so every subscriber
// (and anything outside React) stays in sync.
function getTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange)
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })
  return () => observer.disconnect()
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme)

  const setTheme = useCallback((next: Theme) => {
    document.documentElement.dataset.theme = next
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', THEME_COLOR[next])
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next)
    } catch {
      // Storage can be unavailable (private mode); the theme still applies for this visit.
    }
  }, [])

  return { theme, setTheme, toggle: () => setTheme(theme === 'dark' ? 'light' : 'dark') }
}
