import { useState, type ReactNode } from 'react';
import {
  ShieldCheck,
  Smartphone,
  Zap,
  Calendar,
  Volume2,
  ArrowRight,
  Sparkles,
  ListTodo,
  Radio,
  Play,
  Pause,
  Sliders,
  Check,
} from 'lucide-react';

interface DetailsViewProps {
  onGoToHome: () => void;
}

interface SuperpowerItem {
  icon: ReactNode;
  badge: string;
  title: string;
  tagline?: string;
  desc: string;
  accent: string;
  dot: string;
}

export default function DetailsView({ onGoToHome }: DetailsViewProps) {
  const [privacyToggled, setPrivacyToggled] = useState(true);
  const [isPlayingDemo, setIsPlayingDemo] = useState(false);

  const handlePlayVoiceDemo = () => {
    if ('speechSynthesis' in window) {
      if (isPlayingDemo) {
        window.speechSynthesis.cancel();
        setIsPlayingDemo(false);
        return;
      }
      window.speechSynthesis.cancel();
      const text =
        'Good day, Executive. Solo Flow has captured your 45-minute roadmap sync. Three key action items have been generated and synced with your Google Calendar.';
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.05;
      utterance.onstart = () => setIsPlayingDemo(true);
      utterance.onend = () => setIsPlayingDemo(false);
      utterance.onerror = () => setIsPlayingDemo(false);
      window.speechSynthesis.speak(utterance);
    }
  };

  const superpowers: SuperpowerItem[] = [
    {
      icon: <ShieldCheck className="w-5 h-5 text-emerald-600" />,
      badge: 'Zero Surveillance',
      title: '100% User-Controlled Privacy',
      tagline: 'Safe for confidential boardroom talks',
      desc: 'Unlike always-on AI pendants that record continuously, Solo Flow only captures audio when you tap Start. Zero background spying, zero leaks.',
      accent: 'border-emerald-200/80 bg-emerald-50/50 text-emerald-800',
      dot: 'bg-emerald-500',
    },
    {
      icon: <Smartphone className="w-5 h-5 text-slate-900" />,
      badge: 'In Your Pocket',
      title: 'Zero Hardware To Wear',
      tagline: 'Runs right on your existing smartphone',
      desc: 'Save ₹15,000+ on smart lockets or pendants. Solo Flow is a Progressive Web App that works instantly with zero app-store downloads.',
      accent: 'border-slate-200/80 bg-slate-50/80 text-slate-900',
      dot: 'bg-slate-900',
    },
    {
      icon: <Radio className="w-5 h-5 text-rose-500" />,
      badge: 'Zero-Bot Capture',
      title: 'In-Person & Online Meetings',
      desc: 'Put your phone on the meeting table or next to laptop speakers. Seamlessly captures spoken agreements without any annoying virtual bot joining.',
      accent: 'border-rose-200/80 bg-rose-50/50 text-rose-800',
      dot: 'bg-rose-500',
    },
    {
      icon: <Zap className="w-5 h-5 text-indigo-600" />,
      badge: 'Instant Synthesis',
      title: 'Autonomous Executive Briefs',
      desc: 'Tap Stop and watch hours of conversation condense into clean bullet points, key decisions, and strategic highlights within seconds.',
      accent: 'border-indigo-200/80 bg-indigo-50/50 text-indigo-800',
      dot: 'bg-indigo-500',
    },
    {
      icon: <ListTodo className="w-5 h-5 text-purple-600" />,
      badge: 'Auto Commitments',
      title: 'Interactive Action Checklists',
      desc: 'Automatically extracts who promised what, formatting tasks into satisfying tap-to-complete checkboxes so nothing gets missed.',
      accent: 'border-purple-200/80 bg-purple-50/50 text-purple-800',
      dot: 'bg-purple-500',
    },
    {
      icon: <Calendar className="w-5 h-5 text-blue-600" />,
      badge: 'Google Calendar',
      title: 'Automated Calendar Sync',
      desc: "Mention any date or deadline ('Let's review this Friday at 3 PM') and Solo Flow formats the calendar event ready for Google Calendar sync.",
      accent: 'border-blue-200/80 bg-blue-50/50 text-blue-800',
      dot: 'bg-blue-500',
    },
  ];

  return (
    <div className="space-y-6 pb-28 animate-fadeIn max-w-2xl mx-auto">
      {/* Hero Welcome Banner */}
      <div className="relative overflow-hidden rounded-[32px] bg-gradient-to-br from-slate-950 via-zinc-900 to-slate-950 text-white p-7 shadow-xl shadow-slate-950/10 border border-white/10">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 rounded-full bg-gradient-to-bl from-indigo-500/20 to-purple-500/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-indigo-300 text-xs font-semibold backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
            <span className="font-display">The Executive Second Brain</span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-display font-extrabold tracking-tight text-white leading-tight">
            Designed for Speed, Privacy & Pure Focus
          </h1>

          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl">
            Solo Flow replaces cluttered apps and intrusive wearable pendants with a private, on-demand executive voice assistant that lives in your pocket.
          </p>

          <div className="pt-2 flex items-center gap-3">
            <button
              onClick={onGoToHome}
              className="px-5 py-2.5 rounded-full bg-white text-slate-950 text-xs font-display font-bold hover:bg-slate-100 transition-all flex items-center gap-2 shadow-sm active:scale-95"
            >
              <span>Launch Voice Console</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <span className="text-xs text-slate-400 font-medium hidden sm:inline">
              100% On-Device Privacy Guaranteed
            </span>
          </div>
        </div>
      </div>

      {/* Interactive Playground Widget */}
      <div className="rounded-[30px] glass-panel p-6 space-y-4 border border-slate-200/80 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-2xl bg-indigo-50 border border-indigo-100 flex items-center justify-center text-indigo-600">
              <Sliders className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-display font-bold text-slate-900">
                Interactive System Demo
              </h3>
              <p className="text-xs text-slate-500">Experience Solo Flow&apos;s core intelligence</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full bg-indigo-50 text-[10px] font-bold text-indigo-700 uppercase tracking-wide font-display">
            Live Test
          </span>
        </div>

        {/* Demo 1: Privacy Engine Toggle */}
        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/60 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-slate-900 font-display flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span>Voice Privacy Shield</span>
            </span>
            <p className="text-[11px] text-slate-600">
              {privacyToggled
                ? 'Active: Microphone triggers ONLY when you press Start.'
                : 'Simulation: Passive recording disabled.'}
            </p>
          </div>

          <button
            onClick={() => setPrivacyToggled(!privacyToggled)}
            className={`px-3 py-1.5 rounded-full text-xs font-display font-bold transition-all shadow-xs flex items-center gap-1.5 ${
              privacyToggled
                ? 'bg-emerald-600 text-white'
                : 'bg-slate-200 text-slate-700'
            }`}
          >
            <Check className="w-3.5 h-3.5" />
            <span>{privacyToggled ? 'Protected' : 'Toggle'}</span>
          </button>
        </div>

        {/* Demo 2: Executive Voice Synthesis */}
        <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/60 flex items-center justify-between gap-4">
          <div className="space-y-0.5">
            <span className="text-xs font-bold text-slate-900 font-display flex items-center gap-1.5">
              <Volume2 className="w-4 h-4 text-purple-600" />
              <span>Audio Synthesis Preview</span>
            </span>
            <p className="text-[11px] text-slate-600">
              Listen to how Solo Flow speaks meeting briefs hands-free.
            </p>
          </div>

          <button
            onClick={handlePlayVoiceDemo}
            className={`px-3.5 py-1.5 rounded-full text-xs font-display font-bold transition-all shadow-xs flex items-center gap-1.5 ${
              isPlayingDemo
                ? 'bg-purple-600 text-white animate-pulse'
                : 'bg-slate-900 hover:bg-slate-800 text-white'
            }`}
          >
            {isPlayingDemo ? (
              <>
                <Pause className="w-3.5 h-3.5 fill-current" />
                <span>Pause</span>
              </>
            ) : (
              <>
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                <span>Play Sample</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Superpowers Grid */}
      <div className="space-y-3">
        <div className="px-1 flex items-center justify-between">
          <h2 className="text-xs font-display font-bold uppercase tracking-wider text-slate-600">
            Full Capability Architecture ({superpowers.length})
          </h2>
          <span className="text-[11px] text-slate-600 font-medium">All systems online</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          {superpowers.map((p, idx) => (
            <div
              key={idx}
              className="group rounded-[26px] bg-white border border-slate-200/80 hover:border-slate-300 p-5 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.03)] hover:shadow-[0_12px_32px_-6px_rgba(0,0,0,0.06)] transition-all duration-300 flex flex-col justify-between space-y-3"
            >
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-2xl bg-slate-50 border border-slate-100 flex items-center justify-center group-hover:scale-105 transition-transform">
                    {p.icon}
                  </div>
                  <span className={`text-[10px] font-display font-bold px-2.5 py-0.5 rounded-full border ${p.accent}`}>
                    {p.badge}
                  </span>
                </div>

                <h3 className="text-sm sm:text-base font-display font-bold text-slate-900 leading-snug group-hover:text-indigo-950 transition-colors">
                  {p.title}
                </h3>

                <p className="text-xs sm:text-[13px] text-slate-600 leading-relaxed">
                  {p.desc}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100 flex items-center gap-1.5 text-[11px] text-slate-600 font-medium">
                <span className={`w-1.5 h-1.5 rounded-full ${p.dot}`} />
                <span>Executive Ready</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom CTA Card */}
      <div className="rounded-[30px] glass-panel p-6 flex items-center justify-between gap-4 border border-slate-200/80">
        <div>
          <h4 className="text-sm font-display font-bold text-slate-900">
            Have a meeting to capture right now?
          </h4>
          <p className="text-xs text-slate-500 mt-0.5">
            Tap Start and let Solo Flow organize everything seamlessly.
          </p>
        </div>
        <button
          onClick={onGoToHome}
          className="px-4 py-2.5 rounded-full bg-slate-900 text-white text-xs font-display font-bold hover:bg-slate-800 transition-all active:scale-95 flex items-center gap-1.5 flex-shrink-0 shadow-md"
        >
          <span>Open Hub</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}
