import { X, Globe, Mic, Trash2, ShieldCheck } from 'lucide-react';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClearNotes: () => void;
  notesCount?: number;
}

export default function SettingsModal({
  isOpen,
  onClose,
  onClearNotes,
  notesCount = 0,
}: SettingsModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-sm rounded-3xl bg-white border border-zinc-200/80 p-6 shadow-2xl space-y-5">
        {/* Header */}
        <div className="flex items-center justify-between pb-3 border-b border-zinc-100">
          <div>
            <h3 className="text-base font-bold text-zinc-900">Settings</h3>
            <p className="text-xs text-zinc-600">Preferences &amp; Audio Engine</p>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full flex items-center justify-center text-zinc-600 hover:text-zinc-900 hover:bg-zinc-100 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Settings List */}
        <div className="space-y-4 text-xs">
          {/* Language */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-zinc-50 border border-zinc-100">
            <div className="flex items-center gap-2.5 text-zinc-700 font-medium">
              <Globe className="w-4 h-4 text-zinc-600" />
              <span>Voice Recognition</span>
            </div>
            <span className="px-2.5 py-1 rounded-lg bg-white border border-zinc-200 font-semibold text-zinc-900 shadow-xs">
              Auto (EN/HI)
            </span>
          </div>

          {/* Microphone Capture Quality */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-zinc-50 border border-zinc-100">
            <div className="flex items-center gap-2.5 text-zinc-700 font-medium">
              <Mic className="w-4 h-4 text-zinc-600" />
              <span>Audio Equalizer</span>
            </div>
            <span className="text-emerald-700 font-semibold bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
              High Definition
            </span>
          </div>

          {/* Privacy */}
          <div className="flex items-center justify-between p-3 rounded-2xl bg-zinc-50 border border-zinc-100">
            <div className="flex items-center gap-2.5 text-zinc-700 font-medium">
              <ShieldCheck className="w-4 h-4 text-zinc-600" />
              <span>On-Device Speech</span>
            </div>
            <span className="text-zinc-700 font-medium">Enabled</span>
          </div>

          {/* Danger zone: Clear data */}
          {notesCount > 0 && (
            <div className="pt-2">
              <button
                onClick={() => {
                  if (window.confirm('Are you sure you want to delete all notes?')) {
                    onClearNotes();
                    onClose();
                  }
                }}
                className="w-full py-2.5 px-3 rounded-2xl border border-rose-200 bg-rose-50 hover:bg-rose-100 text-rose-600 font-semibold flex items-center justify-center gap-2 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
                <span>Clear All Notes ({notesCount})</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="pt-2 border-t border-zinc-100 flex items-center justify-between text-[11px] text-zinc-600">
          <span>Solo Flow v2.0 • Light Edition</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-full bg-zinc-900 text-white font-medium hover:bg-zinc-800 transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
