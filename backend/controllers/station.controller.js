import railwayService from '../services/railway.service.js';
import weatherService from '../services/weather.service.js';
import { sendSuccess, sendError } from '../utils/response.js';

export const searchStations = async (req, res, next) => {
  try {
    const query = req.query.q || req.query.query || '';
    const stations = await railwayService.searchStations(query);
    return sendSuccess(res, `Found ${stations.length} stations`, stations);
  } catch (err) {
    next(err);
  }
};

export const getStationByCode = async (req, res, next) => {
  try {
    const { stationCode } = req.params;
    const station = await railwayService.getStationByCode(stationCode);

    if (!station) {
      return sendError(res, `Station code ${stationCode} not found`, 404);
    }

    let weather = null;
    if (station.location) {
      try {
        weather = await weatherService.getWeatherByCoordinates(station.location.lat, station.location.lng, station.name);
      } catch (e) {
        weather = null;
      }
    }

    return sendSuccess(res, 'Station information retrieved', {
      ...station,
      weather,
    });
  } catch (err) {
    next(err);
  }
};
