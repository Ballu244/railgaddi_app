import React, { useState } from 'react';
import { Search, CloudSun, Loader2, AlertCircle, Sparkles, MapPin } from 'lucide-react';
import { weatherApi } from '../../services/weatherApi';
import WeatherCard from './WeatherCard';

export default function WeatherSearchWidget() {
  const [city, setCity] = useState('');
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [isOpen, setIsOpen] = useState(false);

  const handleSearch = async (e) => {
    if (e) e.preventDefault();
    if (!city.trim()) return;

    setLoading(true);
    setError(null);
    try {
      const res = await weatherApi.getWeatherByCity(city.trim());
      if (res.success && res.data) {
        setWeather(res.data);
      } else {
        setError('Unable to fetch weather data. Please check the city name.');
      }
    } catch (err) {
      setError(err.message || 'City not found. Please check the city name and try again.');
      setWeather(null);
    } finally {
      setLoading(false);
    }
  };

  const quickCities = ['Lucknow', 'New Delhi', 'Mumbai', 'Varanasi', 'Kolkata', 'Bengaluru'];

  return (
    <div className="bg-white dark:bg-[#0B1F33] rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-xl transition-all">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-100 dark:border-slate-800/80">
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-sky-500 to-indigo-600 text-white flex items-center justify-center shadow-lg shadow-sky-500/20 shrink-0">
            <CloudSun className="w-6 h-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-500 uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              <span>Real-Time Atmosphere</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
              Live Weather Intelligence
            </h3>
          </div>
        </div>

        {/* Quick city pill triggers */}
        <div className="flex items-center gap-1.5 flex-wrap">
          <span className="text-xs font-semibold text-slate-400 mr-1 hidden md:inline">Popular:</span>
          {quickCities.map((c) => (
            <button
              key={c}
              onClick={() => {
                setCity(c);
                setIsOpen(true);
                // Trigger fetch immediately
                setLoading(true);
                setError(null);
                weatherApi
                  .getWeatherByCity(c)
                  .then((res) => {
                    if (res.success && res.data) setWeather(res.data);
                  })
                  .catch((err) => setError(err.message))
                  .finally(() => setLoading(false));
              }}
              className="px-2.5 py-1 rounded-xl text-xs font-medium bg-slate-100 dark:bg-slate-800/80 text-slate-600 dark:text-slate-300 hover:bg-sky-500 hover:text-white dark:hover:bg-sky-500 transition-colors"
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      {/* Search Input Bar */}
      <form onSubmit={handleSearch} className="pt-6">
        <div className="relative flex items-center">
          <div className="absolute left-4 text-slate-400">
            {loading ? <Loader2 className="w-5 h-5 animate-spin text-sky-500" /> : <MapPin className="w-5 h-5" />}
          </div>

          <input
            type="text"
            value={city}
            onChange={(e) => {
              setCity(e.target.value);
              setIsOpen(true);
            }}
            placeholder="Search weather by city (e.g. Lucknow, Kanpur, Mumbai, Delhi)..."
            className="w-full pl-12 pr-32 py-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/90 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-800 focus:border-sky-500 dark:focus:border-sky-500 outline-none text-sm sm:text-base font-medium transition-all placeholder:text-slate-400 shadow-inner"
          />

          <button
            type="submit"
            disabled={loading || !city.trim()}
            className="absolute right-2 px-5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-indigo-600 hover:from-sky-600 hover:to-indigo-700 text-white font-bold text-xs sm:text-sm shadow-md transition-all flex items-center gap-1.5 disabled:opacity-50"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
            <span>Search</span>
          </button>
        </div>
      </form>

      {/* Error state */}
      {error && (
        <div className="mt-5 p-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs sm:text-sm font-medium flex items-center gap-2.5">
          <AlertCircle className="w-5 h-5 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {/* Loading Skeleton */}
      {loading && (
        <div className="mt-6 p-6 rounded-3xl bg-slate-900/40 border border-slate-800 animate-pulse space-y-4">
          <div className="h-6 bg-slate-700/50 rounded w-1/3"></div>
          <div className="h-12 bg-slate-700/50 rounded w-1/4"></div>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div className="h-16 bg-slate-700/40 rounded-2xl"></div>
            <div className="h-16 bg-slate-700/40 rounded-2xl"></div>
            <div className="h-16 bg-slate-700/40 rounded-2xl"></div>
          </div>
        </div>
      )}

      {/* Weather Result Card */}
      {!loading && weather && (
        <div className="mt-6">
          <WeatherCard weather={weather} />
        </div>
      )}

      {/* Initial Empty state hint if not searched yet */}
      {!loading && !weather && !error && (
        <div className="mt-5 text-center py-4 text-xs text-slate-400">
          Enter any Indian or international city to get real-time temperature, humidity, wind, and forecast conditions.
        </div>
      )}
    </div>
  );
}
