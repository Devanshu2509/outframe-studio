import { useEffect, useRef, useState } from 'react'

const THEME_TRANSITION_MS = 1150
const THEME_STORAGE_KEY = 'outframe-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'light'

  try {
    const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
    if (savedTheme === 'dark' || savedTheme === 'light') {
      return savedTheme
    }
  } catch {
    // Storage can be unavailable (privacy mode, blocked cookies)
  }

  return 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)
  const timeoutRef = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    } catch {
      // Ignore — theme just won't persist
    }
  }, [theme])

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [])

  const toggleTheme = () => {
    const root = document.documentElement

    root.classList.add('theme-switching')

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    setTheme(prev => (prev === 'dark' ? 'light' : 'dark'))

    timeoutRef.current = setTimeout(() => {
      root.classList.remove('theme-switching')
    }, THEME_TRANSITION_MS)
  }

  return { theme, toggleTheme }
}