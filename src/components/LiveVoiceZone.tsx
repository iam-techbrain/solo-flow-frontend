import { useEffect, useState } from 'react';
import { Mic, Square, Play, Pause } from 'lucide-react';

interface LiveVoiceZoneProps {
  isListening: boolean;
  onToggleListening: () => void;
  transcript: string;
  interimTranscript: string;
  isPlayingAudio: boolean;
  onToggleAudio: () => void;
}

export default function LiveVoiceZone({
  isListening,
  onToggleListening,
  transcript,
  interimTranscript,
  isPlayingAudio,
  onToggleAudio,
}: LiveVoiceZoneProps) {
  const bars = [16, 32, 54, 76, 44, 66, 36, 82, 58, 42, 70, 28];
  const [greeting, setGreeting] = useState('Voice Engine Primed');

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) setGreeting('Good Morning • Ready to Capture');
    else if (hour < 17) setGreeting('Good Afternoon • Voice Ready');
    else setGreeting('Good Evening • System Primed');
  }, []);

  // Play subtle executive chime using Web Audio API
  const playHapticTone = (type: 'start' | 'stop') => {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      if (type === 'start') {
        osc.frequency.setValueAtTime(520, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(880, ctx.currentTime + 0.12);
      } else {
        osc.frequency.setValueAtTime(740, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(440, ctx.currentTime + 0.12);
      }

      gain.gain.setValueAtTime(0.08, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.14);

      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.15);
    } catch {
      // AudioContext fallback
    }
  };

  const handleButtonClick = () => {
    playHapticTone(isListening ? 'stop' : 'start');
    onToggleListening();
  };

  return (
    <div className="w-full flex flex-col items-center justify-center my-auto relative">
      {/* Dynamic System Status Beacon */}
      <div className="mb-4 inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/90 border border-slate-200/80 shadow-xs backdrop-blur-md transition-all">
        <span
          className={`w-2 h-2 rounded-full ${
            isListening ? 'bg-rose-500 animate-ping' : 'bg-emerald-500 shadow-[0_0_8px_#10b981]'
          }`}
        />
        <span className="text-[11px] font-display font-bold text-slate-700 tracking-tight">
          {isListening ? 'Live Recording Active' : greeting}
        </span>
      </div>

      {/* Atmospheric Ambient Glow behind the Voice Hub */}
      <div
        className={`absolute -inset-6 rounded-[44px] transition-all duration-700 pointer-events-none filter blur-2xl opacity-60 ${
          isListening
            ? 'bg-gradient-to-tr from-rose-500/25 via-purple-500/20 to-indigo-500/25 scale-105'
            : 'bg-gradient-to-tr from-indigo-500/10 via-purple-500/8 to-cyan-500/10'
        }`}
      />

      {/* Main Luxury Glass Voice Capsule */}
      <div className="relative w-full max-w-xs sm:max-w-sm rounded-[34px] glass-panel p-8 sm:p-9 flex flex-col items-center text-center space-y-7 transition-all duration-500">
        {/* Animated Sonic Equalizer / Microphone Emblem */}
        {isListening ? (
          <div className="relative flex flex-col items-center justify-center">
            {/* Concentric Sonic Rings */}
            <div className="absolute w-24 h-24 rounded-full bg-rose-500/10 animate-ping opacity-60 pointer-events-none" />
            <div className="absolute w-28 h-28 rounded-full border border-rose-500/20 animate-pulse pointer-events-none" />

            <div className="flex items-center justify-center gap-1.5 h-16 w-full px-4 relative z-10">
              {bars.map((h, i) => (
                <div
                  key={i}
                  className="w-1.5 bg-gradient-to-t from-rose-500 via-fuchsia-500 to-indigo-500 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.4)]"
                  style={{
                    height: `${h}%`,
                    animation: 'lightWave 0.7s ease-in-out infinite alternate',
                    animationDelay: `${i * 0.05}s`,
                  }}
                />
              ))}
            </div>
            <span className="text-[10px] font-bold tracking-widest text-rose-500 uppercase mt-2 font-mono flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
              Recording In Progress
            </span>
          </div>
        ) : (
          <div className="relative group cursor-pointer" onClick={handleButtonClick}>
            <div className="absolute -inset-2.5 rounded-3xl bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 blur-md opacity-75 group-hover:opacity-100 transition-opacity" />
            <div className="relative w-16 h-16 rounded-[24px] bg-gradient-to-b from-white to-slate-50 border border-slate-200/80 shadow-[0_6px_20px_rgba(0,0,0,0.06)] flex items-center justify-center text-slate-900 group-hover:scale-105 transition-transform duration-300">
              <Mic className="w-7 h-7 text-slate-800" />
            </div>
          </div>
        )}

        {/* Prominent Start / Stop Executive Button */}
        <div>
          <button
            onClick={handleButtonClick}
            aria-label={isListening ? 'Stop recording' : 'Start recording'}
            className={`group relative px-10 py-4 rounded-full font-bold text-sm tracking-wide transition-all duration-300 active:scale-95 flex items-center gap-2.5 overflow-hidden shadow-xl ${
              isListening
                ? 'bg-gradient-to-r from-rose-500 to-rose-600 text-white shadow-rose-500/30 ring-4 ring-rose-100'
                : 'bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 hover:from-slate-800 hover:to-slate-900 text-white shadow-slate-900/25 border border-white/10'
            }`}
          >
            {/* Subtle button sheen */}
            <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700" />

            {isListening ? (
              <>
                <Square className="w-4 h-4 fill-current text-white" />
                <span className="font-display font-semibold">Stop Recording</span>
              </>
            ) : (
              <>
                <Mic className="w-4 h-4 fill-current text-indigo-300" />
                <span className="font-display font-semibold">Start Dictation</span>
              </>
            )}
          </button>
        </div>

        {/* Real-time transcript display */}
        {(transcript || interimTranscript) && (
          <div className="w-full pt-1 flex flex-col items-center space-y-3 animate-fadeIn">
            <div className="w-full p-4 rounded-2xl bg-slate-50/90 border border-slate-200/70 shadow-inner">
              <p className="text-xs sm:text-sm font-medium text-slate-800 leading-relaxed font-sans">
                "{transcript}
                {interimTranscript && (
                  <span className="text-indigo-600 font-semibold italic"> {interimTranscript}</span>
                )}"
              </p>
            </div>

            {transcript && !isListening && (
              <button
                onClick={onToggleAudio}
                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold shadow-sm transition-all active:scale-95 font-display"
              >
                {isPlayingAudio ? (
                  <>
                    <Pause className="w-3.5 h-3.5 fill-current" />
                    <span>Pause Audio</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Listen Back</span>
                  </>
                )}
              </button>
            )}
          </div>
        )}
      </div>

      <style>{`
        @keyframes lightWave {
          0% { height: 18%; }
          100% { height: 96%; }
        }
      `}</style>
    </div>
  );
}
