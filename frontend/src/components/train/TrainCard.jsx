import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Train, Clock, ArrowRight, Star, Calendar, Utensils } from 'lucide-react';
import { favoriteApi } from '../../services/api';

export default function TrainCard({ train, initialFavorite = false }) {
  const [isFavorite, setIsFavorite] = useState(initialFavorite);
  const [favLoading, setFavLoading] = useState(false);

  const handleToggleFav = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setFavLoading(true);
    try {
      const res = await favoriteApi.toggleTrainFavorite(train.trainNumber);
      if (res.success) {
        setIsFavorite(res.data.isFavorite);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setFavLoading(false);
    }
  };

  const firstStation = train.route?.[0] || { arrivalTime: '16:50' };
  const lastStation = train.route?.[train.route.length - 1] || { arrivalTime: '09:55' };

  return (
    <div className="group bg-white dark:bg-[#0B1F33] rounded-card p-5 border border-slate-200/80 dark:border-slate-800/80 hover:border-railway-500/50 shadow-lg shadow-slate-950/5 hover:shadow-xl transition-all duration-300">
      
      {/* Header */}
      <div className="flex items-start justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-railway-500/10 dark:bg-railway-500/20 text-railway-500 dark:text-railway-400 flex items-center justify-center font-bold text-lg">
            <Train className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-slate-900 dark:text-white text-lg tracking-tight">
                {train.trainNumber}
              </span>
              <span className="px-2.5 py-0.5 rounded-md text-xs font-semibold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {train.type || 'Superfast'}
              </span>
            </div>
            <h3 className="font-semibold text-slate-700 dark:text-slate-200 text-sm group-hover:text-railway-500 transition-colors">
              {train.trainName}
            </h3>
          </div>
        </div>

        <button
          onClick={handleToggleFav}
          disabled={favLoading}
          className={`p-2 rounded-xl border transition-colors ${
            isFavorite
              ? 'bg-amber-500/10 border-amber-500/40 text-amber-500'
              : 'border-slate-200 dark:border-slate-800 text-slate-400 hover:text-amber-500'
          }`}
          title={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
        >
          <Star className={`w-5 h-5 ${isFavorite ? 'fill-amber-500' : ''}`} />
        </button>
      </div>

      {/* Route & Times */}
      <div className="py-4 grid grid-cols-3 items-center text-center gap-2">
        <div className="text-left">
          <div className="text-xs text-slate-400 uppercase font-semibold">Origin</div>
          <div className="font-bold text-slate-900 dark:text-white text-base truncate">
            {train.source?.name || 'New Delhi'}
          </div>
          <div className="text-xs text-railway-500 font-semibold">{firstStation.departureTime || firstStation.arrivalTime}</div>
        </div>

        <div className="flex flex-col items-center">
          <ArrowRight className="w-5 h-5 text-slate-400" />
          <span className="text-[11px] font-semibold text-slate-400 mt-1">Daily</span>
        </div>

        <div className="text-right">
          <div className="text-xs text-slate-400 uppercase font-semibold">Destination</div>
          <div className="font-bold text-slate-900 dark:text-white text-base truncate">
            {train.destination?.name || 'Howrah'}
          </div>
          <div className="text-xs text-railway-500 font-semibold">{lastStation.arrivalTime || lastStation.departureTime}</div>
        </div>
      </div>

      {/* Running Days & Pantry Info */}
      <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-3.5 h-3.5" />
          <span>{train.runningDays?.join(', ') || 'All Days'}</span>
        </div>
        {train.pantryAvailable && (
          <div className="flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
            <Utensils className="w-3.5 h-3.5" />
            <span>Pantry Available</span>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="mt-4 grid grid-cols-2 gap-2">
        <Link
          to={`/train/${train.trainNumber}`}
          className="py-2.5 px-3 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-semibold text-center transition-colors flex items-center justify-center gap-1"
        >
          <span>View Schedule</span>
        </Link>
        <Link
          to={`/train/${train.trainNumber}`}
          className="py-2.5 px-3 rounded-xl bg-railway-500 hover:bg-railway-600 text-white text-xs font-semibold text-center transition-colors flex items-center justify-center gap-1 shadow-md shadow-railway-500/20"
        >
          <Clock className="w-3.5 h-3.5" />
          <span>Live Running Status</span>
        </Link>
      </div>

    </div>
  );
}
