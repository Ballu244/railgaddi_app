import React from 'react';
import { Train, Shield, Award, MapPin, Heart } from 'lucide-react';

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
      <div className="text-center space-y-3">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-railway-500 to-amber-500 text-white flex items-center justify-center mx-auto shadow-xl">
          <Train className="w-8 h-8" />
        </div>
        <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
          About Rail<span className="text-amber-500">GADDi</span>
        </h1>
        <p className="text-slate-500 dark:text-slate-400 text-base max-w-xl mx-auto">
          RailGaDDi is a modern, high-performance web platform built to transform train tracking for passengers across Indian Railways.
        </p>
      </div>

      <div className="bg-white dark:bg-[#0B1F33] rounded-card p-8 border border-slate-200/80 dark:border-slate-800/80 shadow-xl space-y-6 text-slate-700 dark:text-slate-300 leading-relaxed text-sm">
        <h2 className="text-xl font-bold text-slate-900 dark:text-white">Our Mission</h2>
        <p>
          Traveling by train in India is a shared national experience. We built RailGaDDi to give passengers accurate, real-time live running status, vertical station timelines, geospatial map visualizers, and weather intelligence—all wrapped in a premium mobile-first interface.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">Live Tracking Engine</h3>
            <p className="text-xs text-slate-400">
              Interpolates train positions between stations when GPS is unavailable, keeping you updated on delays and upcoming platforms.
            </p>
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base mb-1">Geospatial Mapping</h3>
            <p className="text-xs text-slate-400">
              Interactive Leaflet & OpenStreetMap visualizer with custom animated train markers and station popups.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
