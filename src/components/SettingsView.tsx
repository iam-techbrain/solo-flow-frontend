import { ArrowLeft, Globe, Mic, Trash2, ShieldCheck, Check } from 'lucide-react';

interface SettingsViewProps {
  onBack: () => void;
  onClearNotes: () => void;
  notesCount?: number;
}

export default function SettingsView({
  onBack,
  onClearNotes,
  notesCount = 0,
}: SettingsViewProps) {
  return (
    <div className="space-y-4 pb-28">
      {/* Top Header */}
      <div className="flex items-center justify-between px-1">
        <button
          onClick={onBack}
          className="text-xs font-semibold text-zinc-600 hover:text-zinc-900 flex items-center gap-1.5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>
        <span className="text-xs font-bold text-zinc-600 uppercase tracking-wider">
          Settings
        </span>
      </div>

      <div className="rounded-3xl bg-white border border-zinc-200/80 p-5 shadow-xs space-y-5">
        <div>
          <h2 className="text-sm font-bold text-zinc-900">Audio &amp; Voice Engine</h2>
          <p className="text-xs text-zinc-600 mt-0.5">Configure your speech dictation preferences</p>
        </div>

        <div className="space-y-3 text-xs">
          {/* Recognition Mode */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 border border-zinc-100">
            <div className="flex items-center gap-2.5 text-zinc-700 font-medium">
              <Globe className="w-4 h-4 text-zinc-600" />
              <div>
                <div className="font-semibold text-zinc-900">Voice Recognition Language</div>
                <div className="text-[11px] text-zinc-600">Detects English &amp; Hindi naturally</div>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-white border border-zinc-200 font-semibold text-zinc-900 shadow-xs">
              Auto (EN/HI)
            </span>
          </div>

          {/* Equalizer Waveform */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 border border-zinc-100">
            <div className="flex items-center gap-2.5 text-zinc-700 font-medium">
              <Mic className="w-4 h-4 text-zinc-600" />
              <div>
                <div className="font-semibold text-zinc-900">Microphone Waveform</div>
                <div className="text-[11px] text-zinc-600">Visual feedback when recording</div>
              </div>
            </div>
            <span className="text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 flex items-center gap-1">
              <Check className="w-3 h-3" />
              Active
            </span>
          </div>

          {/* On-device processing */}
          <div className="flex items-center justify-between p-3.5 rounded-2xl bg-zinc-50 border border-zinc-100">
            <div className="flex items-center gap-2.5 text-zinc-700 font-medium">
              <ShieldCheck className="w-4 h-4 text-zinc-600" />
              <div>
                <div className="font-semibold text-zinc-900">On-Device Speech Privacy</div>
                <div className="text-[11px] text-zinc-600">Processed in browser Web Speech API</div>
              </div>
            </div>
            <span className="text-zinc-700 font-semibold">Protected</span>
          </div>
        </div>

        {/* Danger Zone: Clear Notes */}
        {notesCount > 0 && (
          <div className="pt-3 border-t border-zinc-100">
            <button
              onClick={() => {
                if (window.confirm(`Delete all ${notesCount} saved notes?`)) {
                  onClearNotes();
                }
              }}
              className="w-full py-3 px-4 rounded-2xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>Clear All Notes ({notesCount})</span>
            </button>
          </div>
        )}
      </div>

      {/* App Info Card */}
      <div className="rounded-3xl bg-white border border-zinc-200/80 p-5 shadow-xs flex items-center justify-between text-xs text-zinc-600">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-2xl bg-zinc-900 text-white flex items-center justify-center font-bold text-xs">
            SF
          </div>
          <div>
            <div className="font-bold text-zinc-900">Solo Flow PWA</div>
            <div className="text-[11px] text-zinc-600">Version 2.0 • Ultra-Light Edition</div>
          </div>
        </div>
        <span className="px-2.5 py-1 rounded-full bg-zinc-100 text-[11px] font-semibold text-zinc-700">
          Ready
        </span>
      </div>
    </div>
  );
}
