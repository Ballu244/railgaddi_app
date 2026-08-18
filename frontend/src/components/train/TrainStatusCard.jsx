import React from 'react';
import { RefreshCw, MapPin, Gauge, Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';
import StatusBadge from '../common/StatusBadge';

export default function TrainStatusCard({ liveData, onRefresh, refreshing }) {
  if (!liveData) return null;

  return (
    <div className="bg-gradient-to-br from-[#0B1F33] to-[#071522] text-white rounded-card p-6 border border-slate-800 shadow-2xl relative overflow-hidden">
      
      {/* Background visual glow */}
      <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-railway-500/10 rounded-full blur-3xl pointer-events-none"></div>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-2xl font-black tracking-tight flex items-center gap-2">
              <span>{liveData.trainNumber}</span>
              <span className="text-slate-400 font-medium text-lg">|</span>
              <span>{liveData.trainName}</span>
            </h2>
          </div>
          <p className="text-slate-400 text-xs mt-1 flex items-center gap-2">
            <span>Last Updated: {liveData.lastUpdated}</span>
            {liveData.isApproximateLocation && (
              <span className="text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded text-[11px] font-semibold border border-amber-500/20">
                Approximate Location
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <StatusBadge status={liveData.status} delayMinutes={liveData.delayMinutes} />
          <button
            onClick={onRefresh}
            disabled={refreshing}
            className="p-2.5 rounded-xl bg-slate-800/80 hover:bg-slate-800 text-slate-200 hover:text-white transition-all border border-slate-700 flex items-center gap-1.5 text-xs font-semibold"
            title="Refresh Running Status"
          >
            <RefreshCw className={`w-4 h-4 ${refreshing ? 'animate-spin text-railway-400' : ''}`} />
            <span className="hidden sm:inline">Refresh</span>
          </button>
        </div>
      </div>

      {/* Main Status Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-6">
        
        {/* Last Station */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>Last Passed Station</span>
          </div>
          <div className="text-lg font-bold text-white">
            {liveData.lastStation?.name || 'New Delhi (NDLS)'}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Departed: <span className="text-slate-200 font-semibold">{liveData.lastStation?.departureTime || '16:50'}</span>
          </div>
        </div>

        {/* Current Live Position */}
        <div className="p-4 rounded-xl bg-railway-500/20 border border-railway-500/40 relative">
          <div className="text-xs text-amber-400 uppercase font-bold tracking-wider mb-1 flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-amber-400 animate-bounce" />
            <span>Current Live Location</span>
          </div>
          <div className="text-lg font-extrabold text-white">
            {liveData.currentStation?.name || 'En Route (Near Kanpur)'}
          </div>
          <div className="flex items-center gap-3 text-xs text-slate-300 mt-1">
            <span className="flex items-center gap-1"><Gauge className="w-3.5 h-3.5 text-railway-400" /> {liveData.speedKm || 85} km/h</span>
            <span>•</span>
            <span>PF #{liveData.currentStation?.platform || '5'}</span>
          </div>
        </div>

        {/* Next Station */}
        <div className="p-4 rounded-xl bg-slate-900/60 border border-slate-800">
          <div className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-1 flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-railway-400" />
            <span>Next Approaching Station</span>
          </div>
          <div className="text-lg font-bold text-white">
            {liveData.nextStation?.name || 'Prayagraj Junction (PRYJ)'}
          </div>
          <div className="text-xs text-slate-400 mt-1">
            Expected: <span className="text-amber-400 font-semibold">{liveData.nextStation?.arrivalTime || '23:45'}</span>
          </div>
        </div>

      </div>

    </div>
  );
}
