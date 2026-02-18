import { useState, useEffect, useRef } from 'react'
import { fetchLocationAutocomplete } from '../services/weatherApi'
import './LocationAutocomplete.css'

const LocationAutocomplete = ({ onLocationSelect, placeholder = 'Search location...' }) => {
  const [query, setQuery] = useState('')
  const [suggestions, setSuggestions] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const timeoutRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  useEffect(() => {
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    if (query.length < 2) {
      setSuggestions([])
      return
    }

    setIsLoading(true)
    timeoutRef.current = setTimeout(async () => {
      try {
        const results = await fetchLocationAutocomplete(query)
        setSuggestions(results)
        setShowSuggestions(true)
      } catch (error) {
        console.error('Error fetching locations:', error)
        setSuggestions([])
      } finally {
        setIsLoading(false)
      }
    }, 300)

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [query])

  const handleSelect = (location) => {
    const locationString = `${location.name}, ${location.country}`
    setQuery(locationString)
    setShowSuggestions(false)
    onLocationSelect(location)
  }

  return (
    <div className="autocomplete-container" ref={containerRef}>
      <div className="autocomplete-input-wrapper">
        <input
          type="text"
          className="autocomplete-input"
          placeholder={placeholder}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
        />
        {isLoading && <span className="loading-spinner">⏳</span>}
      </div>
      
      {showSuggestions && suggestions.length > 0 && (
        <ul className="autocomplete-suggestions">
          {suggestions.map((location, index) => (
            <li
              key={index}
              className="autocomplete-suggestion"
              onClick={() => handleSelect(location)}
            >
              <div className="suggestion-name">{location.name}</div>
              <div className="suggestion-details">
                {location.region && `${location.region}, `}
                {location.country}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default LocationAutocomplete
