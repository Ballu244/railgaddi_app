import API from './api';

export const weatherApi = {
  /**
   * Get live weather by City name
   * @param {string} city - e.g. "Lucknow"
   */
  getWeatherByCity: (city) => API.get(`/weather?city=${encodeURIComponent(city)}`),

  /**
   * Get live weather by Coordinates
   * @param {number} lat
   * @param {number} lon
   */
  getWeatherByCoords: (lat, lon) => API.get(`/weather?lat=${lat}&lon=${lon}`),
};

export default weatherApi;
