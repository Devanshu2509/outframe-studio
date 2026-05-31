import { useEffect, useRef, useState } from 'react'

const THEME_TRANSITION_MS = 1150
const THEME_STORAGE_KEY = 'outframe-theme'

function getInitialTheme() {
  if (typeof window === 'undefined') return 'dark'

  const savedTheme = window.localStorage.getItem(THEME_STORAGE_KEY)
  if (savedTheme === 'dark' || savedTheme === 'light') {
    return savedTheme
  }

  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

export function useTheme() {
  const [theme, setTheme] = useState(getInitialTheme)
  const timeoutRef = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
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