const apiConfig = {
  railwayApi: {
    baseUrl: process.env.RAILWAY_API_BASE_URL || 'https://api.railradar.in/v1',
    apiKey: process.env.RAILWAY_API_KEY || '',
    timeout: 10000,
  },
  weatherApi: {
    baseUrl: process.env.WEATHER_API_BASE_URL || 'https://api.openweathermap.org/data/2.5',
    apiKey: process.env.WEATHER_API_KEY || '',
    timeout: 8000,
  },
  cacheTTLs: {
    schedule: 86400, // 24 hrs
    liveStatus: 120, // 2 mins
    stationInfo: 86400, // 24 hrs
    weather: 1800, // 30 mins
  }
};

export default apiConfig;
