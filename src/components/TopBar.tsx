import SoloFlowLogo from './SoloFlowLogo';
import { Download, Smartphone, Maximize2, CheckCircle2 } from 'lucide-react';
import type { BeforeInstallPromptEvent, VoiceStatus } from '../types';

interface TopBarProps {
  status: VoiceStatus;
  onOpenInstall: () => void;
  onNativeInstall: () => void;
  isDesktopExpanded: boolean;
  onToggleDesktopExpanded: () => void;
  isInstalled: boolean;
  deferredPrompt: BeforeInstallPromptEvent | null;
}

export default function TopBar({
  status,
  onOpenInstall,
  onNativeInstall,
  isDesktopExpanded,
  onToggleDesktopExpanded,
  isInstalled,
  deferredPrompt,
}: TopBarProps) {
  const isActive = status === 'listening' || status === 'organizing';

  const handleInstallAction = () => {
    if (deferredPrompt) {
      onNativeInstall();
    } else {
      onOpenInstall();
    }
  };

  return (
    <header className="sticky top-0 z-30 w-full backdrop-blur-2xl bg-white/80 border-b border-slate-200/60 px-5 py-3.5 transition-all">
      <div
        className={`mx-auto flex items-center justify-between transition-all duration-300 ${
          isDesktopExpanded ? 'max-w-6xl' : 'max-w-md'
        }`}
      >
        {/* Official Brand Logo */}
        <SoloFlowLogo />

        {/* Right side controls */}
        <div className="flex items-center gap-2">
          {/* Desktop Expansion Toggle */}
          <button
            onClick={onToggleDesktopExpanded}
            className="hidden md:flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100/90 hover:bg-slate-200/90 text-slate-800 text-xs font-semibold transition-all shadow-xs border border-slate-200/60 active:scale-95"
            title={isDesktopExpanded ? 'Switch to Mobile Frame' : 'Expand to Full Desktop View'}
          >
            {isDesktopExpanded ? (
              <>
                <Smartphone className="w-3.5 h-3.5 text-slate-600" />
                <span className="font-display">Mobile Frame</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-slate-600" />
                <span className="font-display">Desktop View</span>
              </>
            )}
          </button>

          {/* Active Listening Status Indicator */}
          {isActive && (
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200/80 text-[11px] font-bold text-rose-600 shadow-xs animate-pulse">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
              <span className="capitalize">{status}...</span>
            </div>
          )}

          {/* Install App Button / Installed Status */}
          {isInstalled ? (
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold shadow-xs">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              <span className="font-display">Installed</span>
            </div>
          ) : (
            <button
              onClick={handleInstallAction}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-950 hover:bg-slate-900 text-white text-xs font-bold shadow-md shadow-slate-950/10 active:scale-95 transition-all"
              title="Install on this device"
            >
              <Download className="w-3.5 h-3.5 text-indigo-400" />
              <span className="font-display">Install</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
