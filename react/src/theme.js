import { createContext, useEffect, useState } from 'react'
import PropTypes from 'prop-types'

const ThemeContext = createContext()
const darkModeQuery = '(prefers-color-scheme: dark)'

const ThemeProvider = ({ children }) => {
  const [savedTheme, setSavedTheme] = useState(() => {
    try {
      const value = window.localStorage.getItem('portfolio-theme')
      return value === 'light' || value === 'dark' ? value : null
    } catch {
      return null
    }
  })
  const [systemTheme, setSystemTheme] = useState(() =>
    window.matchMedia(darkModeQuery).matches ? 'dark' : 'light'
  )
  const themeName = savedTheme ?? systemTheme

  useEffect(() => {
    const preference = window.matchMedia(darkModeQuery)
    const updateTheme = ({ matches }) => setSystemTheme(matches ? 'dark' : 'light')

    preference.addEventListener('change', updateTheme)
    updateTheme(preference)
    return () => preference.removeEventListener('change', updateTheme)
  }, [])

  const toggleTheme = () => {
    const nextTheme = themeName === 'dark' ? 'light' : 'dark'
    setSavedTheme(nextTheme)
    try {
      window.localStorage.setItem('portfolio-theme', nextTheme)
    } catch {
      // The theme remains active for this page when storage is unavailable.
    }
  }

  return (
    <ThemeContext.Provider value={[{ themeName, toggleTheme }]}>
      {children}
    </ThemeContext.Provider>
  )
}

ThemeProvider.propTypes = {
  children: PropTypes.node.isRequired,
}

export { ThemeProvider, ThemeContext }
