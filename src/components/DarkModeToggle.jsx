import { useApp } from '../contexts/AppContext'
import './DarkModeToggle.css'

const DarkModeToggle = () => {
  const { darkMode, toggleDarkMode } = useApp()

  return (
    <button className="dark-mode-toggle" onClick={toggleDarkMode}>
      {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
    </button>
  )
}

export default DarkModeToggle
