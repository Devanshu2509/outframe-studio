import { useEffect, useRef, useState } from 'react'

const THEME_TRANSITION_MS = 1150

export function useTheme() {
  const [theme, setTheme] = useState('dark')
  const timeoutRef = useRef(null)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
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