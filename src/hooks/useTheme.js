import { useState } from 'react'

function useTheme() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme)

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark'
    document.documentElement.dataset.theme = next
    setTheme(next)
    try {
      localStorage.setItem('theme', next)
    } catch {
      // The control still works when the browser blocks persistence.
    }
  }

  return { theme, toggleTheme }
}

export default useTheme
