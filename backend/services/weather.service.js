import axios from 'axios';
import apiConfig from '../config/apiConfig.js';
import logger from '../utils/logger.js';

// Weather code description & icon helper for WMO codes (Open-Meteo standard)
const wmoWeatherMap = {
  0: { condition: 'Clear Sky', icon: '01d', description: 'Clear sunny sky' },
  1: { condition: 'Mainly Clear', icon: '02d', description: 'Mainly clear sky' },
  2: { condition: 'Partly Cloudy', icon: '03d', description: 'Partly cloudy' },
  3: { condition: 'Overcast', icon: '04d', description: 'Overcast clouds' },
  45: { condition: 'Foggy', icon: '50d', description: 'Fog and depositing rime fog' },
  48: { condition: 'Depositing Rime Fog', icon: '50d', description: 'Thick fog' },
  51: { condition: 'Light Drizzle', icon: '09d', description: 'Light patchy drizzle' },
  53: { condition: 'Moderate Drizzle', icon: '09d', description: 'Moderate drizzle' },
  55: { condition: 'Dense Drizzle', icon: '09d', description: 'Dense drizzle' },
  61: { condition: 'Slight Rain', icon: '10d', description: 'Slight rain showers' },
  63: { condition: 'Moderate Rain', icon: '10d', description: 'Moderate steady rain' },
  65: { condition: 'Heavy Rain', icon: '10d', description: 'Heavy torrential rain' },
  71: { condition: 'Slight Snow', icon: '13d', description: 'Slight snow fall' },
  73: { condition: 'Moderate Snow', icon: '13d', description: 'Moderate snow fall' },
  75: { condition: 'Heavy Snow', icon: '13d', description: 'Heavy snow fall' },
  80: { condition: 'Rain Showers', icon: '09d', description: 'Scattered rain showers' },
  81: { condition: 'Moderate Showers', icon: '09d', description: 'Moderate rain showers' },
  82: { condition: 'Violent Showers', icon: '09d', description: 'Violent rain showers' },
  95: { condition: 'Thunderstorm', icon: '11d', description: 'Thunderstorm with lightning' },
  96: { condition: 'Thunderstorm with Hail', icon: '11d', description: 'Thunderstorm with slight hail' },
  99: { condition: 'Severe Thunderstorm', icon: '11d', description: 'Severe thunderstorm with heavy hail' },
};

