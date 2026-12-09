import { X, Play, Pause, Trash2, Calendar, FileText } from 'lucide-react';
import type { HistoryLog } from '../types';

interface HistoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  historyLogs: HistoryLog[];
  onPlayHistoryItem: (log: HistoryLog) => void;
  onClearHistory: () => void;
  playingAudioId: string | null;
}

export default function HistoryModal({
  isOpen,
  onClose,
  historyLogs,
  onPlayHistoryItem,
  onClearHistory,
  playingAudioId,
}: HistoryModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-md">
      <div className="relative w-full max-w-sm max-h-[80vh] rounded-3xl bg-zinc-900 border border-white/10 p-5 shadow-2xl flex flex-col space-y-3">
        {/* Header */}
        <div className="flex items-center justify-between pb-2 border-b border-white/5">
          <div>
            <h3 className="text-sm font-semibold text-white">Voice History</h3>
            <p className="text-[11px] text-zinc-400">Past transcripts &amp; commands</p>
          </div>
          <button
            onClick={onClose}
            className="w-7 h-7 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto space-y-2 pr-1">
          {historyLogs.length === 0 ? (
            <p className="text-xs text-zinc-500 text-center py-8">No history yet.</p>
          ) : (
            historyLogs.map((log) => {
              const isPlaying = playingAudioId === log.id;
              return (
                <div
                  key={log.id}
                  className="rounded-xl bg-white/[0.02] border border-white/5 p-3 flex items-start justify-between gap-2"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-1.5 text-[10px] text-zinc-400">
                      {log.type === 'meeting' ? (
                        <Calendar className="w-3 h-3 text-indigo-400" />
                      ) : (
                        <FileText className="w-3 h-3 text-purple-400" />
                      )}
                      <span className="capitalize">{log.type}</span>
                      <span>•</span>
                      <span>{log.timestamp}</span>
                    </div>
                    <p className="text-xs text-zinc-200 line-clamp-2">&quot;{log.text}&quot;</p>
                  </div>

                  <button
                    onClick={() => onPlayHistoryItem(log)}
                    className={`w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                      isPlaying
                        ? 'bg-indigo-600 text-white'
                        : 'text-zinc-400 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {isPlaying ? (
                      <Pause className="w-3 h-3 fill-current" />
                    ) : (
                      <Play className="w-3 h-3 ml-0.5 fill-current" />
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Clear */}
        {historyLogs.length > 0 && (
          <div className="pt-2 border-t border-white/5 flex justify-end">
            <button
              onClick={onClearHistory}
              className="text-xs text-zinc-500 hover:text-rose-400 flex items-center gap-1 transition-colors"
            >
              <Trash2 className="w-3 h-3" />
              <span>Clear</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
