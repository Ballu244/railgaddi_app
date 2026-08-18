import React from 'react';
import { Link } from 'react-router-dom';
import { Train, Shield, MapPin, Heart, ExternalLink } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#071522] text-slate-400 border-t border-slate-800/80 pt-12 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-10 border-b border-slate-800">

          {/* Brand Info */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-railway-500 to-amber-500 flex items-center justify-center text-white">
                <Train className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">
                Rail<span className="text-amber-500">GADDi</span>
              </span>
            </div>
            <p className="text-sm leading-relaxed text-slate-400">
              India's premier real-time train tracking, live station updates, route maps, and weather intelligence platform.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Quick Access</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/search" className="hover:text-amber-400 transition-colors">Track Train Status</Link></li>
              <li><Link to="/live-map" className="hover:text-amber-400 transition-colors">Interactive Live Map</Link></li>
              <li><Link to="/favorites" className="hover:text-amber-400 transition-colors">Saved Favorite Trains</Link></li>
              <li><Link to="/dashboard" className="hover:text-amber-400 transition-colors">User Dashboard</Link></li>
            </ul>
          </div>

          {/* Popular Stations */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Major Stations</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/station/NDLS" className="hover:text-amber-400 transition-colors">New Delhi (NDLS)</Link></li>
              <li><Link to="/station/HWH" className="hover:text-amber-400 transition-colors">Howrah Junction (HWH)</Link></li>
              <li><Link to="/station/MMCT" className="hover:text-amber-400 transition-colors">Mumbai Central (MMCT)</Link></li>
              <li><Link to="/station/CNB" className="hover:text-amber-400 transition-colors">Kanpur Central (CNB)</Link></li>
            </ul>
          </div>

          {/* Contact / About */}
          <div>
            <h4 className="text-white font-semibold mb-4 text-sm tracking-wider uppercase">Platform Information</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/about" className="hover:text-amber-400 transition-colors">About RailGaDDi</Link></li>
              <li><a href="https://indianrailways.gov.in" target="_blank" rel="noreferrer" className="hover:text-amber-400 transition-colors flex items-center gap-1">Indian Railways Portal <ExternalLink className="w-3 h-3" /></a></li>
              <li><span className="text-slate-500">API Health: <span className="text-emerald-400">Operational</span></span></li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} RailGaDDi Inc. All rights reserved.</p>
          <div className="flex items-center gap-1 text-slate-400">
            Built with <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" /> for Indian Railways Travellers.
          </div>
        </div>

      </div>
    </footer>
  );
}
