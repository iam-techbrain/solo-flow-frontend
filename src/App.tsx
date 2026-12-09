import { useState, useEffect, useRef } from 'react';
import TopBar from './components/TopBar';
import LiveVoiceZone from './components/LiveVoiceZone';
import ActionCardsFeed from './components/ActionCardsFeed';
import BottomThumbDock from './components/BottomThumbDock';
import SettingsView from './components/SettingsView';
import DetailsView from './components/DetailsView';
import DesktopLeftSidebar from './components/DesktopLeftSidebar';
import InstallModal from './components/InstallModal';
import { FileText, Sparkles, Settings } from 'lucide-react';
import type {
  ActionCard,
  ActiveView,
  BeforeInstallPromptEvent,
  DesktopRightTab,
  SpeechRecognitionEventLike,
  SpeechRecognitionInstance,
  VoiceStatus,
} from './types';

export default function App() {
  const [status, setStatus] = useState<VoiceStatus>('ready');
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [interimTranscript, setInterimTranscript] = useState('');
  const [activeView, setActiveView] = useState<ActiveView>('home');
  const [desktopRightTab, setDesktopRightTab] = useState<DesktopRightTab>('notes');
  const [isDesktopExpanded, setIsDesktopExpanded] = useState(false);
  const [isInstallOpen, setIsInstallOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [activePlayingId, setActivePlayingId] = useState<string | null>(null);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const speechSynthRef = useRef<SpeechSynthesis | null>(
    typeof window !== 'undefined' ? window.speechSynthesis || null : null
  );

  // Detect standalone display mode and capture PWA beforeinstallprompt
  useEffect(() => {
    if (
      window.matchMedia('(display-mode: standalone)').matches ||
      window.navigator.standalone === true
    ) {
      setIsInstalled(true);
    }

    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    window.addEventListener('appinstalled', handleAppInstalled);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
      window.removeEventListener('appinstalled', handleAppInstalled);
    };
  }, []);

  const handleNativeInstall = async () => {
    if (!deferredPrompt) {
      setIsInstallOpen(true);
      return;
    }
    try {
      await deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice && choice.outcome === 'accepted') {
        setIsInstalled(true);
      }
      setDeferredPrompt(null);
    } catch (err) {
      console.warn('Install error:', err);
      setIsInstallOpen(true);
    }
  };

  // Saved Action Cards / Notes
  const [actionCards, setActionCards] = useState<ActionCard[]>([
    {
      id: 'card-1',
      type: 'meeting',
      title: 'Q4 Product Roadmap Sync',
      dateTime: 'Tomorrow • 10:00 AM - 10:45 AM',
      attendees: ['Sarah Jenkins (VP Prod)', 'David Lee (CTO)'],
      syncedGCal: true,
      timestamp: 'Today, 10:15 AM',
    },
    {
      id: 'card-2',
      type: 'note',
      title: 'APAC Expansion Strategy',
      summary: [
        'Enterprise demand surged 34% across regional hubs.',
        'Target launch scheduled for early Q1.',
      ],
      actionItems: [
        { id: 'act-1', text: 'Confirm data compliance policy with legal', done: true },
        { id: 'act-2', text: 'Review APAC Managing Director hire budget', done: false },
      ],
      timestamp: 'Yesterday, 4:30 PM',
    },
  ]);

  // Speech Recognition Setup
  useEffect(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = true;
      recognition.interimResults = true;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
        setStatus('listening');
      };

      recognition.onresult = (event: SpeechRecognitionEventLike) => {
        let interim = '';
        let final = '';

        for (let i = event.resultIndex; i < event.results.length; i++) {
          const item = event.results[i];
          if (item.isFinal) {
            final += item[0].transcript;
          } else {
            interim += item[0].transcript;
          }
        }

        if (final) {
          setTranscript((prev) => (prev ? `${prev} ${final}` : final));
        }
        setInterimTranscript(interim);
      };

      recognition.onerror = () => {
        setIsListening(false);
        setStatus('ready');
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  // Audio Playback
  const stopAudio = () => {
    if (speechSynthRef.current) {
      speechSynthRef.current.cancel();
    }
    setIsPlayingAudio(false);
    setActivePlayingId(null);
  };

  const speakText = (text: string, id = 'global') => {
    if (!speechSynthRef.current) return;

    if (isPlayingAudio && activePlayingId === id) {
      stopAudio();
      return;
    }

    speechSynthRef.current.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.rate = 1.05;

    utterance.onstart = () => {
      setIsPlayingAudio(true);
      setActivePlayingId(id);
    };

    utterance.onend = () => {
      setIsPlayingAudio(false);
      setActivePlayingId(null);
    };

    utterance.onerror = () => {
      setIsPlayingAudio(false);
      setActivePlayingId(null);
    };

    speechSynthRef.current.speak(utterance);
  };

  const handleToggleGlobalAudio = () => {
    if (isPlayingAudio) {
      stopAudio();
    } else {
      const text = transcript || 'Solo Flow voice assistant is ready.';
      speakText(text, 'global');
    }
  };

  const handlePlayItemAudio = (item: ActionCard) => {
    if (item.type === 'meeting') {
      speakText(
        `Meeting: ${item.title}. At ${item.dateTime}. Attendees: ${item.attendees.join(', ')}.`,
        item.id
      );
    } else {
      speakText(`Note: ${item.title}. Summary: ${item.summary.join('. ')}.`, item.id);
    }
  };

  // Toggle Listening: Start <-> Stop
  const handleToggleListening = () => {
    if (isPlayingAudio) stopAudio();

    if (isListening) {
      // STOP
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // ignore stop error
        }
      }
      setIsListening(false);
      processVoiceInput(transcript || interimTranscript);
    } else {
      // START
      setTranscript('');
      setInterimTranscript('');

      if (recognitionRef.current) {
        try {
          recognitionRef.current.start();
        } catch {
          simulateVoiceCapture();
        }
      } else {
        simulateVoiceCapture();
      }
    }
  };

  const simulateVoiceCapture = () => {
    setIsListening(true);
    setStatus('listening');
    setInterimTranscript('Listening...');

    const sample = 'Schedule design review tomorrow at 3 PM';
    setTimeout(() => {
      setTranscript(sample);
      setInterimTranscript('');
      setIsListening(false);
      processVoiceInput(sample);
    }, 2400);
  };

  // Process Voice -> Add to Notes
  const processVoiceInput = (rawText: string) => {
    const text = rawText.trim();
    if (!text) {
      setStatus('ready');
      return;
    }

    setStatus('organizing');

    setTimeout(() => {
      const lower = text.toLowerCase();
      const isMeeting =
        lower.includes('schedule') ||
        lower.includes('meeting') ||
        lower.includes('call') ||
        lower.includes('sync');

      let newCard: ActionCard;

      if (isMeeting) {
        newCard = {
          id: `card-${Date.now()}`,
          type: 'meeting',
          title: text.length > 45 ? `${text.slice(0, 42)}...` : text,
          dateTime: 'Thursday • 3:00 PM - 3:30 PM',
          attendees: ['Executive Team', 'Organizer'],
          syncedGCal: true,
          timestamp: 'Just now',
        };
      } else {
        newCard = {
          id: `card-${Date.now()}`,
          type: 'note',
          title: text.length > 36 ? `${text.slice(0, 34)}...` : text,
          summary: [text],
          actionItems: [
            { id: `act-${Date.now()}-1`, text: 'Follow up on discussion items', done: false },
          ],
          timestamp: 'Just now',
        };
      }

      setActionCards((prev) => [newCard, ...prev]);
      setStatus('ready');
      if (!isDesktopExpanded) {
        setActiveView('notes');
      } else {
        setDesktopRightTab('notes');
      }
    }, 700);
  };

  const handleToggleTodo = (cardId: string, actionId: string) => {
    setActionCards((prev) =>
      prev.map((card) => {
        if (card.id !== cardId || card.type !== 'note') return card;
        return {
          ...card,
          actionItems: card.actionItems.map((item) =>
            item.id === actionId ? { ...item, done: !item.done } : item
          ),
        };
      })
    );
  };

  const handleDeleteItem = (id: string) => {
    setActionCards((prev) => prev.filter((card) => card.id !== id));
    if (activePlayingId === id) stopAudio();
  };

  return (
    <div className="relative min-h-screen bg-[#F8F9FB] text-slate-900 flex flex-col justify-between selection:bg-slate-900 selection:text-white overflow-x-hidden">
      {/* Subtle Atmospheric Light Orbs in Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-gradient-to-tr from-indigo-200/30 to-purple-200/20 blur-[100px]" />
        <div className="absolute top-1/2 -right-32 w-96 h-96 rounded-full bg-gradient-to-bl from-cyan-200/25 to-indigo-200/15 blur-[120px]" />
      </div>

      <div className="relative z-10 flex flex-col flex-1">
        {/* 1. Top Bar */}
        <TopBar
          status={status}
          onOpenInstall={() => setIsInstallOpen(true)}
          onNativeInstall={handleNativeInstall}
          isDesktopExpanded={isDesktopExpanded}
          onToggleDesktopExpanded={() => setIsDesktopExpanded(!isDesktopExpanded)}
          isInstalled={isInstalled}
          deferredPrompt={deferredPrompt}
        />

        {/* 2. Main Content Area */}
        {isDesktopExpanded ? (
          /* DESKTOP EXPANDED DASHBOARD VIEW (Two-Column Executive Workspace) */
          <main className="flex-1 w-full max-w-6xl mx-auto px-6 py-8">
            <div className="grid grid-cols-12 gap-8 items-start">
              {/* Left Column: Voice Console & Executive Control Center */}
              <div className="col-span-12 md:col-span-5 sticky top-24">
                <DesktopLeftSidebar
                  isListening={isListening}
                  onToggleListening={handleToggleListening}
                  transcript={transcript}
                  interimTranscript={interimTranscript}
                  isPlayingAudio={isPlayingAudio}
                  onToggleAudio={handleToggleGlobalAudio}
                  actionCards={actionCards}
                  onToggleTodo={handleToggleTodo}
                />
              </div>

              {/* Right Column: Multi-Tab Workspace (Notes / Details / Settings) */}
              <div className="col-span-12 md:col-span-7 space-y-5">
                {/* Desktop Workspace Navigation Tabs */}
                <div className="flex items-center gap-1.5 p-1.5 rounded-2xl bg-slate-200/60 border border-slate-300/40 w-fit backdrop-blur-md">
                  <button
                    onClick={() => setDesktopRightTab('notes')}
                    className={`px-4 py-2 rounded-xl text-xs font-display font-bold flex items-center gap-2 transition-all ${
                      desktopRightTab === 'notes'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <FileText className="w-4 h-4" />
                    <span>Notes & Meetings ({actionCards.length})</span>
                  </button>

                  <button
                    onClick={() => setDesktopRightTab('details')}
                    className={`px-4 py-2 rounded-xl text-xs font-display font-bold flex items-center gap-2 transition-all ${
                      desktopRightTab === 'details'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Sparkles className="w-4 h-4 text-indigo-500" />
                    <span>Superpowers</span>
                  </button>

                  <button
                    onClick={() => setDesktopRightTab('settings')}
                    className={`px-4 py-2 rounded-xl text-xs font-display font-bold flex items-center gap-2 transition-all ${
                      desktopRightTab === 'settings'
                        ? 'bg-white text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    <Settings className="w-4 h-4" />
                    <span>Settings</span>
                  </button>
                </div>

                {/* Desktop Right Tab Content */}
                {desktopRightTab === 'notes' && (
                  <ActionCardsFeed
                    items={actionCards}
                    onToggleTodo={handleToggleTodo}
                    onDeleteItem={handleDeleteItem}
                    onPlayItemAudio={handlePlayItemAudio}
                    activePlayingId={activePlayingId}
                    onStartRecording={handleToggleListening}
                  />
                )}

                {desktopRightTab === 'details' && (
                  <DetailsView onGoToHome={() => {}} />
                )}

                {desktopRightTab === 'settings' && (
                  <SettingsView
                    onBack={() => setDesktopRightTab('notes')}
                    onClearNotes={() => setActionCards([])}
                    notesCount={actionCards.length}
                  />
                )}
              </div>
            </div>
          </main>
        ) : (
          /* MOBILE VIEW (Single Column App Experience) */
          <div className="flex flex-col flex-1 w-full max-w-md mx-auto">
            <main className={`flex-1 px-5 py-4 flex flex-col ${activeView === 'home' ? 'justify-center pb-24' : ''}`}>
              {/* HOME VIEW */}
              {activeView === 'home' && (
                <div className="w-full flex-1 flex flex-col justify-center items-center">
                  <LiveVoiceZone
                    isListening={isListening}
                    onToggleListening={handleToggleListening}
                    transcript={transcript}
                    interimTranscript={interimTranscript}
                    isPlayingAudio={isPlayingAudio}
                    onToggleAudio={handleToggleGlobalAudio}
                  />
                </div>
              )}

              {/* NOTES VIEW */}
              {activeView === 'notes' && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between px-1">
                    <button
                      onClick={() => setActiveView('home')}
                      className="text-xs font-display font-semibold text-slate-600 hover:text-slate-900 flex items-center gap-1.5 transition-colors"
                    >
                      ← Back to Home
                    </button>
                  </div>

                  <ActionCardsFeed
                    items={actionCards}
                    onToggleTodo={handleToggleTodo}
                    onDeleteItem={handleDeleteItem}
                    onPlayItemAudio={handlePlayItemAudio}
                    activePlayingId={activePlayingId}
                    onStartRecording={() => {
                      setActiveView('home');
                      handleToggleListening();
                    }}
                  />
                </div>
              )}

              {/* DETAILS VIEW */}
              {activeView === 'details' && (
                <DetailsView onGoToHome={() => setActiveView('home')} />
              )}

              {/* SETTINGS VIEW */}
              {activeView === 'settings' && (
                <SettingsView
                  onBack={() => setActiveView('home')}
                  onClearNotes={() => setActionCards([])}
                  notesCount={actionCards.length}
                />
              )}
            </main>

            {/* Bottom Thumb Dock (Only in Mobile Frame) */}
            <BottomThumbDock
              activeView={activeView}
              onSelectView={setActiveView}
              notesCount={actionCards.length}
            />
          </div>
        )}
      </div>

      {/* Install Modal */}
      <InstallModal
        isOpen={isInstallOpen}
        onClose={() => setIsInstallOpen(false)}
        deferredPrompt={deferredPrompt}
        onNativeInstall={handleNativeInstall}
        isInstalled={isInstalled}
      />
    </div>
  );
}
