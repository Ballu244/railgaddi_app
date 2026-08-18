import React, { useState, useEffect } from 'react';
import { Download, X, Smartphone, Sparkles } from 'lucide-react';
import PwaInstallModal from './PwaInstallModal';

export default function InstallAppBanner() {
  const [deferredPrompt, setDeferredPrompt] = useState(null);
  const [showBanner, setShowBanner] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    // Check if already installed & running standalone
    const isRunningStandalone =
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true ||
      document.referrer.includes('android-app://');

    if (isRunningStandalone) {
      setIsStandalone(true);
      return;
    }

    // Capture standard install prompt
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
      setShowBanner(true);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    // Show banner after brief delay if not standalone
    const timer = setTimeout(() => {
      const dismissed = localStorage.getItem('railgaddi_pwa_dismissed');
      if (!dismissed) {
        setShowBanner(true);
      }
    }, 1500);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      clearTimeout(timer);
    };
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setShowBanner(false);
        setShowModal(false);
      }
      setDeferredPrompt(null);
    } else {
      // Open the visual guide modal
      setShowModal(true);
    }
  };

  const handleDismiss = () => {
    setShowBanner(false);
    localStorage.setItem('railgaddi_pwa_dismissed', 'true');
  };

  if (isStandalone) return null;

  return (
    <>
      {/* Floating Install App Banner */}
      {showBanner && (
        <div className="fixed top-20 left-4 right-4 md:left-auto md:right-6 md:max-w-sm z-40 animate-fade-in">
          <div className="p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-[#0B1F33] via-[#0D263E] to-[#0B1F33] text-white border-2 border-amber-500/40 shadow-2xl shadow-black/50 flex items-center justify-between gap-3 backdrop-blur-lg">
            
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-railway-500 text-white flex items-center justify-center font-bold shadow-md shrink-0">
                <Smartphone className="w-5 h-5" />
              </div>
              <div>
                <div className="inline-flex items-center gap-1 text-[10px] font-bold text-amber-400 uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" />
                  <span>Mobile PWA App</span>
                </div>
                <div className="text-xs sm:text-sm font-bold text-white leading-tight">
                  Install RailGaDDi App
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleInstallClick}
                className="px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white font-extrabold text-xs shadow-md transition-all flex items-center gap-1.5 whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Install</span>
              </button>

              <button
                onClick={handleDismiss}
                className="p-1 text-slate-400 hover:text-white rounded-lg transition-colors"
                title="Dismiss"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Interactive Install Guide Modal */}
      <PwaInstallModal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        hasNativePrompt={!!deferredPrompt}
        onNativeInstall={handleInstallClick}
      />
    </>
  );
}
