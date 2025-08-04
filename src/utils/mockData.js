// Mock weather data for demo purposes
export const mockWeatherData = {
  name: 'San Francisco',
  sys: { country: 'US' },
  main: {
    temp: 22,
    feels_like: 24,
    humidity: 65,
    pressure: 1013
  },
  weather: [{
    main: 'Clear',
    description: 'clear sky',
    icon: '01d'
  }],
  wind: {
    speed: 3.5
  }
}

export const isValidApiKey = (apiKey) => {
  return apiKey && apiKey !== 'your_api_key_here' && apiKey.length > 10
}
