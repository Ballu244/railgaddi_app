import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  ArrowRightLeft,
  MapPin,
  Train,
  Clock,
  Search,
  ArrowRight,
  Loader2,
  Calendar,
  Sparkles,
  Navigation,
} from 'lucide-react';
import { railwayApi } from '../../services/railwayApi';

export default function BetweenStationsCard({ onSelectTrain }) {
  const [fromQuery, setFromQuery] = useState('NDLS');
  const [fromStation, setFromStation] = useState({ code: 'NDLS', name: 'New Delhi Railway Station' });
  const [toQuery, setToQuery] = useState('LKO');
  const [toStation, setToStation] = useState({ code: 'LKO', name: 'Lucknow Charbagh' });

  const [fromSuggestions, setFromSuggestions] = useState([]);
  const [toSuggestions, setToSuggestions] = useState([]);
  const [isFromOpen, setIsFromOpen] = useState(false);
  const [isToOpen, setIsToOpen] = useState(false);

  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState(null);

  const navigate = useNavigate();
  const fromRef = useRef(null);
  const toRef = useRef(null);

  // Debounced search for From Station suggestions
  useEffect(() => {
    const handler = setTimeout(async () => {
      if (fromQuery.trim().length >= 2 && isFromOpen) {
        try {
          const res = await railwayApi.searchStations(fromQuery.trim());
          if (res.success && res.data) {
            setFromSuggestions(res.data);
          }
        } catch (e) {
          setFromSuggestions([]);
        }
      }
    }, 250);
    return () => clearTimeout(handler);
  }, [fromQuery, isFromOpen]);

  // Debounced search for To Station suggestions
  useEffect(() => {
    const handler = setTimeout(async () => {
      if (toQuery.trim().length >= 2 && isToOpen) {
        try {
          const res = await railwayApi.searchStations(toQuery.trim());
          if (res.success && res.data) {
            setToSuggestions(res.data);
          }
        } catch (e) {
          setToSuggestions([]);
        }
      }
    }, 250);
    return () => clearTimeout(handler);
  }, [toQuery, isToOpen]);

  // Click outside to close dropdowns
  useEffect(() => {
    function handleClickOutside(e) {
      if (fromRef.current && !fromRef.current.contains(e.target)) {
        setIsFromOpen(false);
      }
      if (toRef.current && !toRef.current.contains(e.target)) {
        setIsToOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSwap = () => {
    const tempQ = fromQuery;
    const tempSt = fromStation;
    setFromQuery(toQuery);
    setFromStation(toStation);
    setToQuery(tempQ);
    setToStation(tempSt);
  };

  const handleSearchTrains = async (e) => {
    if (e) e.preventDefault();
    const fromCode = fromStation?.code || fromQuery.trim();
    const toCode = toStation?.code || toQuery.trim();

    if (!fromCode || !toCode) return;

    setLoading(true);
    setError(null);
    setSearched(true);

    try {
      const res = await railwayApi.getTrainsBetween(fromCode, toCode);
      if (res.success && res.data) {
        setTrains(res.data);
      } else {
        setTrains([]);
      }
    } catch (err) {
      setError(err.message || 'Unable to find trains between selected stations.');
      setTrains([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white dark:bg-[#0B1F33] rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-xl transition-all">
      {/* Header Banner */}
      <div className="flex items-center gap-3.5 pb-6 border-b border-slate-100 dark:border-slate-800/80">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-rose-600 text-white flex items-center justify-center shadow-lg shadow-amber-500/20 shrink-0">
          <Train className="w-6 h-6" />
        </div>
        <div>
          <div className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-500 uppercase tracking-wider">
            <Sparkles className="w-3 h-3" />
            <span>Route & Schedule Finder</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white">
            Trains Between Stations
          </h3>
        </div>
      </div>

      {/* From / To Inputs Form */}
      <form onSubmit={handleSearchTrains} className="pt-6 space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-11 gap-3 items-center">
          
          {/* Source Station Input */}
          <div ref={fromRef} className="relative md:col-span-5">
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
              From Station (Origin)
            </label>
            <div className="relative flex items-center">
              <MapPin className="w-4 h-4 text-railway-500 absolute left-3.5" />
              <input
                type="text"
                value={fromQuery}
                onFocus={() => setIsFromOpen(true)}
                onChange={(e) => {
                  setFromQuery(e.target.value);
                  setIsFromOpen(true);
                }}
                placeholder="Type station name or code (e.g. NDLS, New Delhi)"
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-800 focus:border-railway-500 text-sm font-semibold outline-none transition-all"
              />
            </div>

            {/* From Suggestions Dropdown */}
            {isFromOpen && fromSuggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-white dark:bg-[#091A2B] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 max-h-56 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                {fromSuggestions.map((st) => (
                  <div
                    key={st.code}
                    onClick={() => {
                      setFromStation(st);
                      setFromQuery(`${st.name} (${st.code})`);
                      setIsFromOpen(false);
                    }}
                    className="p-3 hover:bg-slate-100 dark:hover:bg-slate-800/80 cursor-pointer flex items-center justify-between text-xs transition-colors"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{st.name}</div>
                      <div className="text-slate-400">{st.city}, {st.state}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded font-mono font-bold bg-slate-100 dark:bg-slate-800 text-railway-500">
                      {st.code}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Swap Button */}
          <div className="flex justify-center md:col-span-1 pt-4 md:pt-0">
            <button
              type="button"
              onClick={handleSwap}
              className="p-2.5 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-amber-500 hover:text-white transition-all shadow-sm"
              title="Swap Origin and Destination"
            >
              <ArrowRightLeft className="w-4 h-4" />
            </button>
          </div>

          {/* Destination Station Input */}
          <div ref={toRef} className="relative md:col-span-5">
            <label className="block text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider mb-1">
              To Station (Destination)
            </label>
            <div className="relative flex items-center">
              <MapPin className="w-4 h-4 text-amber-500 absolute left-3.5" />
              <input
                type="text"
                value={toQuery}
                onFocus={() => setIsToOpen(true)}
                onChange={(e) => {
                  setToQuery(e.target.value);
                  setIsToOpen(true);
                }}
                placeholder="Type station name or code (e.g. LKO, Lucknow)"
                className="w-full pl-10 pr-4 py-3 rounded-2xl bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-800 focus:border-amber-500 text-sm font-semibold outline-none transition-all"
              />
            </div>

            {/* To Suggestions Dropdown */}
            {isToOpen && toSuggestions.length > 0 && (
              <div className="absolute left-0 right-0 top-full mt-1.5 bg-white dark:bg-[#091A2B] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl z-50 max-h-56 overflow-y-auto divide-y divide-slate-100 dark:divide-slate-800">
                {toSuggestions.map((st) => (
                  <div
                    key={st.code}
                    onClick={() => {
                      setToStation(st);
                      setToQuery(`${st.name} (${st.code})`);
                      setIsToOpen(false);
                    }}
                    className="p-3 hover:bg-slate-100 dark:hover:bg-slate-800/80 cursor-pointer flex items-center justify-between text-xs transition-colors"
                  >
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white">{st.name}</div>
                      <div className="text-slate-400">{st.city}, {st.state}</div>
                    </div>
                    <span className="px-2 py-0.5 rounded font-mono font-bold bg-slate-100 dark:bg-slate-800 text-amber-500">
                      {st.code}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Find Trains Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-railway-500 to-railway-600 hover:from-amber-600 hover:to-railway-700 text-white font-bold text-sm sm:text-base shadow-lg shadow-railway-500/20 transition-all flex items-center justify-center gap-2"
        >
          {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Search className="w-5 h-5" />}
          <span>Find Available Trains</span>
        </button>
      </form>

      {/* Train Results List */}
      {searched && (
        <div className="mt-8 space-y-4">
          <div className="flex items-center justify-between text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
            <span>Trains Available ({trains.length})</span>
            <span>Live Status & Route</span>
          </div>

          {trains.length === 0 && !loading && (
            <div className="p-6 rounded-2xl bg-slate-50 dark:bg-slate-900/60 text-center text-xs text-slate-400">
              No direct trains found between the selected stations. Try searching for major junctions.
            </div>
          )}

          <div className="space-y-3">
            {trains.map((t) => (
              <div
                key={t.trainNumber}
                className="p-4 sm:p-5 rounded-2xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 hover:border-railway-500/50 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 group"
              >
                {/* Train Info */}
                <div className="space-y-1">
                  <div className="flex items-center gap-2.5">
                    <span className="font-mono font-black text-base text-railway-600 dark:text-railway-400">
                      {t.trainNumber}
                    </span>
                    <span className="font-extrabold text-slate-900 dark:text-white text-base">
                      {t.trainName}
                    </span>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 border border-amber-500/20 text-amber-500">
                      {t.type || 'Express'}
                    </span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
                    <span className="flex items-center gap-1 font-semibold text-slate-700 dark:text-slate-300">
                      <Clock className="w-3.5 h-3.5 text-railway-500" />
                      {t.departureTime || '06:00'} ➔ {t.arrivalTime || '14:30'} ({t.duration || '8h 30m'})
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      {t.runsOn ? (Array.isArray(t.runsOn) ? t.runsOn.join(', ') : t.runsOn) : 'Daily'}
                    </span>
                  </div>
                </div>

                {/* Track Status Action */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (onSelectTrain) {
                        onSelectTrain(t.trainNumber);
                      } else {
                        navigate(`/train/${t.trainNumber}`);
                      }
                    }}
                    className="px-4 py-2.5 rounded-xl bg-railway-500 hover:bg-railway-600 text-white font-bold text-xs shadow-md transition-all flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <Navigation className="w-3.5 h-3.5" />
                    <span>Track Live Status</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
