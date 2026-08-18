import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, Train, MapPin, Trash2 } from 'lucide-react';
import { favoriteApi } from '../services/api';

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFavorites();
  }, []);

  const fetchFavorites = async () => {
    setLoading(true);
    try {
      const res = await favoriteApi.getFavorites();
      if (res.success) {
        setFavorites(res.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleRemove = async (fav) => {
    try {
      if (fav.itemType === 'train') {
        await favoriteApi.toggleTrainFavorite(fav.trainNumber);
      } else {
        await favoriteApi.toggleStationFavorite(fav.stationCode);
      }
      fetchFavorites();
    } catch (e) {}
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8 min-h-[70vh]">
      <div>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
          <Star className="w-7 h-7 text-amber-500 fill-amber-500" />
          <span>My Favorite Trains & Stations</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Quickly access live status and schedules for your saved trains and routes.
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-[#0B1F33] rounded-card border border-slate-200 dark:border-slate-800 space-y-4">
          <Star className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No Favorites Saved Yet</h3>
          <p className="text-sm text-slate-500 max-w-sm mx-auto">
            Click the star icon on any train card or station to add it to your favorites.
          </p>
          <Link to="/search" className="inline-block px-5 py-2.5 bg-railway-500 text-white rounded-xl text-xs font-semibold">
            Search Trains
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map((fav, i) => (
            <div key={i} className="bg-white dark:bg-[#0B1F33] rounded-card p-5 border border-slate-200/80 dark:border-slate-800/80 shadow-lg flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="p-3 rounded-xl bg-railway-500/10 text-railway-500">
                  {fav.itemType === 'train' ? <Train className="w-5 h-5" /> : <MapPin className="w-5 h-5" />}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 dark:text-white text-base">
                    {fav.itemType === 'train' ? `${fav.trainNumber} ${fav.trainName}` : fav.stationName}
                  </h4>
                  <span className="text-xs text-slate-400 font-semibold">
                    {fav.itemType === 'train' ? 'Train' : `Station (${fav.stationCode})`}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Link
                  to={fav.itemType === 'train' ? `/train/${fav.trainNumber}` : `/station/${fav.stationCode}`}
                  className="px-3 py-1.5 bg-railway-500 text-white rounded-lg text-xs font-semibold"
                >
                  Track
                </Link>
                <button
                  onClick={() => handleRemove(fav)}
                  className="p-2 text-slate-400 hover:text-rose-500"
                  title="Remove"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
