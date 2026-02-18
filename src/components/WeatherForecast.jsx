import { useState, useEffect } from 'react'
import { fetchWeatherForecast } from '../services/weatherApi'
import { useApp } from '../contexts/AppContext'
import './WeatherForecast.css'

const WeatherForecast = ({ location }) => {
  const { units } = useApp()
  const [forecast, setForecast] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (location) {
      fetchForecastData()
    }
  }, [location, units])

  const fetchForecastData = async () => {
    if (!location) return

    setError(null)
    setLoading(true)

    try {
      const query = `${location.name}, ${location.country}`
      const data = await fetchWeatherForecast(query, 7, units)
      setForecast(data)
    } catch (err) {
      setError(err.message)
      setForecast(null)
    } finally {
      setLoading(false)
    }
  }

  const getTemperatureUnit = () => {
    return units === 'f' ? '°F' : '°C'
  }

  const getWindUnit = () => {
    return units === 'f' ? 'mph' : 'km/h'
  }

  if (!location) {
    return (
      <div className="forecast-placeholder">
        <p>Select a location to see the 7-day forecast</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading forecast...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="error-message">
        <span>⚠️</span> {error}
      </div>
    )
  }

  if (!forecast || !forecast.forecast) {
    return null
  }

  const forecastDays = Object.keys(forecast.forecast)
    .sort()
    .slice(0, 7)
    .map(date => ({
      date,
      ...forecast.forecast[date]
    }))

  return (
    <div className="weather-forecast">
      <h3>7-Day Forecast</h3>
      <div className="forecast-grid">
        {forecastDays.map((day, index) => (
          <div key={day.date} className="forecast-card">
            <div className="forecast-date">
              {index === 0 ? 'Today' : 
               index === 1 ? 'Tomorrow' :
               new Date(day.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
            </div>
            {day.weather_icons && day.weather_icons[0] && (
              <div className="forecast-icon">
                <img src={day.weather_icons[0]} alt={day.weather_descriptions?.[0] || 'Weather'} />
              </div>
            )}
            <div className="forecast-temps">
              <span className="forecast-high">{day.maxtemp}{getTemperatureUnit()}</span>
              <span className="forecast-low">{day.mintemp}{getTemperatureUnit()}</span>
            </div>
            <div className="forecast-description">
              {day.weather_descriptions?.[0] || 'N/A'}
            </div>
            <div className="forecast-details">
              <div className="forecast-detail-item">
                <span className="detail-label">Precip</span>
                <span className="detail-value">{day.precip || 0}mm</span>
              </div>
              <div className="forecast-detail-item">
                <span className="detail-label">Wind</span>
                <span className="detail-value">{day.wind_speed || 0} {getWindUnit()}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default WeatherForecast
