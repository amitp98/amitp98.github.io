import { createContext, useEffect, useState } from 'react'
import PropTypes from 'prop-types'

const ThemeContext = createContext()
const darkModeQuery = '(prefers-color-scheme: dark)'

const ThemeProvider = ({ children }) => {
  const [themeName, setThemeName] = useState(() =>
    window.matchMedia(darkModeQuery).matches ? 'dark' : 'light'
  )

  useEffect(() => {
    const preference = window.matchMedia(darkModeQuery)
    const updateTheme = ({ matches }) => setThemeName(matches ? 'dark' : 'light')

    preference.addEventListener('change', updateTheme)
    updateTheme(preference)
    return () => preference.removeEventListener('change', updateTheme)
  }, [])

  const toggleTheme = () => {
    setThemeName((currentTheme) => currentTheme === 'dark' ? 'light' : 'dark')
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
