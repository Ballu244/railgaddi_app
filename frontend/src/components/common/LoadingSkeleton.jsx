import React from 'react';

export function CardSkeleton() {
  return (
    <div className="bg-white dark:bg-[#0B1F33] p-6 rounded-2xl border border-slate-200 dark:border-slate-800 animate-pulse space-y-4">
      <div className="flex justify-between items-center">
        <div className="h-6 w-1/3 bg-slate-200 dark:bg-slate-800 rounded"></div>
        <div className="h-6 w-20 bg-slate-200 dark:bg-slate-800 rounded-full"></div>
      </div>
      <div className="h-4 w-1/2 bg-slate-200 dark:bg-slate-800 rounded"></div>
      <div className="h-12 w-full bg-slate-100 dark:bg-slate-900 rounded-xl"></div>
    </div>
  );
}

export function TimelineSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="flex gap-4 items-center">
          <div className="w-4 h-4 rounded-full bg-slate-300 dark:bg-slate-700"></div>
          <div className="flex-1 h-12 bg-white dark:bg-[#0B1F33] rounded-xl border border-slate-200 dark:border-slate-800"></div>
        </div>
      ))}
    </div>
  );
}

export function MapSkeleton() {
  return (
    <div className="w-full h-[450px] bg-slate-200 dark:bg-slate-800 rounded-2xl animate-pulse flex items-center justify-center text-slate-400 font-medium">
      Loading Live Interactive Railway Map...
    </div>
  );
}
