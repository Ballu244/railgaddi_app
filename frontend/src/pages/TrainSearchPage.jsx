import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, Train, Filter, AlertCircle } from 'lucide-react';
import SearchBar from '../components/train/SearchBar';
import TrainCard from '../components/train/TrainCard';
import { CardSkeleton } from '../components/common/LoadingSkeleton';
import { trainApi } from '../services/api';

export default function TrainSearchPage() {
  const [searchParams] = useSearchParams();
  const queryParam = searchParams.get('q') || '12302';
  const [trains, setTrains] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchSearchResults(queryParam);
  }, [queryParam]);

  const fetchSearchResults = async (query) => {
    setLoading(true);
    setError(null);
    try {
      const res = await trainApi.search(query);
      if (res.success) {
        setTrains(res.data);
      } else {
        setTrains([]);
      }
    } catch (err) {
      setError(err.message);
      setTrains([]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 min-h-[75vh]">
      
      {/* Header & Search */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white flex items-center justify-center gap-2">
          <Train className="w-8 h-8 text-railway-500" />
          <span>Search Indian Railways Trains</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm">
          Enter train number (e.g. 12302, 12952, 22436) or train name (Rajdhani, Vande Bharat, Shatabdi)
        </p>

        <div className="pt-2">
          <SearchBar initialQuery={queryParam} />
        </div>
      </div>

      {/* Search Results Grid */}
      <div className="space-y-4 pt-4">
        <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-3">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Search Results for <span className="text-railway-500">"{queryParam}"</span>
          </h2>
          <span className="text-xs font-semibold text-slate-500">
            {trains.length} Trains Found
          </span>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <CardSkeleton />
            <CardSkeleton />
            <CardSkeleton />
          </div>
        ) : error ? (
          <div className="p-8 text-center bg-rose-500/10 rounded-2xl border border-rose-500/20 text-rose-500 max-w-md mx-auto space-y-2">
            <AlertCircle className="w-8 h-8 mx-auto" />
            <p className="font-semibold">{error}</p>
          </div>
        ) : trains.length === 0 ? (
          <div className="p-12 text-center bg-white dark:bg-[#0B1F33] rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
            <Train className="w-12 h-12 text-slate-400 mx-auto" />
            <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No matching trains found</h3>
            <p className="text-sm text-slate-500 max-w-md mx-auto">
              Try searching with popular train numbers like <strong>12302</strong> (Howrah Rajdhani), <strong>12952</strong> (Mumbai Rajdhani), or <strong>22436</strong> (Vande Bharat).
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trains.map((train) => (
              <TrainCard key={train.trainNumber} train={train} />
            ))}
          </div>
        )}
      </div>

    </div>
  );
}
