import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { MapPin, Train, Wifi, Coffee, Utensils, Shield, ArrowLeft, Clock } from 'lucide-react';
import WeatherCard from '../components/weather/WeatherCard';
import { CardSkeleton } from '../components/common/LoadingSkeleton';
import { stationApi } from '../services/api';

export default function StationDetailPage() {
  const { stationCode } = useParams();
  const [station, setStation] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchStationInfo();
  }, [stationCode]);

  const fetchStationInfo = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await stationApi.getDetails(stationCode);
      if (res.success && res.data) {
        setStation(res.data);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <CardSkeleton />
      </div>
    );
  }

  if (error || !station) {
    return (
      <div className="max-w-md mx-auto px-4 py-16 text-center space-y-4">
        <MapPin className="w-12 h-12 text-slate-400 mx-auto" />
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Station Not Found</h2>
        <p className="text-sm text-slate-500">{error || `Station ${stationCode} is not in database`}</p>
        <Link to="/search" className="inline-block px-4 py-2 bg-railway-500 text-white rounded-xl text-xs font-semibold">
          Back to Search
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Back button */}
      <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white">
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </Link>

      {/* Station Header */}
      <div className="bg-white dark:bg-[#0B1F33] rounded-card p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
            <MapPin className="w-8 h-8" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white">
                {station.name}
              </h1>
              <span className="px-3 py-1 rounded-lg text-sm font-mono font-bold bg-slate-100 dark:bg-slate-800 text-railway-500 border border-slate-200 dark:border-slate-700">
                {station.code}
              </span>
            </div>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
              {station.city}, {station.state} • {station.platforms || 10} Operating Platforms
            </p>
          </div>
        </div>
      </div>

      {/* Facilities & Weather Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Weather + Facilities */}
        <div className="lg:col-span-1 space-y-6">
          {station.weather && <WeatherCard weather={station.weather} />}

          {station.facilities && station.facilities.length > 0 && (
            <div className="bg-white dark:bg-[#0B1F33] rounded-card p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg space-y-4">
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                Station Facilities & Amenities
              </h3>
              <div className="flex flex-wrap gap-2">
                {station.facilities.map((fac, i) => (
                  <span key={i} className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold border border-slate-200/50 dark:border-slate-700/50">
                    ✓ {fac}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Column: Trains Schedule passing through Station */}
        <div className="lg:col-span-2 bg-white dark:bg-[#0B1F33] rounded-card p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Train className="w-5 h-5 text-railway-500" />
            <span>Trains Passing Through {station.name}</span>
          </h3>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {station.trains && station.trains.length > 0 ? (
              station.trains.map((train, idx) => (
                <div key={idx} className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-50 dark:hover:bg-slate-800/40 p-2 rounded-xl transition-colors">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">{train.trainNumber}</span>
                      <span className="text-slate-400">|</span>
                      <span className="font-semibold text-slate-700 dark:text-slate-200 text-sm">{train.trainName}</span>
                    </div>
                    <div className="text-xs text-slate-500 mt-1">
                      {train.source?.name} ➔ {train.destination?.name}
                    </div>
                  </div>

                  <div className="flex items-center gap-4 text-xs">
                    <div className="text-right">
                      <div className="text-slate-400">Arrival / Departure</div>
                      <div className="font-bold text-railway-500">{train.arrivalTime} / {train.departureTime}</div>
                    </div>
                    <Link
                      to={`/train/${train.trainNumber}`}
                      className="px-3 py-1.5 bg-railway-500 text-white rounded-lg text-xs font-semibold hover:bg-railway-600 transition-colors"
                    >
                      Live Status
                    </Link>
                  </div>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-slate-400 text-sm">
                No active trains scheduled at this station right now.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
