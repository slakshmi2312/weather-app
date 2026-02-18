import { useState } from 'react'
import { fetchCurrentWeather } from '../services/weatherApi'
import { useApp } from '../contexts/AppContext'
import WeatherForecast from './WeatherForecast'
import UnitToggle from './UnitToggle'
import GeolocationButton from './GeolocationButton'
import Favorites from './Favorites'
import FavoriteButton from './FavoriteButton'
import './CurrentWeather.css'

const CurrentWeather = () => {
  const { units } = useApp()
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [location, setLocation] = useState(null)
  const [manualQuery, setManualQuery] = useState('')

  const fetchWeather = async (query) => {
    setError(null)
    setLoading(true)
    
    try {
      console.log('Fetching weather for:', query)
      const data = await fetchCurrentWeather(query, units)
      console.log('Weather data received:', data)
      setWeather(data)
      // Update location state for forecast and favorites
      if (data.location) {
        setLocation({
          name: data.location.name,
          country: data.location.country,
          lat: data.location.lat,
          lon: data.location.lon,
        })
      }
    } catch (err) {
      console.error('Error in fetchWeather:', err)
      setError(err.message)
      setWeather(null)
    } finally {
      setLoading(false)
    }
  }

  const handleLocationSelect = async (selectedLocation) => {
    setLocation(selectedLocation)
    const query = `${selectedLocation.name}, ${selectedLocation.country}`
    setManualQuery(query)
    await fetchWeather(query)
  }

  const handleGeolocationFound = async (location) => {
    const query = location.lat && location.lon 
      ? `${location.lat},${location.lon}`
      : `${location.name}, ${location.country}`
    setManualQuery(query)
    await fetchWeather(query)
  }

  const getTemperatureUnit = () => {
    return units === 'f' ? '°F' : '°C'
  }

  const getWindUnit = () => {
    return units === 'f' ? 'mph' : 'km/h'
  }

  const handleManualSearch = async (e) => {
    e.preventDefault()
    if (manualQuery.trim()) {
      await fetchWeather(manualQuery.trim())
    }
  }

  return (
    <div className="current-weather">
      <h2>Current Weather</h2>
      
      <UnitToggle />
      
      <Favorites onLocationSelect={handleLocationSelect} />
      
      <GeolocationButton onLocationFound={handleGeolocationFound} />
      
      <div className="search-section">
        <form onSubmit={handleManualSearch} className="manual-search-form">
          <input
            type="text"
            value={manualQuery}
            onChange={(e) => setManualQuery(e.target.value)}
            placeholder="Enter city name (e.g., New York, London)"
            className="manual-input"
          />
          <button type="submit" className="search-button" disabled={loading || !manualQuery.trim()}>
            Search
          </button>
        </form>
      </div>

      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading weather data...</p>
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

      {weather && weather.current && (
        <div className="weather-card">
          <div className="weather-header">
            <div className="location-info">
              <h3>{weather.location.name}</h3>
              <p>{weather.location.region}, {weather.location.country}</p>
              <p className="local-time">
                Local Time: {weather.location.localtime}
              </p>
            </div>
            <div className="weather-icon">
              <img
                src={weather.current.weather_icons[0]}
                alt={weather.current.weather_descriptions[0]}
              />
            </div>
          </div>

          <div className="weather-main">
            <div className="temperature-header">
              <div className="temperature">
                {weather.current.temperature}{getTemperatureUnit()}
              </div>
              {location && <FavoriteButton location={location} />}
            </div>
            <div className="feels-like">
              Feels like {weather.current.feelslike}{getTemperatureUnit()}
            </div>
            <div className="description">
              {weather.current.weather_descriptions[0]}
            </div>
          </div>

          <div className="weather-details">
            <div className="detail-item">
              <span className="detail-label">Wind Speed</span>
              <span className="detail-value">
                {weather.current.wind_speed} {getWindUnit()} {weather.current.wind_dir}
              </span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Humidity</span>
              <span className="detail-value">{weather.current.humidity}%</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Pressure</span>
              <span className="detail-value">{weather.current.pressure} mb</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Precipitation</span>
              <span className="detail-value">{weather.current.precip} mm</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">UV Index</span>
              <span className="detail-value">{weather.current.uv_index}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Visibility</span>
              <span className="detail-value">{weather.current.visibility} km</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Cloud Cover</span>
              <span className="detail-value">{weather.current.cloudcover}%</span>
            </div>
            {weather.current.air_quality && (
              <div className="detail-item">
                <span className="detail-label">Air Quality</span>
                <span className="detail-value">
                  {weather.current.air_quality['us-epa-index'] === 1 ? 'Good' :
                   weather.current.air_quality['us-epa-index'] === 2 ? 'Moderate' :
                   weather.current.air_quality['us-epa-index'] === 3 ? 'Unhealthy for Sensitive Groups' :
                   weather.current.air_quality['us-epa-index'] === 4 ? 'Unhealthy' :
                   weather.current.air_quality['us-epa-index'] === 5 ? 'Very Unhealthy' : 'Hazardous'}
                </span>
              </div>
            )}
          </div>
        </div>
      )}

      {location && <WeatherForecast location={location} />}
    </div>
  )
}

export default CurrentWeather
