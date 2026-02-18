import { useState } from 'react'
import './GeolocationButton.css'

const GeolocationButton = ({ onLocationFound }) => {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  const getCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser')
      return
    }

    setLoading(true)
    setError(null)

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const { latitude, longitude } = position.coords
          // Use coordinates to get location name via reverse geocoding
          // For now, we'll pass coordinates directly
          const location = {
            name: `${latitude.toFixed(2)}, ${longitude.toFixed(2)}`,
            country: 'Current Location',
            lat: latitude.toString(),
            lon: longitude.toString(),
          }
          onLocationFound(location)
        } catch (err) {
          setError('Failed to get location name')
        } finally {
          setLoading(false)
        }
      },
      (err) => {
        setError('Unable to retrieve your location. Please check your browser permissions.')
        setLoading(false)
      }
    )
  }

  return (
    <div className="geolocation-container">
      <button
        className="geolocation-button"
        onClick={getCurrentLocation}
        disabled={loading}
      >
        {loading ? '📍 Locating...' : '📍 Use My Location'}
      </button>
      {error && (
        <div className="geolocation-error">
          <small>{error}</small>
        </div>
      )}
    </div>
  )
}

export default GeolocationButton
