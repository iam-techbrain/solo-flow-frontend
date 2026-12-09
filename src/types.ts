export type VoiceStatus = 'ready' | 'listening' | 'organizing';

export type ActiveView = 'home' | 'notes' | 'details' | 'settings';

export type DesktopRightTab = 'notes' | 'details' | 'settings';

export interface ActionItem {
  id: string;
  text: string;
  done: boolean;
}

export interface MeetingCard {
  id: string;
  type: 'meeting';
  title: string;
  dateTime: string;
  attendees: string[];
  syncedGCal: boolean;
  timestamp: string;
}

export interface NoteCard {
  id: string;
  type: 'note';
  title: string;
  summary: string[];
  actionItems: ActionItem[];
  timestamp: string;
}

export type ActionCard = MeetingCard | NoteCard;

export interface HistoryLog {
  id: string;
  type: 'meeting' | 'note';
  text: string;
  timestamp: string;
}

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{
    outcome: 'accepted' | 'dismissed';
    platform: string;
  }>;
  prompt(): Promise<void>;
}

export interface SpeechRecognitionAlternativeLike {
  readonly transcript: string;
  readonly confidence: number;
}

export interface SpeechRecognitionResultLike {
  readonly isFinal: boolean;
  readonly length: number;
  [index: number]: SpeechRecognitionAlternativeLike;
}

export interface SpeechRecognitionResultListLike {
  readonly length: number;
  [index: number]: SpeechRecognitionResultLike;
}

export interface SpeechRecognitionEventLike extends Event {
  readonly resultIndex: number;
  readonly results: SpeechRecognitionResultListLike;
}

export interface SpeechRecognitionInstance extends EventTarget {
  continuous: boolean;
  interimResults: boolean;
  lang: string;
  onstart: ((this: SpeechRecognitionInstance, ev: Event) => void) | null;
  onresult: ((this: SpeechRecognitionInstance, ev: SpeechRecognitionEventLike) => void) | null;
  onerror: ((this: SpeechRecognitionInstance, ev: Event) => void) | null;
  onend: ((this: SpeechRecognitionInstance, ev: Event) => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

export type SpeechRecognitionConstructor = new () => SpeechRecognitionInstance;

declare global {
  interface Window {
    SpeechRecognition?: SpeechRecognitionConstructor;
    webkitSpeechRecognition?: SpeechRecognitionConstructor;
    webkitAudioContext?: typeof AudioContext;
    MSStream?: unknown;
  }

  interface Navigator {
    standalone?: boolean;
  }
}
