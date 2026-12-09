import { useEffect, useState } from 'react';
import {
  X,
  Share,
  PlusSquare,
  Smartphone,
  CheckCircle,
  Monitor,
  Download,
  Check,
} from 'lucide-react';
import type { BeforeInstallPromptEvent } from '../types';

type Platform = 'windows' | 'ios' | 'android' | 'other';

interface InstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  deferredPrompt: BeforeInstallPromptEvent | null;
  onNativeInstall: () => void;
  isInstalled: boolean;
}

export default function InstallModal({
  isOpen,
  onClose,
  deferredPrompt,
  onNativeInstall,
  isInstalled,
}: InstallModalProps) {
  const [platform, setPlatform] = useState<Platform>('windows');

  useEffect(() => {
    const ua = navigator.userAgent || '';
    if (/iPad|iPhone|iPod/.test(ua) && !window.MSStream) {
      setPlatform('ios');
    } else if (/Android/.test(ua)) {
      setPlatform('android');
    } else if (/Win/.test(ua)) {
      setPlatform('windows');
    } else {
      setPlatform('other');
    }
  }, []);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-sm rounded-[32px] bg-white border border-slate-200/90 p-6 shadow-2xl space-y-5">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-slate-900 hover:bg-slate-100 transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-slate-950 flex items-center justify-center text-white shadow-md shadow-slate-950/15">
            {platform === 'windows' ? (
              <Monitor className="w-6 h-6 text-indigo-400" />
            ) : (
              <Smartphone className="w-6 h-6 text-indigo-400" />
            )}
          </div>
          <div>
            <h3 className="text-base font-display font-extrabold text-slate-900">
              Install Solo Flow
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              {isInstalled
                ? 'Installed on this device'
                : platform === 'windows'
                ? 'Run as native Windows App'
                : 'Add to Phone Home Screen'}
            </p>
          </div>
        </div>

        {/* Status: If Already Installed */}
        {isInstalled ? (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center gap-3 text-emerald-800">
            <CheckCircle className="w-5 h-5 text-emerald-600 flex-shrink-0" />
            <div className="text-xs font-semibold">
              Solo Flow is already installed on your device and running in standalone executive mode.
            </div>
          </div>
        ) : (
          <>
            {/* Direct 1-Click Install Button if browser supports beforeinstallprompt */}
            {deferredPrompt && (
              <div className="space-y-2">
                <button
                  onClick={() => {
                    onNativeInstall();
                    onClose();
                  }}
                  className="w-full py-3.5 px-4 rounded-2xl bg-slate-950 hover:bg-slate-900 text-white text-xs font-display font-bold shadow-lg shadow-slate-950/20 active:scale-95 transition-all flex items-center justify-center gap-2"
                >
                  <Download className="w-4 h-4 text-indigo-400" />
                  <span>Click to Install on this Device Now</span>
                </button>
                <p className="text-[10px] text-center text-slate-400">
                  Adds shortcut to your Windows Desktop or Phone Home Screen
                </p>
              </div>
            )}

            {/* Platform-Specific Step Guide */}
            {platform === 'ios' ? (
              /* iOS Safari Walkthrough */
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-3">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-display">
                  iPhone / Safari Steps:
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-800">
                  <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center font-bold text-[10px]">
                    1
                  </span>
                  <span>Tap the <strong>Share</strong> icon in bottom toolbar</span>
                  <Share className="w-4 h-4 text-indigo-600 ml-auto" />
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-800">
                  <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center font-bold text-[10px]">
                    2
                  </span>
                  <span>Tap <strong>&quot;Add to Home Screen&quot;</strong></span>
                  <PlusSquare className="w-4 h-4 text-purple-600 ml-auto" />
                </div>
                <div className="flex items-center gap-2.5 text-xs text-slate-800">
                  <span className="w-5 h-5 rounded-full bg-slate-200 text-slate-900 flex items-center justify-center font-bold text-[10px]">
                    3
                  </span>
                  <span>Tap <strong>Add</strong> to finish</span>
                  <Check className="w-4 h-4 text-emerald-600 ml-auto" />
                </div>
              </div>
            ) : (
              /* Windows & Android Guide */
              <div className="rounded-2xl bg-slate-50 border border-slate-200/80 p-4 space-y-2.5 text-xs text-slate-700">
                <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider font-display">
                  {platform === 'windows' ? 'Windows Chrome / Edge:' : 'Android Chrome:'}
                </div>
                <p className="leading-relaxed">
                  {platform === 'windows'
                    ? "In your browser address bar at the top right, click the (⊞ Install) icon or Menu (⋮) ➔ 'Install Solo Flow'. It will launch in its own native Windows window."
                    : "Tap the 3 dots (⋮) in Chrome ➔ select 'Add to Home screen' or 'Install App'."}
                </p>
              </div>
            )}
          </>
        )}

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-display font-semibold transition-colors"
        >
          Close
        </button>
      </div>
    </div>
  );
}
