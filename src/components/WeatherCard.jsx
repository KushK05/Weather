import './WeatherCard.css'

function WeatherCard({ data }) {
  const {
    name,
    main: { temp, feels_like, humidity, pressure },
    weather: [{ main: weatherMain, description, icon }],
    wind: { speed },
    sys: { country }
  } = data

  const iconUrl = `https://openweathermap.org/img/wn/${icon}@4x.png`

  return (
    <div className="weather-card">
      <div className="weather-header">
        <div className="location">
          <h2 className="city-name">{name}, {country}</h2>
          <p className="weather-description">{description}</p>
        </div>
        <div className="weather-icon">
          <img src={iconUrl} alt={weatherMain} />
        </div>
      </div>
      
      <div className="temperature-section">
        <div className="temperature">
          <span className="temp-value">{Math.round(temp)}</span>
          <span className="temp-unit">°C</span>
        </div>
        <p className="feels-like">Feels like {Math.round(feels_like)}°C</p>
      </div>
      
      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Pressure</span>
          <span className="detail-value">{pressure} hPa</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind Speed</span>
          <span className="detail-value">{speed} m/s</span>
        </div>
      </div>
    </div>
  )
}

export default WeatherCard
