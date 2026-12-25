import React, { useState } from 'react';
import './index.css';

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY;

const WeatherApp = () => {
  const [city, setCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [error, setError] = useState('');

  const fetchWeatherData = async () => {
    if (!API_KEY) {
      setError('Missing API key. Set VITE_OPENWEATHER_API_KEY in .env and restart the dev server.');
      return;
    }

    setError('');

    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
      );
      const data = await response.json();

      if (!response.ok) {
        setWeatherData(null);
        setError(data.message || 'Could not fetch the weather for that city.');
        return;
      }

      setWeatherData(data);
    } catch (err) {
      console.error('Error fetching weather data:', err);
      setError('Network error. Check your connection and try again.');
    }
  };

  const handleKeyDown = (event) => {
    if (event.key === 'Enter') {
      fetchWeatherData();
    }
  };

  return (
    <div className="weather-app">
      <h1>Weather App</h1>
      <input
        type="text"
        placeholder="Enter city name"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={fetchWeatherData}>Get Weather</button>

      {error && <p className="weather-error">{error}</p>}

      {weatherData && (
        <div className="weather-info">
          <h2>{weatherData.name}</h2>
          <p>{weatherData.weather[0].description}</p>
          <p>Temperature: {weatherData.main.temp}°C</p>
        </div>
      )}
    </div>
  );
};

export default WeatherApp;
