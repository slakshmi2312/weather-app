import { useState } from 'react'
import { fetchHistoricalWeather } from '../services/weatherApi'
import { useApp } from '../contexts/AppContext'
import LocationAutocomplete from './LocationAutocomplete'
import UnitToggle from './UnitToggle'
import './HistoricalWeather.css'

const HistoricalWeather = () => {
  const { units } = useApp()
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [location, setLocation] = useState(null)
  const [selectedDate, setSelectedDate] = useState('')

  const handleLocationSelect = (selectedLocation) => {
    setLocation(selectedLocation)
  }

  const handleDateChange = (e) => {
    setSelectedDate(e.target.value)
  }

  const handleFetchHistorical = async () => {
    if (!location) {
      setError('Please select a location first')
      return
    }

    if (!selectedDate) {
      setError('Please select a date')
      return
    }

    setError(null)
    setLoading(true)

    try {
      const query = `${location.name}, ${location.country}`
      const data = await fetchHistoricalWeather(query, selectedDate, units)
      setWeather(data)
    } catch (err) {
      setError(err.message)
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  const getMaxDate = () => {
    const today = new Date()
    today.setDate(today.getDate() - 1)
    return today.toISOString().split('T')[0]
  }

  const getMinDate = () => {
    return '2008-07-01'
  }

  const getTemperatureUnit = () => {
    return units === 'f' ? '°F' : '°C'
  }

  return (
    <div className="historical-weather">
      <h2>Historical Weather</h2>

      <UnitToggle />

      <LocationAutocomplete
        onLocationSelect={handleLocationSelect}
        placeholder="Search for a city..."
      />

      <div className="date-selector">
        <label htmlFor="historical-date">Select Date:</label>
        <input
          type="date"
          id="historical-date"
          value={selectedDate}
          onChange={handleDateChange}
          min={getMinDate()}
          max={getMaxDate()}
        />
        <button
          onClick={handleFetchHistorical}
          disabled={!location || !selectedDate || loading}
          className="fetch-button"
        >
          Get Historical Weather
        </button>
      </div>

      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading historical weather data...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          <span>⚠️</span> 
          <div>
            <strong>Error:</strong> {error}
            <br />
            <small>Check the browser console for more details.</small>
          </div>
        </div>
      )}

      {weather && weather.historical && (
        <div className="historical-results">
          {Object.keys(weather.historical).map((date) => {
            const dayData = weather.historical[date]
            return (
              <div key={date} className="historical-card">
                <div className="historical-header">
                  <h3>{new Date(date).toLocaleDateString('en-US', {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}</h3>
                </div>

                <div className="historical-main">
                  <div className="temp-range">
                    <div className="temp-item">
                      <span className="temp-label">Min</span>
                      <span className="temp-value">{dayData.mintemp}{getTemperatureUnit()}</span>
                    </div>
                    <div className="temp-item">
                      <span className="temp-label">Max</span>
                      <span className="temp-value">{dayData.maxtemp}{getTemperatureUnit()}</span>
                    </div>
                    <div className="temp-item">
                      <span className="temp-label">Avg</span>
                      <span className="temp-value">{dayData.avgtemp}{getTemperatureUnit()}</span>
                    </div>
                  </div>
                </div>

                <div className="historical-details">
                  <div className="detail-item">
                    <span className="detail-label">Sun Hours</span>
                    <span className="detail-value">{dayData.sunhour} hrs</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Total Snow</span>
                    <span className="detail-value">{dayData.totalsnow} cm</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">UV Index</span>
                    <span className="detail-value">{dayData.uv_index}</span>
                  </div>
                  {dayData.astro && (
                    <>
                      <div className="detail-item">
                        <span className="detail-label">Sunrise</span>
                        <span className="detail-value">{dayData.astro.sunrise}</span>
                      </div>
                      <div className="detail-item">
                        <span className="detail-label">Sunset</span>
                        <span className="detail-value">{dayData.astro.sunset}</span>
                      </div>
                    </>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default HistoricalWeather
