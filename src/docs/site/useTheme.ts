import { useState } from 'react'

export function useTheme() {
  const [dark, setDark] = useState(() => document.documentElement.classList.contains('dark'))
  return {
    dark,
    toggle: () => {
      const next = !dark
      document.documentElement.classList.toggle('dark', next)
      localStorage.setItem('docs-theme', next ? 'dark' : 'light')
      setDark(next)
    },
  }
}