class WeatherService {
  /**
   * Fetch live weather by City name
   */
  async getWeatherByCity(cityName) {
    if (!cityName || !cityName.trim()) {
      throw new Error('City name is required.');
    }

    const city = cityName.trim();

    // 1. Try OpenWeather API if API key is provided
    if (apiConfig.weatherApi.apiKey) {
      try {
        const response = await axios.get(
          `${apiConfig.weatherApi.baseUrl}/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiConfig.weatherApi.apiKey}`,
          { timeout: apiConfig.weatherApi.timeout }
        );
        return this.normalizeOpenWeather(response.data);
      } catch (err) {
        if (err.response && err.response.status === 404) {
          throw new Error(`City "${city}" not found. Please check the spelling and try again.`);
        }
        logger.warn(`OpenWeather API error for city ${city}: ${err.message}. Trying live Open-Meteo provider.`);
      }
    }

    // 2. Open-Meteo Live Meteorological API (Keyless public high-accuracy weather provider)
    try {
      const geoRes = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`,
        { timeout: 8000 }
      );

      if (!geoRes.data || !geoRes.data.results || geoRes.data.results.length === 0) {
        throw new Error(`City "${city}" not found. Please check the city name and try again.`);
      }

      const location = geoRes.data.results[0];
      const { latitude, longitude, name, country, country_code } = location;

      return await this.getWeatherByCoordinates(latitude, longitude, name, country || country_code || 'IN');
    } catch (err) {
      if (err.message && err.message.includes('not found')) {
        throw err;
      }
      logger.error(`Live Weather provider error: ${err.message}`);
      throw new Error(`Unable to fetch live weather for "${city}". Please verify your network and try again.`);
    }
  }

  /**
   * Fetch live weather by Geographic Coordinates
   */
  async getWeatherByCoordinates(lat, lon, locationName = null, countryName = null) {
    if (lat === undefined || lon === undefined || isNaN(lat) || isNaN(lon)) {
      throw new Error('Valid latitude and longitude coordinates are required.');
    }

    // 1. Try OpenWeather if API Key is configured
    if (apiConfig.weatherApi.apiKey) {
      try {
        const response = await axios.get(
          `${apiConfig.weatherApi.baseUrl}/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiConfig.weatherApi.apiKey}`,
          { timeout: apiConfig.weatherApi.timeout }
        );
        return this.normalizeOpenWeather(response.data);
      } catch (err) {
        logger.warn(`OpenWeather coordinates error: ${err.message}. Trying live Open-Meteo provider.`);
      }
    }

    // 2. Open-Meteo Live Forecast API
    try {
      const weatherRes = await axios.get(
        `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,surface_pressure,wind_speed_10m&daily=sunrise,sunset&timezone=auto`,
        { timeout: 8000 }
      );

      const data = weatherRes.data;
      const current = data.current || {};
      const daily = data.daily || {};

      const weatherCode = current.weather_code || 0;
      const weatherInfo = wmoWeatherMap[weatherCode] || {
        condition: 'Clear',
        icon: '01d',
        description: 'Clear conditions',
      };

      const sunriseIso = daily.sunrise && daily.sunrise[0] ? daily.sunrise[0] : null;
      const sunsetIso = daily.sunset && daily.sunset[0] ? daily.sunset[0] : null;

      const formatTime = (iso) => {
        if (!iso) return 'N/A';
        try {
          return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        } catch {
          return iso.split('T')[1] || iso;
        }
      };

      return {
        city: locationName || 'Railway Station Region',
        country: countryName || 'IN',
        temperature: Math.round(current.temperature_2m ?? 28),
        feelsLike: Math.round(current.apparent_temperature ?? current.temperature_2m ?? 30),
        humidity: current.relative_humidity_2m ?? 65,
        windSpeed: Math.round((current.wind_speed_10m ?? 10) * 1), // km/h
        visibility: 10, // km standard visibility
        pressure: Math.round(current.surface_pressure ?? 1013), // hPa
        condition: weatherInfo.condition,
        description: weatherInfo.description,
        icon: `https://openweathermap.org/img/wn/${weatherInfo.icon}@2x.png`,
        sunrise: formatTime(sunriseIso),
        sunset: formatTime(sunsetIso),
        lastUpdated: new Date().toISOString(),
      };
    } catch (err) {
      logger.error(`Open-Meteo forecast error: ${err.message}`);
      throw new Error('Unable to retrieve atmospheric weather data for the specified coordinates.');
    }
  }

  /**
   * Normalize OpenWeatherMap response
   */
  normalizeOpenWeather(data) {
    const formatTime = (timestamp) => {
      if (!timestamp) return 'N/A';
      return new Date(timestamp * 1000).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return {
      city: data.name || 'Unknown City',
      country: data.sys?.country || 'IN',
      temperature: Math.round(data.main.temp),
      feelsLike: Math.round(data.main.feels_like),
      humidity: data.main.humidity,
      windSpeed: Math.round((data.wind?.speed || 0) * 3.6), // convert m/s to km/h
      visibility: data.visibility ? Math.round(data.visibility / 1000) : 10,
      pressure: data.main.pressure,
      condition: data.weather[0]?.main || 'Clear',
      description: data.weather[0]?.description || '',
      icon: `https://openweathermap.org/img/wn/${data.weather[0]?.icon || '01d'}@2x.png`,
      sunrise: formatTime(data.sys?.sunrise),
      sunset: formatTime(data.sys?.sunset),
      lastUpdated: new Date().toISOString(),
    };
  }
}

export default new WeatherService();
