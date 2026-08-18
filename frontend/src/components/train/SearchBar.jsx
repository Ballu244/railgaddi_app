import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Train, MapPin, ArrowRight, Loader2 } from 'lucide-react';
import { trainApi, stationApi } from '../../services/api';

export default function SearchBar({ placeholder = "Enter Train Number or Name (e.g. 12302 or Rajdhani)", initialQuery = "" }) {
  const [query, setQuery] = useState(initialQuery);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const wrapperRef = useRef(null);

  // Debounced search logic
  useEffect(() => {
    const handler = setTimeout(async () => {
      if (query.trim().length >= 2) {
        setLoading(true);
        try {
          const [trainRes, stationRes] = await Promise.allSettled([
            trainApi.search(query),
            stationApi.search(query)
          ]);

          let combined = [];

          if (trainRes.status === 'fulfilled' && trainRes.value.success) {
            const trains = trainRes.value.data.map(t => ({ ...t, itemType: 'train' }));
            combined = [...combined, ...trains];
          }

          if (stationRes.status === 'fulfilled' && stationRes.value.success) {
            const stations = stationRes.value.data.map(s => ({ ...s, itemType: 'station' }));
            combined = [...combined, ...stations];
          }

          setSuggestions(combined);
          setIsOpen(true);
        } catch (e) {
          setSuggestions([]);
        } finally {
          setLoading(false);
        }
      } else {
        setSuggestions([]);
        setIsOpen(false);
      }
    }, 300);

    return () => clearTimeout(handler);
  }, [query]);

  // Click outside listener
  useEffect(() => {
    function handleClickOutside(event) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [wrapperRef]);

  const handleSelect = (item) => {
    setIsOpen(false);
    if (item.itemType === 'train') {
      navigate(`/train/${item.trainNumber}`);
    } else {
      navigate(`/station/${item.code}`);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (query.trim()) {
      setIsOpen(false);
      navigate(`/search?q=${encodeURIComponent(query.trim())}`);
    }
  };

  return (
    <div ref={wrapperRef} className="relative w-full max-w-3xl mx-auto">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <div className="absolute left-4 text-slate-400">
          {loading ? <Loader2 className="w-5 h-5 animate-spin text-railway-500" /> : <Search className="w-5 h-5" />}
        </div>
        
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full pl-12 pr-32 py-4 rounded-2xl bg-white dark:bg-[#0B1F33] text-slate-900 dark:text-white border-2 border-slate-200 dark:border-slate-800 focus:border-railway-500 dark:focus:border-railway-500 shadow-xl shadow-slate-950/10 outline-none text-base sm:text-lg font-medium transition-all placeholder:text-slate-400"
        />

        <button
          type="submit"
          className="absolute right-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-railway-500 to-railway-600 hover:from-railway-600 hover:to-railway-700 text-white font-semibold text-sm shadow-md transition-all flex items-center gap-1.5"
        >
          <span>Track</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </form>

      {/* Autocomplete Dropdown */}
      {isOpen && suggestions.length > 0 && (
        <div className="absolute left-0 right-0 top-full mt-2 bg-white dark:bg-[#0B1F33] border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl overflow-hidden z-50 divide-y divide-slate-100 dark:divide-slate-800 max-h-80 overflow-y-auto">
          {suggestions.map((item, idx) => (
            <div
              key={idx}
              onClick={() => handleSelect(item)}
              className="p-3.5 hover:bg-slate-50 dark:hover:bg-slate-800/70 cursor-pointer flex items-center justify-between transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-xl ${item.itemType === 'train' ? 'bg-railway-500/10 text-railway-500' : 'bg-amber-500/10 text-amber-500'}`}>
                  {item.itemType === 'train' ? <Train className="w-5 h-5" /> : <MapPin className="w-5 h-5" />}
                </div>
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white text-sm">
                    {item.itemType === 'train' ? `${item.trainNumber} - ${item.trainName}` : `${item.name} (${item.code})`}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {item.itemType === 'train' ? `${item.source?.name} ➔ ${item.destination?.name}` : `${item.city}, ${item.state}`}
                  </div>
                </div>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                {item.itemType === 'train' ? item.type || 'Train' : 'Station'}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
