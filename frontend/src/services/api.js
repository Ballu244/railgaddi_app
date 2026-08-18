import axios from 'axios';
import { railwayApi } from './railwayApi';
import { weatherApi } from './weatherApi';

const API_URL =
  import.meta.env.VITE_API_BASE_URL ||
  (typeof window !== 'undefined' && window.location.protocol === 'http:' && window.location.port === '5173'
    ? '/api'
    : 'http://10.133.222.238:5000/api');

const API = axios.create({
  baseURL: API_URL,
  timeout: 15000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Response interceptor to handle errors gracefully
API.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.response?.data?.error ||
      error.message ||
      'An unexpected network error occurred';
    return Promise.reject(new Error(message));
  }
);

export const trainApi = {
  search: (query) => API.get(`/trains/search?q=${encodeURIComponent(query || '')}`),
  getDetails: (trainNumber) => API.get(`/trains/${trainNumber}`),
  getLiveStatus: (trainNumber) => API.get(`/trains/${trainNumber}/status`),
  getRoute: (trainNumber) => API.get(`/trains/${trainNumber}/route`),
  getBetween: (from, to) => API.get(`/trains/between?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}`),
};

export const stationApi = {
  search: (query) => API.get(`/stations/search?q=${encodeURIComponent(query || '')}`),
  getDetails: (stationCode) => API.get(`/stations/${stationCode}`),
};

export const favoriteApi = {
  getFavorites: () => API.get('/favorites'),
  toggleTrainFavorite: (trainNumber) => API.post(`/favorites/train/${trainNumber}`),
  toggleStationFavorite: (stationCode) => API.post(`/favorites/station/${stationCode}`),
};

export const historyApi = {
  getHistory: () => API.get('/search-history'),
  clearHistory: () => API.delete('/search-history'),
};

export const authApi = {
  login: (credentials) => API.post('/auth/login', credentials),
  register: (userData) => API.post('/auth/register', userData),
  logout: () => API.post('/auth/logout'),
  getMe: () => API.get('/auth/me'),
  forgotPassword: (email) => API.post('/auth/forgot-password', { email }),
};

export const adminApi = {
  getStats: () => API.get('/admin/stats'),
};

export { railwayApi, weatherApi };
export default API;
