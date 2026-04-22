import { createContext, useContext, useEffect, useState } from 'react'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    try {
      const stored = localStorage.getItem('invTheme')
      return stored !== null ? stored === 'dark' : true
    } catch {
      return true
    }
  })

  useEffect(() => {
    try { localStorage.setItem('invTheme', dark ? 'dark' : 'light') } catch {}
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  // Apply on mount
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [])

  return (
    <ThemeContext.Provider value={{ dark, setDark }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
