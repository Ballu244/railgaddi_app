import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { History, Trash2, ArrowRight, Clock } from 'lucide-react';
import { historyApi } from '../services/api';

export default function HistoryPage() {
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchHistory();
  }, []);

  const fetchHistory = async () => {
    setLoading(true);
    try {
      const res = await historyApi.getHistory();
      if (res.success) {
        setHistory(res.data);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleClear = async () => {
    try {
      await historyApi.clearHistory();
      setHistory([]);
    } catch (e) {}
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6 min-h-[70vh]">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white flex items-center gap-2">
            <History className="w-7 h-7 text-railway-500" />
            <span>Search History</span>
          </h1>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-0.5">
            Your recently tracked trains and station queries.
          </p>
        </div>

        {history.length > 0 && (
          <button
            onClick={handleClear}
            className="px-3.5 py-2 rounded-xl bg-rose-500/10 text-rose-500 hover:bg-rose-500 hover:text-white text-xs font-semibold flex items-center gap-1.5 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear History</span>
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="p-12 text-center bg-white dark:bg-[#0B1F33] rounded-card border border-slate-200 dark:border-slate-800 space-y-3">
          <Clock className="w-12 h-12 text-slate-400 mx-auto" />
          <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">No Search History Found</h3>
          <p className="text-sm text-slate-500">Your search queries will automatically show up here for fast access.</p>
        </div>
      ) : (
        <div className="bg-white dark:bg-[#0B1F33] rounded-card border border-slate-200 dark:border-slate-800 divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden shadow-lg">
          {history.map((h, i) => (
            <div key={i} className="p-4 flex items-center justify-between hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
              <div>
                <span className="font-bold text-slate-900 dark:text-white text-base">"{h.query}"</span>
                <span className="text-xs text-slate-400 block mt-0.5">
                  {new Date(h.createdAt).toLocaleString()}
                </span>
              </div>

              <Link
                to={`/search?q=${encodeURIComponent(h.query)}`}
                className="px-3.5 py-1.5 rounded-lg bg-railway-500 text-white text-xs font-semibold flex items-center gap-1 hover:bg-railway-600 transition-colors"
              >
                <span>Search</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
