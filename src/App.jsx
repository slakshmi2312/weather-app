import { useState } from 'react'
import { AppProvider } from './contexts/AppContext'
import './App.css'
import CurrentWeather from './components/CurrentWeather'
import HistoricalWeather from './components/HistoricalWeather'
import MarineWeather from './components/MarineWeather'
import DarkModeToggle from './components/DarkModeToggle'

function App() {
  const [activeTab, setActiveTab] = useState('current')

  return (
    <AppProvider>
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <div>
              <h1>🌤️ Weather App</h1>
              <p>Powered by Weatherstack API</p>
            </div>
            <DarkModeToggle />
          </div>
        </header>

      <nav className="tab-navigation">
        <button
          className={`tab-button ${activeTab === 'current' ? 'active' : ''}`}
          onClick={() => setActiveTab('current')}
        >
          Current Weather
        </button>
        <button
          className={`tab-button ${activeTab === 'historical' ? 'active' : ''}`}
          onClick={() => setActiveTab('historical')}
        >
          Historical Weather
        </button>
        <button
          className={`tab-button ${activeTab === 'marine' ? 'active' : ''}`}
          onClick={() => setActiveTab('marine')}
        >
          Marine Weather
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'current' && <CurrentWeather />}
        {activeTab === 'historical' && <HistoricalWeather />}
        {activeTab === 'marine' && <MarineWeather />}
      </main>
      </div>
    </AppProvider>
  )
}

export default App
