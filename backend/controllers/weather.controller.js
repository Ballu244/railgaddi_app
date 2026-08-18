import weatherService from '../services/weather.service.js';
import { sendSuccess, sendError } from '../utils/response.js';

export const getWeather = async (req, res, next) => {
  try {
    const city = req.query.city || req.query.q;
    const lat = req.query.lat !== undefined ? parseFloat(req.query.lat) : NaN;
    const lon = (req.query.lon || req.query.lng) !== undefined ? parseFloat(req.query.lon || req.query.lng) : NaN;

    if (city && city.trim()) {
      const weatherData = await weatherService.getWeatherByCity(city.trim());
      return sendSuccess(res, 'Live weather fetched successfully', weatherData);
    }

    if (!isNaN(lat) && !isNaN(lon)) {
      const weatherData = await weatherService.getWeatherByCoordinates(lat, lon);
      return sendSuccess(res, 'Live weather fetched successfully', weatherData);
    }

    return sendError(res, 'Please provide either a "city" name or "lat" and "lon" coordinates', 400);
  } catch (err) {
    if (err.message && err.message.includes('not found')) {
      return sendError(res, err.message, 404);
    }
    return sendError(res, err.message || 'Unable to retrieve weather data', 500);
  }
};
