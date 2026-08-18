import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Train,
  MapPin,
  Clock,
  Cloud,
  ArrowRight,
  Activity,
  Award,
  Navigation,
  Search,
  RefreshCw,
  AlertCircle,
  Loader2,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';
import { railwayApi } from '../services/railwayApi';
import TrainStatusCard from '../components/train/TrainStatusCard';
import TrainTimeline from '../components/train/TrainTimeline';
import LiveMap from '../components/map/LiveMap';
import WeatherSearchWidget from '../components/weather/WeatherSearchWidget';
import BetweenStationsCard from '../components/train/BetweenStationsCard';
import { CardSkeleton, MapSkeleton, TimelineSkeleton } from '../components/common/LoadingSkeleton';

export default function HomePage() {
  const [trainNumberInput, setTrainNumberInput] = useState('');
  const [liveData, setLiveData] = useState(null);
  const [loadingStatus, setLoadingStatus] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [statusError, setStatusError] = useState(null);

  const statusRef = useRef(null);
  const navigate = useNavigate();

  // Quick popular train presets
  const popularTrainsList = [
    { num: '12301', name: 'Howrah Rajdhani' },
    { num: '12004', name: 'Lucknow Shatabdi' },
    { num: '22436', name: 'Vande Bharat (NDLS-BSB)' },
    { num: '12952', name: 'Mumbai Rajdhani' },
  ];

  const handleTrackTrain = async (trainNum) => {
    const num = (trainNum || trainNumberInput).trim();
    if (!num) return;

    setLoadingStatus(true);
    setStatusError(null);

    try {
      const res = await railwayApi.getTrainStatus(num);
      if (res.success && res.data) {
        setLiveData(res.data);
        setTrainNumberInput(num);
        // Smooth scroll to status section
        setTimeout(() => {
          if (statusRef.current) {
            statusRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 100);
      } else {
        setStatusError(`Unable to fetch live status for train ${num}.`);
        setLiveData(null);
      }
    } catch (err) {
      setStatusError(err.message || `Train ${num} not found. Please verify the 5-digit train number.`);
      setLiveData(null);
    } finally {
      setLoadingStatus(false);
    }
  };

  const handleRefreshStatus = async () => {
    if (!liveData?.trainNumber) return;
    setRefreshing(true);
    try {
      const res = await railwayApi.getTrainStatus(liveData.trainNumber);
      if (res.success && res.data) {
        setLiveData(res.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setRefreshing(false);
    }
  };

  return (
    <div className="space-y-16 pb-20">
      
      {/* 1. HERO SECTION WITH DIRECT LIVE TRAIN TRACKER */}
      <section className="relative pt-10 pb-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-[#0B1F33] via-[#091A2B] to-[#071522] text-white overflow-hidden rounded-b-3xl shadow-2xl border-b border-slate-800">
        
        {/* Background Visual Patterns */}
        <div className="absolute inset-0 bg-[radial-gradient(#1769AA_1px,transparent_1px)] [background-size:24px_24px] opacity-15 pointer-events-none"></div>
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-railway-500/20 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-5 right-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-6">
          
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 text-amber-400 text-xs font-semibold tracking-wider uppercase shadow-lg">
            <Activity className="w-4 h-4 animate-pulse text-amber-400" />
            <span>Next-Gen Indian Railways Live Tracking & Intelligence</span>
          </div>

          <h1 className="text-4xl sm:text-6xl font-black tracking-tight text-white leading-tight">
            Track Any Train Live.<br />
            <span className="bg-gradient-to-r from-railway-400 via-amber-400 to-amber-500 bg-clip-text text-transparent">
              Exact Location & Status In Real-Time.
            </span>
          </h1>

          <p className="text-slate-300 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            Enter your 5-digit Indian Railways train number to instantly view live running status, delays, current station position, and route timeline.
          </p>

          {/* Primary Train Tracker Search Box */}
          <div className="pt-2 max-w-2xl mx-auto">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleTrackTrain(trainNumberInput);
              }}
              className="relative flex items-center"
            >
              <div className="absolute left-4 text-slate-400">
                {loadingStatus ? (
                  <Loader2 className="w-5 h-5 animate-spin text-railway-400" />
                ) : (
                  <Train className="w-5 h-5 text-amber-400" />
                )}
              </div>

              <input
                type="text"
                value={trainNumberInput}
                onChange={(e) => setTrainNumberInput(e.target.value)}
                placeholder="Enter 5-digit Train Number (e.g. 12301, 12004, 22436)..."
                maxLength={6}
                className="w-full pl-12 pr-36 py-4 rounded-2xl bg-white dark:bg-[#0B1F33] text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-700 focus:border-railway-400 shadow-2xl outline-none text-base sm:text-lg font-bold placeholder:font-normal placeholder:text-slate-400 transition-all"
              />

              <button
                type="submit"
                disabled={loadingStatus || !trainNumberInput.trim()}
                className="absolute right-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-railway-500 to-railway-600 hover:from-railway-600 hover:to-railway-700 text-white font-bold text-sm sm:text-base shadow-lg transition-all flex items-center gap-1.5 disabled:opacity-50"
              >
                {loadingStatus ? <Loader2 className="w-4 h-4 animate-spin" /> : <Navigation className="w-4 h-4" />}
                <span>Track Train</span>
              </button>
            </form>

            {/* Quick Popular Trains Chips */}
            <div className="mt-4 flex items-center justify-center gap-2 flex-wrap text-xs">
              <span className="text-slate-400 font-semibold">Try Popular:</span>
              {popularTrainsList.map((t) => (
                <button
                  key={t.num}
                  type="button"
                  onClick={() => {
                    setTrainNumberInput(t.num);
                    handleTrackTrain(t.num);
                  }}
                  className="px-3 py-1 rounded-full bg-slate-800/80 hover:bg-railway-500 text-slate-200 hover:text-white border border-slate-700 transition-colors font-medium"
                >
                  {t.num} - {t.name}
                </button>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* 2. INLINE LIVE TRAIN STATUS RESULT SECTION (Rendered directly when searched) */}
      <div ref={statusRef} className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
        
        {/* Error Alert */}
        {statusError && (
          <div className="p-4 sm:p-5 rounded-2xl bg-rose-500/10 border-2 border-rose-500/30 text-rose-400 text-sm font-semibold flex items-center gap-3 shadow-lg">
            <AlertCircle className="w-6 h-6 shrink-0 text-rose-500" />
            <span>{statusError}</span>
          </div>
        )}

        {/* Loading Skeletons */}
        {loadingStatus && (
          <div className="space-y-6">
            <CardSkeleton />
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <div className="lg:col-span-2">
                <MapSkeleton />
              </div>
              <div>
                <TimelineSkeleton />
              </div>
            </div>
          </div>
        )}

        {/* Live Train Result: Status Card + Map + Timeline */}
        {!loadingStatus && liveData && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex h-3 w-3 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                  Live Train Running Status
                </h2>
              </div>

              <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                Train #{liveData.trainNumber}
              </span>
            </div>

            {/* Prominent Train Status Card */}
            <TrainStatusCard
              liveData={liveData}
              onRefresh={handleRefreshStatus}
              refreshing={refreshing}
            />

            {/* Grid: Map on Left, Route Timeline on Right */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <MapPin className="w-5 h-5 text-amber-500" />
                    <span>Live Interactive Map Tracking</span>
                  </h3>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    Leaflet GPS / OSM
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

              {/* Station Route Timeline */}
              <div className="space-y-4">
                <TrainTimeline route={liveData.route} />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 3. INTERACTIVE FEATURE CARDS SECTION (Weather Check & Between Stations Finder) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
            <Sparkles className="w-7 h-7 text-amber-500" />
            <span>Interactive Travel Tools</span>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Check real-time weather conditions for any city or find all trains between two stations.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          
          {/* TOOL 1: REAL-TIME CITY WEATHER SEARCH CARD */}
          <div>
            <WeatherSearchWidget />
          </div>

          {/* TOOL 2: TRAINS BETWEEN STATIONS ROUTE FINDER CARD */}
          <div>
            <BetweenStationsCard onSelectTrain={(tNum) => handleTrackTrain(tNum)} />
          </div>

        </div>
      </section>

      {/* 4. PLATFORM PILLARS & QUICK NAVIGATION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-slate-900 via-[#0B1F33] to-[#071522] text-white rounded-3xl p-8 sm:p-12 border border-slate-800 shadow-2xl relative overflow-hidden">
          
          <div className="max-w-2xl space-y-3 mb-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-railway-500/20 text-railway-400 text-xs font-bold uppercase">
              <ShieldCheck className="w-4 h-4" />
              <span>Reliable Architecture</span>
            </div>
            <h2 className="text-3xl font-extrabold tracking-tight">
              API-First Railway Intelligence
            </h2>
            <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
              Zero database latency, real live railway API responses, OpenStreetMap spatial rendering, and accurate live atmospheric forecast data.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-railway-500/20 text-railway-400 flex items-center justify-center font-bold">
                <Clock className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Live Status & Delay Analysis</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Step-by-step station timeline tracking scheduled vs actual arrival, platform allocations, and cumulative delays.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
                <Navigation className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Interactive Leaflet Map</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Visualize exact train position, upcoming junctions, distance covered, and speed on high-resolution map tiles.
              </p>
            </div>

            <div className="p-6 rounded-2xl bg-slate-800/50 border border-slate-700/60 space-y-3">
              <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <Cloud className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white">Live Weather Intelligence</h3>
              <p className="text-slate-400 text-xs leading-relaxed">
                Live atmospheric updates including temperature, humidity, visibility, pressure, and sunrise/sunset for any city.
              </p>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
