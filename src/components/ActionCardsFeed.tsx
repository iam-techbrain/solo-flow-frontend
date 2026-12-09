import { useState } from 'react';
import {
  Calendar,
  Clock,
  CheckCircle2,
  Copy,
  Trash2,
  Play,
  Pause,
  Check,
  FileText,
  Plus,
} from 'lucide-react';
import type { ActionCard, NoteCard } from '../types';

interface ActionCardsFeedProps {
  items: ActionCard[];
  onToggleTodo: (cardId: string, actionId: string) => void;
  onDeleteItem: (id: string) => void;
  onPlayItemAudio: (item: ActionCard) => void;
  activePlayingId: string | null;
  onStartRecording: () => void;
}

export default function ActionCardsFeed({
  items,
  onToggleTodo,
  onDeleteItem,
  onPlayItemAudio,
  activePlayingId,
  onStartRecording,
}: ActionCardsFeedProps) {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopyNote = (item: NoteCard) => {
    const textToCopy = `${item.title}\n\n${item.summary ? item.summary.map((s) => `• ${s}`).join('\n') : ''}\n\nAction Items:\n${item.actionItems ? item.actionItems.map((a) => `[${a.done ? 'x' : ' '}] ${a.text}`).join('\n') : ''}`;
    navigator.clipboard.writeText(textToCopy);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  if (items.length === 0) {
    return (
      <div className="py-16 text-center rounded-[32px] glass-panel p-8">
        <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-slate-100 to-slate-200 flex items-center justify-center mx-auto mb-3.5 text-slate-500 shadow-inner">
          <FileText className="w-6 h-6" />
        </div>
        <h3 className="text-base font-display font-bold text-slate-800">No notes captured yet</h3>
        <p className="text-xs text-slate-500 max-w-xs mx-auto mt-1 mb-5 leading-relaxed">
          Tap the Start button below or in the Voice Hub to dictate your first meeting or note.
        </p>
        <button
          onClick={onStartRecording}
          className="px-5 py-2.5 rounded-full bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 transition-all inline-flex items-center gap-1.5 shadow-md shadow-slate-900/15 active:scale-95"
        >
          <Plus className="w-3.5 h-3.5" />
          <span>Start Recording</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-3.5 pb-28">
      <div className="flex items-center justify-between px-1.5">
        <h2 className="text-xs font-bold tracking-wider text-slate-500 uppercase font-display">
          Saved Notes ({items.length})
        </h2>
        <span className="text-[11px] text-emerald-600 font-bold flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
          Auto-Synced
        </span>
      </div>

      <div className="space-y-3">
        {items.map((item) => {
          const isPlaying = activePlayingId === item.id;

          if (item.type === 'meeting') {
            return (
              <div
                key={item.id}
                className="group rounded-[26px] bg-white border border-slate-200/80 hover:border-slate-300 p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_-6px_rgba(0,0,0,0.08)] transition-all duration-300"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3.5">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-50 to-indigo-100/60 border border-indigo-200/60 flex items-center justify-center flex-shrink-0 text-indigo-600 mt-0.5 shadow-xs">
                      <Calendar className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-sm sm:text-base font-display font-bold text-slate-900 leading-snug group-hover:text-indigo-950 transition-colors">
                        {item.title}
                      </h3>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
                        <Clock className="w-3.5 h-3.5 text-slate-400" />
                        <span className="font-medium">{item.dateTime}</span>
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 flex-shrink-0">
                    <button
                      onClick={() => onPlayItemAudio(item)}
                      title={isPlaying ? 'Pause' : 'Play Brief'}
                      className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                        isPlaying
                          ? 'bg-slate-950 text-white shadow-md'
                          : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                      }`}
                    >
                      {isPlaying ? (
                        <Pause className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
                      )}
                    </button>
                    <button
                      onClick={() => onDeleteItem(item.id)}
                      title="Delete"
                      className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Attendees */}
                {item.attendees && item.attendees.length > 0 && (
                  <div className="mt-3.5 text-xs text-slate-600 flex items-center gap-1.5 flex-wrap">
                    <span className="font-semibold text-slate-400 text-[11px] uppercase tracking-wider font-display">
                      With:
                    </span>
                    {item.attendees.map((att, idx) => (
                      <span
                        key={idx}
                        className="px-2.5 py-0.5 rounded-full bg-slate-100/90 text-slate-700 font-semibold text-[11px] border border-slate-200/50"
                      >
                        {att}
                      </span>
                    ))}
                  </div>
                )}

                {/* Badge Footer */}
                <div className="mt-3.5 pt-3 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
                  <span className="flex items-center gap-1.5 text-emerald-600 font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Google Calendar Synced
                  </span>
                  <span className="font-medium text-slate-400">{item.timestamp}</span>
                </div>
              </div>
            );
          }

          // Structured Note Card
          return (
            <div
              key={item.id}
              className="group rounded-[26px] bg-white border border-slate-200/80 hover:border-slate-300 p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_32px_-6px_rgba(0,0,0,0.08)] transition-all duration-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3.5">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-purple-50 to-purple-100/60 border border-purple-200/60 flex items-center justify-center flex-shrink-0 text-purple-600 mt-0.5 shadow-xs">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-sm sm:text-base font-display font-bold text-slate-900 leading-snug group-hover:text-purple-950 transition-colors">
                      {item.title}
                    </h3>
                    <span className="text-[11px] text-slate-400 font-medium">
                      {item.timestamp || 'Executive note'}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => onPlayItemAudio(item)}
                    title={isPlaying ? 'Pause' : 'Play Note'}
                    className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isPlaying
                        ? 'bg-slate-950 text-white shadow-md'
                        : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100'
                    }`}
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
                    )}
                  </button>
                  <button
                    onClick={() => handleCopyNote(item)}
                    title="Copy note"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors"
                  >
                    {copiedId === item.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    onClick={() => onDeleteItem(item.id)}
                    title="Delete"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-slate-400 hover:text-rose-600 hover:bg-rose-50 transition-colors"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Summary bullets */}
              {item.summary && item.summary.length > 0 && (
                <ul className="mt-3.5 space-y-1.5 pl-1">
                  {item.summary.map((point, idx) => (
                    <li
                      key={idx}
                      className="text-xs sm:text-[13px] text-slate-700 flex items-start gap-2.5 leading-relaxed"
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-purple-500 mt-2 flex-shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              )}

              {/* Action items checkboxes */}
              {item.actionItems && item.actionItems.length > 0 && (
                <div className="mt-3.5 pt-3 border-t border-slate-100 space-y-2">
                  {item.actionItems.map((action) => (
                    <label
                      key={action.id}
                      className="flex items-center gap-2.5 text-xs sm:text-[13px] text-slate-800 cursor-pointer select-none group/todo"
                    >
                      <input
                        type="checkbox"
                        checked={action.done}
                        onChange={() => onToggleTodo(item.id, action.id)}
                        className="rounded-md border-slate-300 text-slate-950 focus:ring-0 cursor-pointer accent-slate-950 w-4 h-4"
                      />
                      <span
                        className={`transition-colors ${
                          action.done ? 'line-through text-slate-400' : 'group-hover/todo:text-slate-950'
                        }`}
                      >
                        {action.text}
                      </span>
                    </label>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
