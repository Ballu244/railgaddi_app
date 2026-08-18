import API from './api';

export const railwayApi = {
  /**
   * Search trains by query (number, name, station)
   */
  searchTrains: (query) => API.get(`/trains/search?q=${encodeURIComponent(query || '')}`),

  /**
   * Get Live Running Status of a train by number
   */
  getTrainStatus: (trainNumber) => API.get(`/trains/${trainNumber}/status`),

  /**
   * Get Train Schedule & Details
   */
  getTrainDetails: (trainNumber) => API.get(`/trains/${trainNumber}`),

  /**
   * Get Train Route details
   */
  getTrainRoute: (trainNumber) => API.get(`/trains/${trainNumber}/route`),

  /**
   * Find Trains running between two stations
   */
  getTrainsBetween: (fromCode, toCode) =>
    API.get(`/trains/between?from=${encodeURIComponent(fromCode)}&to=${encodeURIComponent(toCode)}`),

  /**
   * Search Stations autocomplete
   */
  searchStations: (query) => API.get(`/stations/search?q=${encodeURIComponent(query || '')}`),

  /**
   * Get Station details by station code
   */
  getStationDetails: (stationCode) => API.get(`/stations/${stationCode}`),
};

export default railwayApi;
