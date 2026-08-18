import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { Train, Search, Navigation, Star, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

export default function MobileBottomNav() {
  const { user } = useAuth();
  const location = useLocation();

  const navItems = [
    {
      label: 'Track Train',
      path: '/',
      icon: Train,
    },
    {
      label: 'Search',
      path: '/search',
      icon: Search,
    },
    {
      label: 'Live Map',
      path: '/live-map',
      icon: Navigation,
    },
    {
      label: 'Favorites',
      path: '/favorites',
      icon: Star,
    },
    {
      label: user ? 'Account' : 'Login',
      path: user ? '/dashboard' : '/login',
      icon: User,
    },
  ];

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0B1F33]/95 backdrop-blur-xl border-t border-slate-800/90 px-2 py-2 shadow-2xl safe-bottom">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={`flex flex-col items-center justify-center py-1 px-3 rounded-2xl transition-all ${
                isActive
                  ? 'text-amber-400 font-bold scale-105'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <div
                className={`p-1.5 rounded-xl transition-all ${
                  isActive ? 'bg-railway-500/20 ring-1 ring-amber-400/40 shadow-md shadow-amber-500/10' : ''
                }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-amber-400' : 'text-slate-400'}`} />
              </div>
              <span className="text-[10px] tracking-tight mt-0.5 whitespace-nowrap">
                {item.label}
              </span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
}
