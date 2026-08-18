import React, { useState, useEffect } from 'react';
import { ShieldAlert, Users, Search, Activity, Server, AlertCircle, TrendingUp, CheckCircle2 } from 'lucide-react';
import { adminApi } from '../services/api';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAdminStats();
  }, []);

  const fetchAdminStats = async () => {
    setLoading(true);
    try {
      const res = await adminApi.getStats();
      if (res.success && res.data) {
        setStats(res.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  if (loading || !stats) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-slate-400">
        Loading RailGaDDi Platform Analytics...
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">

      {/* Admin Header */}
      <div className="flex items-center justify-between pb-4 border-b border-slate-200 dark:border-slate-800">
        <div>
          <div className="text-xs font-bold text-amber-500 uppercase tracking-wider">System Administration</div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
            <ShieldAlert className="w-7 h-7 text-amber-500" />
            <span>Platform Analytics & Health Dashboard</span>
          </h1>
        </div>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">

        <div className="bg-white dark:bg-[#0B1F33] p-5 rounded-card border border-slate-200/80 dark:border-slate-800/80 shadow-lg space-y-2">
          <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase">
            <span>Total Registered Users</span>
            <Users className="w-5 h-5 text-railway-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">{stats.totalUsers}</div>
          <div className="text-xs text-emerald-500 font-semibold">+12% this week</div>
        </div>

        <div className="bg-white dark:bg-[#0B1F33] p-5 rounded-card border border-slate-200/80 dark:border-slate-800/80 shadow-lg space-y-2">
          <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase">
            <span>Total Train Queries</span>
            <Search className="w-5 h-5 text-amber-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">{stats.totalSearches}</div>
          <div className="text-xs text-emerald-500 font-semibold">+28% search velocity</div>
        </div>

        <div className="bg-white dark:bg-[#0B1F33] p-5 rounded-card border border-slate-200/80 dark:border-slate-800/80 shadow-lg space-y-2">
          <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase">
            <span>Active Trains Tracked</span>
            <Activity className="w-5 h-5 text-emerald-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">{stats.activeTrainsTracked}</div>
          <div className="text-xs text-slate-400">Indian Railways Mesh</div>
        </div>

        <div className="bg-white dark:bg-[#0B1F33] p-5 rounded-card border border-slate-200/80 dark:border-slate-800/80 shadow-lg space-y-2">
          <div className="flex justify-between items-center text-slate-400 text-xs font-bold uppercase">
            <span>Avg API Latency</span>
            <Server className="w-5 h-5 text-rose-500" />
          </div>
          <div className="text-3xl font-extrabold text-slate-900 dark:text-white">{stats.apiHealth?.averageResponseTimeMs} ms</div>
          <div className="text-xs text-emerald-500 font-semibold">Fast Response</div>
        </div>

      </div>

      {/* Main Grid: Popular Trains & System Logs */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">

        {/* Most Searched Trains */}
        <div className="bg-white dark:bg-[#0B1F33] p-6 rounded-card border border-slate-200/80 dark:border-slate-800/80 shadow-lg space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-railway-500" />
            <span>Most Searched Trains</span>
          </h3>

          <div className="divide-y divide-slate-100 dark:divide-slate-800">
            {stats.popularTrains?.map((t, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between">
                <div>
                  <span className="font-bold text-slate-900 dark:text-white text-sm">{t.trainNumber}</span>
                  <span className="text-slate-400 text-xs block">{t.trainName}</span>
                </div>
                <span className="px-3 py-1 rounded-full text-xs font-bold bg-railway-500/10 text-railway-500">
                  {t.searchCount} Searches
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* API Health & Realtime Logs */}
        <div className="bg-white dark:bg-[#0B1F33] p-6 rounded-card border border-slate-200/80 dark:border-slate-800/80 shadow-lg space-y-4">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-500" />
            <span>API Gateway Services & System Logs</span>
          </h3>

          <div className="space-y-3">
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">Railway API Endpoint:</span>
              <span className="text-emerald-500 font-bold">{stats.apiHealth?.railwayApi}</span>
            </div>
            <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-900/60 flex items-center justify-between text-xs">
              <span className="font-semibold text-slate-700 dark:text-slate-200">OpenWeather Service:</span>
              <span className="text-emerald-500 font-bold">{stats.apiHealth?.weatherApi}</span>
            </div>
          </div>

          <div className="pt-2 space-y-2">
            <div className="text-xs font-bold uppercase text-slate-400">Live System Log Stream</div>
            <div className="p-3 rounded-xl bg-slate-950 text-slate-300 font-mono text-[11px] space-y-1.5 max-h-40 overflow-y-auto">
              {stats.systemLogs?.map((log, i) => (
                <div key={i} className="flex items-center gap-2">
                  <span className="text-railway-400">[{log.timestamp}]</span>
                  <span className="text-amber-400 font-bold">{log.level}:</span>
                  <span>{log.message}</span>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
