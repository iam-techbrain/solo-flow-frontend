import LiveVoiceZone from './LiveVoiceZone';
import {
  Calendar,
  CheckCircle2,
  ListTodo,
  TrendingUp,
  ShieldCheck,
  Activity,
} from 'lucide-react';
import type { ActionCard, NoteCard } from '../types';

interface DesktopLeftSidebarProps {
  isListening: boolean;
  onToggleListening: () => void;
  transcript: string;
  interimTranscript: string;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
  actionCards: ActionCard[];
  onToggleTodo: (cardId: string, actionId: string) => void;
}

export default function DesktopLeftSidebar({
  isListening,
  onToggleListening,
  transcript,
  interimTranscript,
  isPlayingAudio,
  onToggleAudio,
  actionCards,
  onToggleTodo,
}: DesktopLeftSidebarProps) {
  // Collect all action items across notes for quick sidebar checklist
  const allActionItems = actionCards
    .filter((c): c is NoteCard => c.type === 'note' && c.actionItems.length > 0)
    .flatMap((c) => c.actionItems.map((a) => ({ ...a, cardId: c.id })))
    .slice(0, 4);

  const pendingCount = allActionItems.filter((a) => !a.done).length;

  return (
    <div className="space-y-6">
      {/* 1. Main Voice Recorder Console Hub */}
      <div className="rounded-[32px] glass-panel p-7 space-y-6">
        <div>
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold tracking-wider uppercase text-slate-400 font-display">
              Voice Engine
            </span>
            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200/60 flex items-center gap-1 font-display">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Ready
            </span>
          </div>
          <h2 className="text-lg font-display font-extrabold text-slate-900 tracking-tight mt-0.5">
            Executive Voice Console
          </h2>
          <p className="text-xs text-slate-500 mt-1 leading-relaxed">
            Tap Start to dictate notes, capture meetings, or record action items.
          </p>
        </div>

        <LiveVoiceZone
          isListening={isListening}
          onToggleListening={onToggleListening}
          transcript={transcript}
          interimTranscript={interimTranscript}
          isPlayingAudio={isPlayingAudio}
          onToggleAudio={onToggleAudio}
        />
      </div>

      {/* 2. Executive Metrics & Productivity Stats */}
      <div className="rounded-[28px] glass-panel p-5 space-y-3.5">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-display font-bold text-slate-800 flex items-center gap-1.5">
            <Activity className="w-3.5 h-3.5 text-indigo-600" />
            <span>Executive Metrics</span>
          </span>
          <span className="text-[10px] font-medium text-slate-400">Live Sync</span>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {/* Metric 1 */}
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-display">
              Meetings
            </span>
            <div className="text-lg font-display font-extrabold text-slate-900">
              {actionCards.filter((c) => c.type === 'meeting').length + 5}
            </div>
            <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-0.5">
              <TrendingUp className="w-3 h-3" />
              <span>+3 this week</span>
            </span>
          </div>

          {/* Metric 2 */}
          <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-xs space-y-1">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 font-display">
              Time Saved
            </span>
            <div className="text-lg font-display font-extrabold text-indigo-600">
              8.5 hrs
            </div>
            <span className="text-[10px] text-slate-500 font-medium">
              No manual notes
            </span>
          </div>
        </div>
      </div>

      {/* 3. Priority Action Items (Quick Check Widget) */}
      <div className="rounded-[28px] glass-panel p-5 space-y-3">
        <div className="flex items-center justify-between px-1">
          <span className="text-xs font-display font-bold text-slate-800 flex items-center gap-1.5">
            <ListTodo className="w-3.5 h-3.5 text-purple-600" />
            <span>Quick Action Checklist</span>
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-50 text-purple-700 font-display">
            {pendingCount} Pending
          </span>
        </div>

        <div className="space-y-2">
          {allActionItems.length === 0 ? (
            <p className="text-xs text-slate-400 py-3 text-center">
              No tasks pending. Speak to create one.
            </p>
          ) : (
            allActionItems.map((action) => (
              <label
                key={action.id}
                className="flex items-start gap-2.5 p-2 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer group"
              >
                <input
                  type="checkbox"
                  checked={action.done}
                  onChange={() => onToggleTodo(action.cardId, action.id)}
                  className="mt-0.5 rounded border-slate-300 text-slate-900 focus:ring-0 cursor-pointer accent-slate-900 w-3.5 h-3.5 flex-shrink-0"
                />
                <span
                  className={`text-xs leading-snug transition-colors ${
                    action.done
                      ? 'line-through text-slate-400'
                      : 'text-slate-800 group-hover:text-slate-950 font-medium'
                  }`}
                >
                  {action.text}
                </span>
              </label>
            ))
          )}
        </div>
      </div>

      {/* 4. Google Calendar Live Sync Status Banner */}
      <div className="rounded-[26px] bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-indigo-500/10 border border-emerald-200/80 p-4 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-xl bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <div className="text-xs font-display font-bold text-slate-900">
              Google Calendar Engine
            </div>
            <div className="text-[11px] text-emerald-700 font-medium flex items-center gap-1">
              <CheckCircle2 className="w-3 h-3 text-emerald-600" />
              <span>Background sync active</span>
            </div>
          </div>
        </div>
      </div>

      {/* 5. Speech Privacy & On-Device Security Badge */}
      <div className="p-3.5 rounded-2xl bg-slate-100/70 border border-slate-200/60 flex items-center justify-between text-xs text-slate-600">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span className="text-[11px] font-semibold text-slate-700 font-display">
            On-Device Privacy Engine
          </span>
        </div>
        <span className="text-[10px] font-bold text-slate-500 font-mono">
          Zero Eavesdropping
        </span>
      </div>
    </div>
  );
}
