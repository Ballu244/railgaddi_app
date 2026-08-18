import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { LayoutDashboard, Train, Star, History, User, MapPin, ArrowRight } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { favoriteApi, historyApi } from '../services/api';

export default function DashboardPage() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [searchHistory, setSearchHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [favRes, histRes] = await Promise.allSettled([
        favoriteApi.getFavorites(),
        historyApi.getHistory()
      ]);

      if (favRes.status === 'fulfilled' && favRes.value.success) {
        setFavorites(favRes.value.data);
      }
      if (histRes.status === 'fulfilled' && histRes.value.success) {
        setSearchHistory(histRes.value.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      
      {/* User Welcome Banner */}
      <div className="bg-gradient-to-r from-[#0B1F33] to-[#1769AA] text-white rounded-3xl p-8 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="text-xs font-bold text-amber-400 uppercase tracking-wider">User Dashboard</div>
          <h1 className="text-2xl sm:text-4xl font-extrabold mt-1">
            Welcome back, {user?.name || 'Traveller'}!
          </h1>
          <p className="text-slate-300 text-xs sm:text-sm mt-1">
            Manage your saved favorite trains, stations, and search history.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            to="/search"
            className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-slate-950 font-bold text-xs shadow-md transition-colors"
          >
            Track New Train
          </Link>
        </div>
      </div>

      {/* Grid: Favorites & Recent Searches */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* Saved Favorites */}
        <div className="bg-white dark:bg-[#0B1F33] rounded-card p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
              <span>Saved Favorites ({favorites.length})</span>
            </h3>
            <Link to="/favorites" className="text-xs font-semibold text-railway-500 hover:text-railway-600">
              View All
            </Link>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {favorites.length > 0 ? (
              favorites.slice(0, 5).map((fav, i) => (
                <div key={i} className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-railway-500/10 text-railway-500">
                      {fav.itemType === 'train' ? <Train className="w-4 h-4" /> : <MapPin className="w-4 h-4" />}
                    </div>
                    <div>
                      <div className="font-bold text-slate-900 dark:text-white text-sm">
                        {fav.itemType === 'train' ? `${fav.trainNumber} ${fav.trainName}` : fav.stationName}
                      </div>
                      <div className="text-xs text-slate-400">
                        {fav.itemType === 'train' ? 'Saved Train' : 'Saved Station'}
                      </div>
                    </div>
                  </div>
                  <Link
                    to={fav.itemType === 'train' ? `/train/${fav.trainNumber}` : `/station/${fav.stationCode}`}
                    className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:text-railway-500 text-xs font-semibold"
                  >
                    Track
                  </Link>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-slate-400 text-xs">
                No saved favorites yet. Click the star icon on any train or station to save it here!
              </div>
            )}
          </div>
        </div>

        {/* Recent Search History */}
        <div className="bg-white dark:bg-[#0B1F33] rounded-card p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <History className="w-5 h-5 text-railway-500" />
              <span>Recent Search History</span>
            </h3>
            <Link to="/history" className="text-xs font-semibold text-railway-500 hover:text-railway-600">
              View History
            </Link>
          </div>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {searchHistory.length > 0 ? (
              searchHistory.slice(0, 5).map((h, i) => (
                <div key={i} className="py-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-slate-900 dark:text-white">"{h.query}"</span>
                  </div>
                  <Link
                    to={`/search?q=${encodeURIComponent(h.query)}`}
                    className="text-xs font-semibold text-railway-500 flex items-center gap-1"
                  >
                    <span>Search Again</span>
                    <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              ))
            ) : (
              <div className="py-8 text-center text-slate-400 text-xs">
                No recent searches found.
              </div>
            )}
          </div>
        </div>

      </div>

    </div>
  );
}
