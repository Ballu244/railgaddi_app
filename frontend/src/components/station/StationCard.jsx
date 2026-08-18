import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Train, Wifi, Coffee, HelpCircle } from 'lucide-react';

export default function StationCard({ station }) {
  return (
    <div className="bg-white dark:bg-[#0B1F33] rounded-card p-5 border border-slate-200/80 dark:border-slate-800/80 hover:border-railway-500/50 shadow-lg transition-all duration-300">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center font-bold">
            <MapPin className="w-5 h-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-slate-900 dark:text-white text-base">
                {station.name}
              </h3>
              <span className="px-2 py-0.5 rounded text-xs font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                {station.code}
              </span>
            </div>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {station.city}, {station.state}
            </p>
          </div>
        </div>
      </div>

      {station.facilities && station.facilities.length > 0 && (
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex flex-wrap gap-1.5">
          {station.facilities.map((fac, i) => (
            <span key={i} className="text-[11px] font-semibold px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
              {fac}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
        <span className="text-xs text-slate-500 font-semibold">{station.platforms || 5} Platforms</span>
        <Link
          to={`/station/${station.code}`}
          className="text-xs font-bold text-railway-500 hover:text-railway-600 flex items-center gap-1"
        >
          <span>View Station Details</span>
        </Link>
      </div>
    </div>
  );
}
