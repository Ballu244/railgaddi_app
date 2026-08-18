import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Radio, Circle, Clock, MapPin, AlertCircle } from 'lucide-react';
import { formatDelay } from '../../utils/formatters';

export default function TrainTimeline({ route = [] }) {
  if (!route || route.length === 0) {
    return (
      <div className="p-8 text-center text-slate-400">
        No station route available for this train.
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-[#0B1F33] rounded-card p-6 border border-slate-200/80 dark:border-slate-800/80 shadow-lg">
      <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-2">
        <Clock className="w-5 h-5 text-railway-500" />
        <span>Station Route Timeline</span>
      </h3>

      <div className="relative pl-6 space-y-6 before:absolute before:left-3.5 before:top-3 before:bottom-3 before:w-1 before:bg-slate-200 dark:before:bg-slate-800">
        {route.map((st, index) => {
          const isCompleted = st.status === 'completed';
          const isCurrent = st.status === 'current';
          const isUpcoming = st.status === 'upcoming';
          const isDelayed = st.delayMinutes > 0;

          return (
            <div key={index} className="relative flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 p-3.5 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              
              {/* Timeline Icon Marker */}
              <div className="absolute -left-[27px] top-4">
                {isCompleted && (
                  <div className="w-6 h-6 rounded-full bg-emerald-500 text-white flex items-center justify-center shadow-md">
                    <CheckCircle2 className="w-4 h-4" />
                  </div>
                )}
                {isCurrent && (
                  <div className="w-6 h-6 rounded-full bg-railway-500 text-white flex items-center justify-center shadow-md ring-4 ring-railway-500/30 animate-pulse">
                    <Radio className="w-4 h-4" />
                  </div>
                )}
                {isUpcoming && (
                  <div className="w-6 h-6 rounded-full bg-slate-200 dark:bg-slate-800 border-2 border-slate-400 dark:border-slate-600 flex items-center justify-center">
                    <Circle className="w-3 h-3 text-slate-400" />
                  </div>
                )}
              </div>

              {/* Station Info */}
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <Link
                    to={`/station/${st.stationCode}`}
                    className="font-bold text-slate-900 dark:text-white text-base hover:text-railway-500 transition-colors"
                  >
                    {st.stationName}
                  </Link>
                  <span className="text-xs px-2 py-0.5 rounded font-mono font-bold bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {st.stationCode}
                  </span>
                  {isCurrent && (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-railway-500 text-white uppercase tracking-wider">
                      Current Location
                    </span>
                  )}
                </div>

                <div className="text-xs text-slate-500 dark:text-slate-400 mt-1 flex flex-wrap items-center gap-3">
                  <span>Day {st.day || 1}</span>
                  <span>•</span>
                  <span>{st.distanceKm} km</span>
                  <span>•</span>
                  <span>Platform #{st.platform || '1'}</span>
                </div>
              </div>

              {/* Arrival / Departure Times */}
              <div className="flex items-center gap-4 text-xs font-semibold sm:text-right">
                <div>
                  <div className="text-slate-400">Scheduled</div>
                  <div className="text-slate-700 dark:text-slate-200">{st.arrivalTime} / {st.departureTime}</div>
                </div>

                {isDelayed && (
                  <div className="text-rose-500 dark:text-rose-400 bg-rose-500/10 px-2.5 py-1 rounded-lg border border-rose-500/20">
                    <div>Actual</div>
                    <div>{formatDelay(st.delayMinutes)}</div>
                  </div>
                )}
              </div>

            </div>
          );
        })}
      </div>
    </div>
  );
}
