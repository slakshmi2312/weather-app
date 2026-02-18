import { useState } from 'react'
import { fetchMarineWeather } from '../services/weatherApi'
import { useApp } from '../contexts/AppContext'
import UnitToggle from './UnitToggle'
import './MarineWeather.css'

const MarineWeather = () => {
  const { units } = useApp()
  const [weather, setWeather] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [latitude, setLatitude] = useState('')
  const [longitude, setLongitude] = useState('')

  const handleFetchMarine = async () => {
    const lat = parseFloat(latitude)
    const lon = parseFloat(longitude)

    if (isNaN(lat) || isNaN(lon)) {
      setError('Please enter valid latitude and longitude values')
      return
    }

    if (lat < -90 || lat > 90) {
      setError('Latitude must be between -90 and 90')
      return
    }

    if (lon < -180 || lon > 180) {
      setError('Longitude must be between -180 and 180')
      return
    }

    setError(null)
    setLoading(true)

    try {
      const data = await fetchMarineWeather(lat, lon, units)
      setWeather(data)
    } catch (err) {
      setError(err.message)
      setWeather(null)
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

  return (
    <div className="marine-weather">
      <h2>Marine Weather</h2>
      <p className="section-description">
        Enter coordinates to get marine weather data including wave heights, swell information, and tide data.
      </p>

      <UnitToggle />

      <div className="coordinates-input">
        <div className="input-group">
          <label htmlFor="latitude">Latitude</label>
          <input
            type="number"
            id="latitude"
            value={latitude}
            onChange={(e) => setLatitude(e.target.value)}
            placeholder="e.g., 45.00"
            step="any"
            min="-90"
            max="90"
          />
        </div>

        <div className="input-group">
          <label htmlFor="longitude">Longitude</label>
          <input
            type="number"
            id="longitude"
            value={longitude}
            onChange={(e) => setLongitude(e.target.value)}
            placeholder="e.g., -2.00"
            step="any"
            min="-180"
            max="180"
          />
        </div>

        <button
          onClick={handleFetchMarine}
          disabled={!latitude || !longitude || loading}
          className="fetch-button"
        >
          Get Marine Weather
        </button>
      </div>

      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Loading marine weather data...</p>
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

      {weather && weather.forecast && weather.forecast.length > 0 && (
        <div className="marine-results">
          {weather.forecast.map((day, index) => (
            <div key={index} className="marine-card">
              <div className="marine-header">
                <h3>{new Date(day.date).toLocaleDateString('en-US', {
                  weekday: 'long',
                  year: 'numeric',
                  month: 'long',
                  day: 'numeric'
                })}</h3>
              </div>

              <div className="marine-main">
                <div className="temp-range">
                  <div className="temp-item">
                    <span className="temp-label">Min Temp</span>
                    <span className="temp-value">{day.mintemp}{getTemperatureUnit()}</span>
                  </div>
                  <div className="temp-item">
                    <span className="temp-label">Max Temp</span>
                    <span className="temp-value">{day.maxtemp}{getTemperatureUnit()}</span>
                  </div>
                  <div className="temp-item">
                    <span className="temp-label">Avg Temp</span>
                    <span className="temp-value">{day.avgtemp}{getTemperatureUnit()}</span>
                  </div>
                </div>
              </div>

              {day.tides && day.tides.length > 0 && (
                <div className="tides-section">
                  <h4>Tides</h4>
                  <div className="tides-list">
                    {day.tides.map((tide, tideIndex) => (
                      <div key={tideIndex} className="tide-item">
                        <span className="tide-type">{tide.tide_type}</span>
                        <span className="tide-time">{tide.tideTime}</span>
                        <span className="tide-height">{tide.tideHeight_mt}m</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {day.hourly && day.hourly.length > 0 && (
                <div className="hourly-section">
                  <h4>Hourly Marine Data</h4>
                  <div className="hourly-grid">
                    {day.hourly.slice(0, 8).map((hour, hourIndex) => (
                      <div key={hourIndex} className="hourly-item">
                        <div className="hour-time">
                          {String(Math.floor(hour.time / 100)).padStart(2, '0')}:00
                        </div>
                        <div className="hour-details">
                          <div className="hour-detail">
                            <span className="hour-label">Temp</span>
                            <span className="hour-value">{hour.temperature}{getTemperatureUnit()}</span>
                          </div>
                          {hour.sig_height_m && (
                            <div className="hour-detail">
                              <span className="hour-label">Wave Height</span>
                              <span className="hour-value">{hour.sig_height_m}m</span>
                            </div>
                          )}
                          {hour.swell_height && (
                            <div className="hour-detail">
                              <span className="hour-label">Swell</span>
                              <span className="hour-value">{hour.swell_height}m</span>
                            </div>
                          )}
                          {hour.water_temp && (
                            <div className="hour-detail">
                              <span className="hour-label">Water Temp</span>
                              <span className="hour-value">{hour.water_temp}{getTemperatureUnit()}</span>
                            </div>
                          )}
                          <div className="hour-detail">
                            <span className="hour-label">Wind</span>
                            <span className="hour-value">
                              {hour.wind_speed} {getWindUnit()} {hour.wind_dir}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default MarineWeather
