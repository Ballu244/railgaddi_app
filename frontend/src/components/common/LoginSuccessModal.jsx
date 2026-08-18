import React, { useEffect } from 'react';
import { CheckCircle2, X, Sparkles, UserCheck } from 'lucide-react';

export default function LoginSuccessModal({ isOpen, onClose, userName = 'User' }) {
  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        onClose();
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-sm animate-fade-in">
      <div className="relative w-full max-w-sm rounded-3xl bg-white dark:bg-[#0B1F33] p-6 text-center border-2 border-emerald-500/30 shadow-2xl shadow-emerald-500/20 transform transition-all animate-scale-up">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white bg-slate-100 dark:bg-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Animated Check Icon */}
        <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-emerald-500 ring-8 ring-emerald-500/10">
          <CheckCircle2 className="h-10 w-10 animate-bounce" />
        </div>

        {/* Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 text-xs font-bold mb-2">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Authenticated</span>
        </div>

        <h3 className="text-xl font-extrabold text-slate-900 dark:text-white">
          Login Successfully!
        </h3>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Welcome back, <span className="font-bold text-railway-500 dark:text-railway-400">{userName}</span>. You can now track trains, save favorites, and check real-time updates.
        </p>

        <button
          onClick={onClose}
          className="mt-5 w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-bold text-sm shadow-md transition-all flex items-center justify-center gap-2"
        >
          <UserCheck className="w-4 h-4" />
          <span>Continue Tracking</span>
        </button>
      </div>
    </div>
  );
}
