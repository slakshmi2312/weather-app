import { createContext, useContext, useState, useEffect } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('darkMode')
    return saved ? JSON.parse(saved) : false
  })

  const [units, setUnits] = useState(() => {
    const saved = localStorage.getItem('units')
    return saved || 'm' // m = metric, f = fahrenheit
  })

  const [favorites, setFavorites] = useState(() => {
    const saved = localStorage.getItem('favorites')
    return saved ? JSON.parse(saved) : []
  })

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
    document.documentElement.classList.toggle('dark-mode', darkMode)
  }, [darkMode])

  useEffect(() => {
    localStorage.setItem('units', units)
  }, [units])

  useEffect(() => {
    localStorage.setItem('favorites', JSON.stringify(favorites))
  }, [favorites])

  const toggleDarkMode = () => {
    setDarkMode(!darkMode)
  }

  const addFavorite = (location) => {
    const exists = favorites.find(
      fav => fav.name === location.name && fav.country === location.country
    )
    if (!exists) {
      setFavorites([...favorites, location])
    }
  }

  const removeFavorite = (location) => {
    setFavorites(favorites.filter(
      fav => !(fav.name === location.name && fav.country === location.country)
    ))
  }

  const isFavorite = (location) => {
    return favorites.some(
      fav => fav.name === location.name && fav.country === location.country
    )
  }

  return (
    <AppContext.Provider
      value={{
        darkMode,
        toggleDarkMode,
        units,
        setUnits,
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
      }}
    >
      {children}
    </AppContext.Provider>
  )
}
