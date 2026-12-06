import axios from 'axios';
import { useEffect, useState } from 'react';

const cities = [
  'Kathmandu',
  'London',
  'Tokyo',
  'New York',
  'Sydney',
  'Singapore',
  'Paris',
  'Dubai',
  'Toronto',
  'Bangkok'
];

function Home({ darkMode, toggleTheme }) {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState('Kathmandu');
  const [unit, setUnit] = useState(() => {
    return localStorage.getItem('unit') || 'metric';
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Synchronize selected temperature unit with Local Storage
  useEffect(() => {
    localStorage.setItem('unit', unit);
  }, [unit]);

  // Fetch live weather data on initial mount and whenever city or unit changes
  useEffect(() => {
    const controller = new AbortController();

    const fetchWeatherData = async () => {
      setLoading(true);
      setError('');

      try {
        const apiKey =
          import.meta.env.VITE_OPENWEATHER_API_KEY ||
          '9832848c59d50b8052e207422f9534c0';

        const response = await axios.get(
          'https://api.openweathermap.org/data/2.5/weather',
          {
            params: {
              q: city,
              appid: apiKey,
              units: unit
            },
            signal: controller.signal
          }
        );

        setWeatherData(response.data);
      } catch (err) {
        if (axios.isCancel(err)) {
          return;
        }

        setWeatherData(null);
        setError(
          err.response?.data?.message ||
            err.message ||
            'Unable to retrieve weather information.'
        );
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchWeatherData();

    return () => {
      controller.abort();
    };
  }, [city, unit]);

  const handleUnitChange = () => {
    setUnit((previousUnit) =>
      previousUnit === 'metric' ? 'imperial' : 'metric'
    );
  };

  const temperatureSymbol = unit === 'metric' ? '°C' : '°F';
  const windUnit = unit === 'metric' ? 'm/s' : 'mph';

  return (
    <section className="weather-page">
      <div className="weather-heading">
        <p className="eyebrow">YOUR WEATHER DASHBOARD</p>
        <h1>Weather Around the World</h1>
        <p className="page-intro">
          Check current weather conditions in cities around the world.
        </p>
      </div>

      <div className="weather-controls">
        <div className="form-group city-selector">
          <label htmlFor="city">Select a city</label>

          <select
            id="city"
            value={city}
            onChange={(event) => setCity(event.target.value)}
          >
            {cities.map((cityName) => (
              <option key={cityName} value={cityName}>
                {cityName}
              </option>
            ))}
          </select>
        </div>

        <div className="control-buttons">
          <button
            type="button"
            className="secondary-button"
            onClick={handleUnitChange}
          >
            Switch to {unit === 'metric' ? '°F' : '°C'}
          </button>

          <button
            type="button"
            className="secondary-button"
            onClick={toggleTheme}
          >
            {darkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
          </button>
        </div>
      </div>

      {loading && (
        <div className="status-message" role="status">
          <p>Loading weather data...</p>
        </div>
      )}

      {!loading && error && (
        <div className="error-message" role="alert">
          <h2>Unable to load weather</h2>
          <p>{error}</p>
          <p>Please check your API key or try selecting another city.</p>
        </div>
      )}

      {!loading && weatherData && (
        <div className="weather-card">
          <div className="weather-card-header">
            <div>
              <p className="eyebrow">CURRENT WEATHER</p>
              <h2>
                {weatherData.name}, {weatherData.sys?.country}
              </h2>
            </div>

            {weatherData.weather?.[0]?.icon && (
              <img
                src={`https://openweathermap.org/img/wn/${weatherData.weather[0].icon}@2x.png`}
                alt={weatherData.weather[0].description}
                className="weather-icon"
              />
            )}
          </div>

          <div className="main-temperature">
            {Math.round(weatherData.main.temp)}
            {temperatureSymbol}
          </div>

          <p className="weather-condition">
            {weatherData.weather?.[0]?.description}
          </p>

          <div className="weather-details">
            <div className="detail-box">
              <span>Feels Like</span>
              <strong>
                {Math.round(weatherData.main.feels_like)}
                {temperatureSymbol}
              </strong>
            </div>

            <div className="detail-box">
              <span>Humidity</span>
              <strong>{weatherData.main.humidity}%</strong>
            </div>

            <div className="detail-box">
              <span>Wind Speed</span>
              <strong>
                {weatherData.wind?.speed} {windUnit}
              </strong>
            </div>

            <div className="detail-box">
              <span>Conditions</span>
              <strong>{weatherData.weather?.[0]?.main}</strong>
            </div>
          </div>
        </div>
      )}

      <p className="data-source">
        Weather data provided by OpenWeatherMap.
      </p>
    </section>
  );
}

export default Home;