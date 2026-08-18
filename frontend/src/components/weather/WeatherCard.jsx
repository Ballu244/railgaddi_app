import React from 'react';
import {
  Cloud,
  Droplets,
  Wind,
  Eye,
  Thermometer,
  Gauge,
  Sunrise,
  Sunset,
  Clock,
  MapPin,
  Sparkles,
} from 'lucide-react';

export default function WeatherCard({ weather, onRefresh, refreshing }) {
  if (!weather) return null;

  return (
    <div className="bg-gradient-to-br from-slate-900 via-[#0B1F33] to-[#071522] text-white rounded-3xl p-6 sm:p-7 border border-slate-800 shadow-2xl relative overflow-hidden transition-all">
      {/* Background Decorative Glow */}
      <div className="absolute -top-12 -right-12 w-44 h-44 bg-railway-500/15 rounded-full blur-3xl pointer-events-none"></div>
      <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-amber-500/10 rounded-full blur-3xl pointer-events-none"></div>

      {/* Header */}
      <div className="flex items-center justify-between pb-5 border-b border-slate-800 relative z-10">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-railway-500/10 border border-railway-500/20 text-amber-400 text-[11px] font-bold tracking-wider uppercase mb-1">
            <Sparkles className="w-3 h-3 text-amber-400" />
            <span>Live Real-Time Weather</span>
          </div>
          <h4 className="text-2xl font-black text-white flex items-center gap-2">
            <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
            <span>
              {weather.city}
              {weather.country ? `, ${weather.country}` : ''}
            </span>
          </h4>
        </div>

        {weather.icon && (
          <div className="flex flex-col items-center">
            <img
              src={weather.icon}
              alt={weather.condition}
              className="w-16 h-16 object-contain -my-2 drop-shadow-md"
            />
            <span className="text-xs font-semibold text-slate-300 capitalize">{weather.condition}</span>
          </div>
        )}
      </div>

      {/* Main Temperature & Summary */}
      <div className="pt-5 pb-6 flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 relative z-10">
        <div>
          <div className="flex items-baseline gap-2">
            <span className="text-5xl sm:text-6xl font-black tracking-tight text-white">
              {weather.temperature}°
            </span>
            <span className="text-2xl font-bold text-slate-400">C</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-400 capitalize mt-1 flex items-center gap-1.5">
            <Thermometer className="w-4 h-4 text-rose-400" />
            <span>
              Feels like <strong className="text-slate-200">{weather.feelsLike}°C</strong>
              {weather.description ? ` • ${weather.description}` : ''}
            </span>
          </p>
        </div>

        <div className="text-xs text-slate-400 flex items-center gap-1.5 sm:self-end">
          <Clock className="w-3.5 h-3.5 text-railway-400" />
          <span>Updated: {weather.lastUpdated ? new Date(weather.lastUpdated).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Just now'}</span>
        </div>
      </div>

      {/* 6-Grid Atmospheric Metrics */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs text-slate-300 pt-4 border-t border-slate-800/80 relative z-10">
        {/* Humidity */}
        <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-railway-500/15 text-railway-400">
            <Droplets className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium">Humidity</div>
            <div className="text-sm font-bold text-white">{weather.humidity}%</div>
          </div>
        </div>

        {/* Wind Speed */}
        <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-emerald-500/15 text-emerald-400">
            <Wind className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium">Wind Speed</div>
            <div className="text-sm font-bold text-white">{weather.windSpeed} km/h</div>
          </div>
        </div>

        {/* Visibility */}
        <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400">
            <Eye className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium">Visibility</div>
            <div className="text-sm font-bold text-white">{weather.visibility} km</div>
          </div>
        </div>

        {/* Pressure */}
        <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-purple-500/15 text-purple-400">
            <Gauge className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium">Pressure</div>
            <div className="text-sm font-bold text-white">{weather.pressure} hPa</div>
          </div>
        </div>

        {/* Sunrise */}
        <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-amber-500/15 text-amber-400">
            <Sunrise className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium">Sunrise</div>
            <div className="text-sm font-bold text-white">{weather.sunrise || 'N/A'}</div>
          </div>
        </div>

        {/* Sunset */}
        <div className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800/80 flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-indigo-500/15 text-indigo-400">
            <Sunset className="w-4 h-4" />
          </div>
          <div>
            <div className="text-[11px] text-slate-400 font-medium">Sunset</div>
            <div className="text-sm font-bold text-white">{weather.sunset || 'N/A'}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
