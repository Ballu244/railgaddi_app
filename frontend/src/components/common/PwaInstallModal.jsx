import React from 'react';
import {
  X,
  Smartphone,
  Download,
  Share,
  PlusSquare,
  MoreVertical,
  Monitor,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

export default function PwaInstallModal({
  isOpen,
  onClose,
  onNativeInstall,
  hasNativePrompt,
  platform,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-md animate-fade-in">
      <div className="relative w-full max-w-md rounded-3xl bg-white dark:bg-[#0B1F33] p-6 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-800 shadow-2xl space-y-5 animate-scale-up">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full text-slate-400 hover:text-slate-600 dark:hover:text-white bg-slate-100 dark:bg-slate-800 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-amber-500 to-railway-500 text-white flex items-center justify-center font-bold shadow-lg shadow-amber-500/20 shrink-0">
            <Smartphone className="w-6 h-6" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-500 uppercase tracking-wider">
              <Sparkles className="w-3 h-3" />
              <span>Install RailGADDi App</span>
            </div>
            <h3 className="text-xl font-black text-slate-900 dark:text-white">
              Install On Your Device
            </h3>
          </div>
        </div>

        {/* 1-Click Native Install Button (if browser prompt is ready) */}
        {hasNativePrompt ? (
          <div className="space-y-3 p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20">
            <p className="text-xs text-slate-600 dark:text-slate-300 font-medium">
              Click the button below to install RailGaDDi directly to your home screen or desktop:
            </p>
            <button
              onClick={() => {
                if (onNativeInstall) onNativeInstall();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-black text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              <span>Install App Now</span>
            </button>
          </div>
        ) : null}

        {/* Platform Specific Step-by-Step Instructions */}
        <div className="space-y-3 text-xs text-slate-600 dark:text-slate-300">
          <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">
            Quick Installation Steps:
          </div>

          {/* Android Chrome / Edge / Samsung Internet */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-emerald-500" />
              <span>Android (Chrome / Samsung Internet):</span>
            </div>
            <ol className="list-decimal pl-4 space-y-1 text-slate-500 dark:text-slate-400">
              <li>
                Tap the <strong className="text-slate-800 dark:text-slate-200">three dots (⋮)</strong> menu in the top right corner of your browser.
              </li>
              <li>
                Select <strong className="text-amber-500">"Install app"</strong> or <strong className="text-amber-500">"Add to Home screen"</strong>.
              </li>
              <li>
                Tap <strong className="text-slate-800 dark:text-slate-200">Install</strong> to confirm. The RailGaDDi icon will appear on your phone screen!
              </li>
            </ol>
          </div>

          {/* iOS Safari (iPhone / iPad) */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Share className="w-4 h-4 text-sky-500" />
              <span>iPhone / iPad (Safari):</span>
            </div>
            <ol className="list-decimal pl-4 space-y-1 text-slate-500 dark:text-slate-400">
              <li>
                Tap the <strong className="text-sky-500">Share</strong> button (box with an upward arrow at bottom/top).
              </li>
              <li>
                Scroll down and tap <strong className="text-amber-500">"Add to Home Screen"</strong>.
              </li>
              <li>
                Tap <strong className="text-slate-800 dark:text-slate-200">Add</strong> in top right.
              </li>
            </ol>
          </div>

          {/* Desktop (Chrome / Edge / Windows / Mac) */}
          <div className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
            <div className="font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Monitor className="w-4 h-4 text-purple-400" />
              <span>Laptop / Desktop (Chrome / Edge):</span>
            </div>
            <p className="text-slate-500 dark:text-slate-400">
              Look for the <strong className="text-amber-500">Install App icon (⊕)</strong> on the right side of your browser URL bar, or open menu (⋮) ➔ <strong>"Install RailGaDDi"</strong>.
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-800 dark:text-white font-bold text-xs transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}
