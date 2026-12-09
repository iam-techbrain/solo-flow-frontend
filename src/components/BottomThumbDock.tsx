import { Home, FileText, Sparkles, Settings } from 'lucide-react';
import type { ActiveView } from '../types';

interface BottomThumbDockProps {
  activeView: ActiveView;
  onSelectView: (view: ActiveView) => void;
  notesCount?: number;
}

export default function BottomThumbDock({
  activeView,
  onSelectView,
  notesCount = 0,
}: BottomThumbDockProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-40 pb-6 pt-3 px-4 pointer-events-none">
      <div className="max-w-md mx-auto flex items-center justify-between p-1.5 rounded-[26px] glass-dock pointer-events-auto">
        {/* 1. Notes Tab */}
        <button
          onClick={() => onSelectView('notes')}
          aria-label="Notes"
          className={`flex-1 py-2.5 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
            activeView === 'notes'
              ? 'bg-slate-900 text-white font-bold shadow-sm'
              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/70'
          }`}
        >
          <div className="relative">
            <FileText className="w-4 h-4" />
            {notesCount > 0 && (
              <span
                className={`absolute -top-1 -right-2 px-1 min-w-[13px] h-[13px] rounded-full text-[8px] font-bold flex items-center justify-center ${
                  activeView === 'notes' ? 'bg-white text-slate-900' : 'bg-slate-900 text-white'
                }`}
              >
                {notesCount}
              </span>
            )}
          </div>
          <span className="text-[10px] font-display font-semibold tracking-tight">Notes</span>
        </button>

        {/* 2. Home Tab (Central) */}
        <button
          onClick={() => onSelectView('home')}
          aria-label="Home"
          className={`flex-1 py-2.5 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
            activeView === 'home'
              ? 'bg-slate-900 text-white font-bold shadow-sm'
              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/70'
          }`}
        >
          <Home className="w-4 h-4" />
          <span className="text-[10px] font-display font-semibold tracking-tight">Home</span>
        </button>

        {/* 3. Details Tab */}
        <button
          onClick={() => onSelectView('details')}
          aria-label="Details"
          className={`flex-1 py-2.5 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
            activeView === 'details'
              ? 'bg-slate-900 text-white font-bold shadow-sm'
              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/70'
          }`}
        >
          <Sparkles className={`w-4 h-4 ${activeView === 'details' ? 'text-indigo-300' : 'text-indigo-500'}`} />
          <span className="text-[10px] font-display font-semibold tracking-tight">Details</span>
        </button>

        {/* 4. Settings Tab */}
        <button
          onClick={() => onSelectView('settings')}
          aria-label="Settings"
          className={`flex-1 py-2.5 rounded-2xl flex flex-col items-center justify-center gap-1 transition-all duration-200 ${
            activeView === 'settings'
              ? 'bg-slate-900 text-white font-bold shadow-sm'
              : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/70'
          }`}
        >
          <Settings className="w-4 h-4" />
          <span className="text-[10px] font-display font-semibold tracking-tight">Settings</span>
        </button>
      </div>
    </nav>
  );
}
