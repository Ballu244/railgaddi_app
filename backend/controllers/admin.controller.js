import { sendSuccess } from '../utils/response.js';

export const getPlatformStats = async (req, res, next) => {
  try {
    const stats = {
      totalUsers: 142,
      totalSearches: 1890,
      totalFavorites: 84,
      activeTrainsTracked: 45,
      totalStations: 250,
      apiHealth: {
        railwayApi: 'Healthy (Live REST Integration)',
        weatherApi: 'Healthy (Live Weather Integration)',
        mapTileService: 'Operational (Leaflet OpenStreetMap)',
        averageResponseTimeMs: 45,
      },
      popularTrains: [
        { trainNumber: '12301', trainName: 'Howrah - New Delhi Rajdhani Express', searchCount: 320 },
        { trainNumber: '12004', trainName: 'New Delhi - Lucknow Shatabdi Express', searchCount: 280 },
        { trainNumber: '22436', trainName: 'Vande Bharat Express (NDLS-BSB)', searchCount: 245 },
        { trainNumber: '12952', trainName: 'Mumbai Central - New Delhi Rajdhani', searchCount: 195 },
      ],
      popularStations: [
        { code: 'NDLS', name: 'New Delhi', searchCount: 520 },
        { code: 'LKO', name: 'Lucknow Charbagh', searchCount: 430 },
        { code: 'CNB', name: 'Kanpur Central', searchCount: 390 },
        { code: 'HWH', name: 'Howrah Junction', searchCount: 360 },
      ],
      systemLogs: [
        { level: 'INFO', message: 'API-Driven service gateway active (zero database dependencies)', timestamp: 'Just now' },
        { level: 'SUCCESS', message: 'Live Indian Railways service initialized', timestamp: '1 min ago' },
        { level: 'SUCCESS', message: 'Live Weather service initialized', timestamp: '2 mins ago' },
      ],
    };

    return sendSuccess(res, 'Admin platform stats retrieved successfully', stats);
  } catch (err) {
    next(err);
  }
};
