import { useState, useEffect } from 'react'
import WeatherCard from './components/WeatherCard'
import SearchBar from './components/SearchBar'
import { getCurrentLocation, fetchWeatherByCoords } from './utils/location'
import { mockWeatherData, isValidApiKey } from './utils/mockData'
import './App.css'

function App() {
  const [weatherData, setWeatherData] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [city, setCity] = useState('')
  const [isDemoMode, setIsDemoMode] = useState(false)
  const [locationPrompt, setLocationPrompt] = useState(false)

  const API_KEY = '5f7ac9537b5a4ae376a2360a752b72f4' 

  const fetchWeatherData = async (cityName) => {
    setLoading(true)
    setError(null)
    
    // Check if we have a valid API key
    if (!isValidApiKey(API_KEY)) {
      setIsDemoMode(true)
      setWeatherData(mockWeatherData)
      setCity(mockWeatherData.name)
      setLoading(false)
      return
    }
    
    try {
      console.log(`Fetching weather for: ${cityName}`)
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${API_KEY}&units=metric`
      )
      
      console.log('API Response status:', response.status)
      
      if (!response.ok) {
        if (response.status === 404) {
          throw new Error('City not found. Please check the spelling and try again.')
        } else if (response.status === 401) {
          throw new Error('Invalid API key. Please check your OpenWeatherMap API key.')
        } else {
          throw new Error(`Weather service error (${response.status}). Please try again.`)
        }
      }
      
      const data = await response.json()
      console.log('Weather data received:', data)
      setWeatherData(data)
      setCity(cityName)
      setIsDemoMode(false)
    } catch (err) {
      console.error('Error fetching weather:', err)
      setError(err.message)
      setWeatherData(null)
    } finally {
      setLoading(false)
    }
  }

  const fetchWeatherByLocation = async () => {
    setLoading(true)
    setError(null)
    setLocationPrompt(true)
    
    // Check if we have a valid API key
    if (!isValidApiKey(API_KEY)) {
      setIsDemoMode(true)
      setWeatherData(mockWeatherData)
      setCity(mockWeatherData.name)
      setLoading(false)
      setLocationPrompt(false)
      return
    }
    
    try {
      console.log('Requesting user location...')
      const location = await getCurrentLocation()
      console.log('Location received:', location)
      setLocationPrompt(false)
      
      const data = await fetchWeatherByCoords(location.latitude, location.longitude, API_KEY)
      console.log('Weather data for current location:', data)
      setWeatherData(data)
      setCity(data.name)
      setIsDemoMode(false)
    } catch (err) {
      // If geolocation fails, fallback to Mumbai
      console.log('Geolocation failed, using default city:', err.message)
      setLocationPrompt(false)
      try {
        await fetchWeatherData('Mumbai')
      } catch (fallbackErr) {
        console.log('Fallback city also failed:', fallbackErr.message)
        setError('Unable to get weather data. Please try searching for a city.')
        setLoading(false)
      }
    }
  }

  useEffect(() => {
    // Try to get user's current location first
    console.log('App starting, requesting location permission...')
    fetchWeatherByLocation()
  }, [])

  const handleSearch = (searchCity) => {
    fetchWeatherData(searchCity)
  }

  const handleUseLocation = () => {
    fetchWeatherByLocation()
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1 className="title">Weather App</h1>
          <p className="subtitle">Get real-time weather information</p>
          {isDemoMode && (
            <div className="demo-notice">
              <p>🚀 Demo Mode: Add your OpenWeatherMap API key to get real-time data</p>
            </div>
          )}
        </header>
        
        <SearchBar onSearch={handleSearch} />
        
        {weatherData && !isDemoMode && (
          <div className="location-button-container">
            <button onClick={handleUseLocation} className="location-button">
              📍 Use Current Location
            </button>
          </div>
        )}
        
        <main className="main">
          {locationPrompt && (
            <div className="location-prompt">
              <p>📍 Please allow location access to get weather for your current location</p>
            </div>
          )}
          {loading && <div className="loading">Loading...</div>}
          {error && <div className="error">Error: {error}</div>}
          {weatherData && !loading && !error && (
            <WeatherCard data={weatherData} />
          )}
        </main>
      </div>
    </div>
  )
}

export default App
