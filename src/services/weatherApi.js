const API_KEY = 'd380430336834cc1f219f3ade177550c'
const BASE_URL = 'https://api.weatherstack.com'

export const fetchCurrentWeather = async (query, units = 'm') => {
  try {
    const url = `${BASE_URL}/current?access_key=${API_KEY}&query=${encodeURIComponent(query)}&units=${units}`
    console.log('Fetching current weather:', url)
    
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    console.log('API Response:', data)
    
    // Check for API errors (Weatherstack returns error object on failure)
    if (data.error) {
      throw new Error(data.error.info || `API Error: ${data.error.type || 'Unknown error'}`)
    }
    
    // Check if we have the required data
    if (!data.current || !data.location) {
      throw new Error('Invalid response format from API')
    }
    
    return data
  } catch (error) {
    console.error('Error fetching current weather:', error)
    throw new Error(error.message || 'Failed to fetch current weather')
  }
}

export const fetchHistoricalWeather = async (query, date, units = 'm') => {
  try {
    const url = `${BASE_URL}/historical?access_key=${API_KEY}&query=${encodeURIComponent(query)}&historical_date=${date}&units=${units}`
    console.log('Fetching historical weather:', url)
    
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    console.log('Historical API Response:', data)
    
    // Check for API errors
    if (data.error) {
      throw new Error(data.error.info || `API Error: ${data.error.type || 'Unknown error'}`)
    }
    
    // Check if we have the required data
    if (!data.historical) {
      throw new Error('Invalid response format from API')
    }
    
    return data
  } catch (error) {
    console.error('Error fetching historical weather:', error)
    throw new Error(error.message || 'Failed to fetch historical weather')
  }
}

export const fetchMarineWeather = async (latitude, longitude, units = 'm') => {
  try {
    const url = `${BASE_URL}/marine?access_key=${API_KEY}&latitude=${latitude}&longitude=${longitude}&units=${units}`
    console.log('Fetching marine weather:', url)
    
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    console.log('Marine API Response:', data)
    
    // Check for API errors
    if (data.error) {
      throw new Error(data.error.info || `API Error: ${data.error.type || 'Unknown error'}`)
    }
    
    // Check if we have the required data
    if (!data.forecast || !Array.isArray(data.forecast)) {
      throw new Error('Invalid response format from API')
    }
    
    return data
  } catch (error) {
    console.error('Error fetching marine weather:', error)
    throw new Error(error.message || 'Failed to fetch marine weather')
  }
}

export const fetchLocationAutocomplete = async (query) => {
  try {
    const url = `${BASE_URL}/autocomplete?access_key=${API_KEY}&query=${encodeURIComponent(query)}`
    console.log('Fetching autocomplete:', url)
    
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    console.log('Autocomplete API Response:', data)
    
    // Check for API errors
    if (data.error) {
      throw new Error(data.error.info || `API Error: ${data.error.type || 'Unknown error'}`)
    }
    
    // Return results array or empty array
    return data.results || []
  } catch (error) {
    console.error('Error fetching autocomplete:', error)
    // Return empty array instead of throwing for autocomplete to allow typing
    return []
  }
}

export const fetchWeatherForecast = async (query, days = 7, units = 'm') => {
  try {
    const url = `${BASE_URL}/forecast?access_key=${API_KEY}&query=${encodeURIComponent(query)}&forecast_days=${days}&units=${units}`
    console.log('Fetching weather forecast:', url)
    
    const response = await fetch(url)
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    
    const data = await response.json()
    console.log('Forecast API Response:', data)
    
    // Check for API errors
    if (data.error) {
      throw new Error(data.error.info || `API Error: ${data.error.type || 'Unknown error'}`)
    }
    
    // Check if we have the required data
    if (!data.forecast) {
      throw new Error('Invalid response format from API')
    }
    
    return data
  } catch (error) {
    console.error('Error fetching weather forecast:', error)
    throw new Error(error.message || 'Failed to fetch weather forecast')
  }
}
