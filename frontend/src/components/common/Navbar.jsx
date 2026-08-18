import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Train,
  Search,
  Map,
  Star,
  History,
  LayoutDashboard,
  Sun,
  Moon,
  Menu,
  X,
  User,
  LogOut,
  ShieldAlert,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const location = useLocation();
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'Home', path: '/', icon: Train },
    { name: 'Search Train', path: '/search', icon: Search },
    { name: 'Live Map', path: '/live-map', icon: Map },
    { name: 'Favorites', path: '/favorites', icon: Star },
    { name: 'History', path: '/history', icon: History },
  ];

  if (user) {
    navLinks.push({ name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard });
  }

  const isActive = (path) => location.pathname === path;

  return (
    <nav className="sticky top-0 z-50 glass-nav safe-top pt-3 pb-1 md:pt-0 md:pb-0 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14 md:h-16">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 md:w-10 md:h-10 rounded-xl bg-gradient-to-tr from-railway-500 to-amber-500 flex items-center justify-center text-white shadow-md shadow-railway-500/20 group-hover:scale-105 transition-transform">
              <Train className="w-5 h-5 md:w-6 md:h-6" />
            </div>
            <div>
              <span className="text-lg md:text-xl font-bold tracking-tight text-white flex items-center gap-1 leading-tight">
                Rail<span className="text-amber-500">GADDi</span>
              </span>
              <span className="block text-[9px] md:text-[10px] text-slate-400 tracking-wider font-semibold uppercase">Indian Railways Live</span>
            </div>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.path);
              return (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium transition-all ${
                    active
                      ? 'bg-railway-500 text-white shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{link.name}</span>
                </Link>
              );
            })}
          </div>

          {/* Right Actions: Theme Toggle + Auth Buttons */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className="p-2.5 rounded-lg bg-slate-800/80 text-slate-300 hover:text-amber-400 hover:bg-slate-800 transition-colors"
              title="Toggle Light/Dark Mode"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {user ? (
              <div className="flex items-center gap-2 pl-2 border-l border-slate-800">
                <Link
                  to="/admin"
                  className="p-2 rounded-lg bg-slate-800/60 text-slate-300 hover:text-amber-400 text-xs font-semibold flex items-center gap-1"
                  title="Admin Dashboard"
                >
                  <ShieldAlert className="w-3.5 h-3.5 text-amber-500" />
                  <span>Admin</span>
                </Link>
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800/60 text-slate-200 text-sm">
                  <User className="w-4 h-4 text-railway-500" />
                  <span className="font-medium max-w-[100px] truncate">{user.name}</span>
                </div>
                <button
                  onClick={logout}
                  className="p-2 text-slate-400 hover:text-rose-400 transition-colors"
                  title="Log Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-slate-200 hover:text-white transition-colors"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 text-sm font-medium bg-amber-500 hover:bg-amber-600 text-slate-950 rounded-lg shadow-md transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Actions */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-slate-800/80 text-slate-300 hover:text-amber-400 transition-colors"
              title="Toggle Light/Dark Mode"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="p-2 rounded-lg bg-slate-800 text-slate-200 hover:text-white transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="md:hidden glass-nav px-4 pt-3 pb-6 space-y-2 border-t border-slate-800/80 animate-fade-in">
          {navLinks.map((link) => {
            const Icon = link.icon;
            return (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium transition-colors ${
                  isActive(link.path)
                    ? 'bg-railway-500 text-white shadow-sm'
                    : 'text-slate-300 hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{link.name}</span>
              </Link>
            );
          })}
          <div className="pt-4 border-t border-slate-800 space-y-2">
            {user ? (
              <div className="flex items-center justify-between px-4 py-2 text-slate-300">
                <div className="flex items-center gap-2">
                  <User className="w-5 h-5 text-railway-500" />
                  <span className="font-semibold">{user.name}</span>
                </div>
                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="text-rose-400 text-sm font-semibold flex items-center gap-1"
                >
                  <LogOut className="w-4 h-4" /> Logout
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2 pt-2">
                <Link
                  to="/login"
                  onClick={() => setMobileOpen(false)}
                  className="text-center py-2.5 rounded-xl border border-slate-700 text-slate-200 font-medium"
                >
                  Sign In
                </Link>
                <Link
                  to="/register"
                  onClick={() => setMobileOpen(false)}
                  className="text-center py-2.5 rounded-xl bg-amber-500 text-slate-950 font-semibold"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
