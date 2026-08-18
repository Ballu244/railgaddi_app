import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Train, RefreshCw, MapPin, Clock, ArrowLeft, Star, Share2 } from 'lucide-react';
import TrainStatusCard from '../components/train/TrainStatusCard';
import TrainTimeline from '../components/train/TrainTimeline';
import LiveMap from '../components/map/LiveMap';
import WeatherCard from '../components/weather/WeatherCard';
import { CardSkeleton, TimelineSkeleton, MapSkeleton } from '../components/common/LoadingSkeleton';
import { trainApi, weatherApi, favoriteApi } from '../services/api';

export default function TrainDetailPage() {
  const { trainNumber } = useParams();
  const [liveData, setLiveData] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState(null);
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    fetchLiveData();
  }, [trainNumber]);

  const fetchLiveData = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await trainApi.getLiveStatus(trainNumber);
      if (res.success && res.data) {
        setLiveData(res.data);
        if (res.data.currentCoordinates) {
          fetchLocationWeather(res.data.currentCoordinates.lat, res.data.currentCoordinates.lng);
        }
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleManualRefresh = async () => {
    setRefreshing(true);
    try {
      const res = await trainApi.getLiveStatus(trainNumber);
      if (res.success && res.data) {
        setLiveData(res.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setRefreshing(false);
    }
  };

  const fetchLocationWeather = async (lat, lon) => {
    try {
      const res = await weatherApi.getWeather(lat, lon);
      if (res.success) {
        setWeather(res.data);
      }
    } catch (e) {
      console.error(e);
    }
  };

  const handleToggleFav = async () => {
    try {
      const res = await favoriteApi.toggleTrainFavorite(trainNumber);
      if (res.success) {
        setIsFavorite(res.data.isFavorite);
      }
    } catch (e) {}
  };

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <CardSkeleton />
        <MapSkeleton />
        <TimelineSkeleton />
      </div>
    );
  }

  if (error || !liveData) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center space-y-4">
        <div className="w-16 h-16 rounded-full bg-rose-500/10 text-rose-500 flex items-center justify-center mx-auto">
          <Train className="w-8 h-8" />
        </div>
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Train Not Found</h2>
        <p className="text-slate-500 text-sm">{error || `Unable to fetch status for train ${trainNumber}`}</p>
        <Link
          to="/search"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-railway-500 text-white font-semibold text-sm"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Search</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* Top Navigation Back Button */}
      <div className="flex items-center justify-between">
        <Link
          to="/search"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 dark:hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Search</span>
        </Link>

        <div className="flex items-center gap-2">
          <button
            onClick={handleToggleFav}
            className={`p-2.5 rounded-xl border flex items-center gap-2 text-xs font-semibold transition-colors ${
              isFavorite
                ? 'bg-amber-500/10 border-amber-500/40 text-amber-500'
                : 'bg-white dark:bg-[#0B1F33] border-slate-200 dark:border-slate-800 text-slate-400 hover:text-amber-500'
            }`}
          >
            <Star className={`w-4 h-4 ${isFavorite ? 'fill-amber-500' : ''}`} />
            <span className="hidden sm:inline">{isFavorite ? 'Saved Favorite' : 'Add Favorite'}</span>
          </button>
        </div>
      </div>

      {/* Prominent Live Status Header Card */}
      <TrainStatusCard
        liveData={liveData}
        onRefresh={handleManualRefresh}
        refreshing={refreshing}
      />

      {/* Main Grid: Live Map & Weather Left, Timeline Right */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left Column: Interactive Map & Live Weather */}
        <div className="lg:col-span-2 space-y-6">
          
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <MapPin className="w-5 h-5 text-amber-500" />
                <span>Live Interactive Map Tracking</span>
              </h3>
              <span className="text-xs font-semibold text-slate-500">
                Leaflet GPS Integration
              </span>
            </div>

            <LiveMap
              trainNumber={liveData.trainNumber}
              trainName={liveData.trainName}
              currentCoordinates={liveData.currentCoordinates}
              route={liveData.route}
              speedKm={liveData.speedKm}
              delayMinutes={liveData.delayMinutes}
              height="450px"
            />
          </div>

          {/* Live Weather Card */}
          {weather && <WeatherCard weather={weather} />}

        </div>

        {/* Right Column: Station Route Timeline */}
        <div className="space-y-4">
          <TrainTimeline route={liveData.route} />
        </div>

      </div>

    </div>
  );
}
