# Solo Flow — AI Executive Assistant & Mobile Second Brain

<p align="center">
  <img src="public/og-image.png" alt="Solo Flow Logo" width="380" />
</p>

<p align="center">
  <strong>The Private, Mobile-First Voice Assistant for Founders, Executives & Leaders.</strong>
</p>

<p align="center">
  <em>Zero hardware lockets. Zero passive eavesdropping. Instant background meeting automation.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19.3-61DAFB?style=flat-square&logo=react&logoColor=black" alt="React 19" />
  <img src="https://img.shields.io/badge/Vite-6.x-646CFF?style=flat-square&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-v4-38B2AC?style=flat-square&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/PWA-Installable-purple?style=flat-square&logo=pwa" alt="PWA Ready" />
  <img src="https://img.shields.io/badge/Web_Speech_API-On--Device-success?style=flat-square" alt="Web Speech API" />
  <img src="https://img.shields.io/badge/License-MIT-blue?style=flat-square" alt="MIT License" />
</p>

---

## 📌 Executive Overview

**Solo Flow** is a high-performance, mobile-first Progressive Web App (PWA) engineered to act as an executive's personal **Second Brain**. 

Unlike wearable AI lockets and smart pendants that demand expensive dedicated hardware (₹15,000+) and listen continuously to your private conversations, **Solo Flow lives directly on the smartphone you already carry**. It operates strictly on-demand: tap **Start** when entering a meeting or capturing a thought, and tap **Stop** when finished. 

In the background, Solo Flow’s AI engine automatically extracts **executive summaries**, builds **interactive action-item checklists**, and prepares **Google Calendar sync events**.

---

## ⚡ Core Philosophy: Why Solo Flow?

| Feature | 🔴 Hardware Wearables (e.g. AI Pendants) | 🟢 Solo Flow Mobile Second Brain |
| :--- | :--- | :--- |
| **Form Factor** | Requires wearing a 20g hardware necklace/pendant | **Runs on your phone** — always in your pocket |
| **Device Cost** | ₹10,000 to ₹20,000+ upfront hardware cost | **₹0 Hardware Cost** — zero extra gadgets to charge |
| **Privacy & Security** | 24/7 passive recording (severe confidentiality risk) | **100% User Control** — only listens when you hit Start |
| **Meeting Capture** | Heavy companion app syncing | **Instant In-Person & Online** — zero intrusive bots |
| **Action Items** | Basic unstructured transcripts | **Auto Action Items with interactive checkboxes** |
| **Calendar Sync** | Manual event creation | **Automated Google Calendar event preparation** |

---

## ✨ Key Features

### 🎙️ 1. Ultra-Low Latency Voice Dictation
- Powered by native browser **Web Speech Recognition** (`SpeechRecognition` / `webkitSpeechRecognition`).
- Real-time interim transcription display with fluid, animated equalizer waveforms.
- Built-in tactile audio haptic chimes using Web Audio API (ascending chime on Start, descending tone on Stop).

### 🛡️ 2. Total Privacy & On-Demand Control
- **Zero background listening:** The microphone is inactive until explicitly triggered.
- Safe for confidential boardroom strategy sessions, client meetings, and private negotiations.
- On-device speech processing with bank-grade local sandboxing.

### 📋 3. Autonomous Executive Synthesis
- Automatically converts rambling discussions into structured **Meeting Cards** and **Structured Note Cards**.
- Generates **Executive Summaries** with bulleted key decisions and milestones.
- Extracts deliverables into **Interactive Action Item Checklists** (tap to complete/uncomplete).

### 📅 4. Automated Google Calendar Sync
- Detects dates, times, and attendees from spoken context (e.g., *"Schedule roadmap sync with Sarah tomorrow at 10 AM"*).
- Prepares event payloads with Google Calendar sync verification tags.

### 🔊 5. Hands-Free Voice Playback (Text-to-Speech)
- High-definition speech synthesis readout for meeting briefs and notes.
- Listen to your notes hands-free while walking, driving, or commuting between calls.

### 📱 6. Progressive Web App (PWA) Architecture
- Fully installable on **iOS Safari** ("Add to Home Screen") and **Android Chrome**.
- Native fullscreen display (standalone mode) without browser address bars.
- Custom Service Worker caching (`/sw.js`) for instant loading and offline capability.

### 🖥️ 7. Adaptive Dual-Mode Experience
- **Mobile Mode:** Ergonomic single-column thumb zone with a floating glass dock (`Notes`, `Home`, `Details`, `Settings`).
- **Desktop Mode:** Single-click toggle to expand into a **Two-Column Executive Command Center** (Left: Live Voice Hub & Quick Metrics; Right: Multi-tab workspace for Notes, Superpowers, and Settings).

---

## 🛠️ Technology Stack

- **Framework:** [React 19](https://react.dev/)
- **Build Tool:** [Vite 6](https://vite.dev/)
- **Styling:** [Tailwind CSS v4](https://tailwindcss.com/) with `@tailwindcss/vite`
- **Typography:** Self-hosted static hinted **Inter** (400, 500, 600, 700) for maximum pixel-grid sharpness
- **Icons:** [Lucide React](https://lucide.dev/)
- **Speech Engine:** Web Speech API (`webkitSpeechRecognition` & `SpeechSynthesis`)
- **Audio Engine:** HTML5 Web Audio API (`AudioContext` for tactile chimes)
- **Offline / PWA:** Web App Manifest (`manifest.json`) + Service Worker (`sw.js`)

---

## 🚀 Quick Start Guide

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- `npm` (v9.0.0 or higher)

### 1. Clone the repository
```bash
git clone https://github.com/your-username/soloflow.git
cd soloflow
```

### 2. Install dependencies
```bash
npm install
```

### 3. Run development server
```bash
npm run dev
```
Open your browser and navigate to:
```
http://localhost:5173
```

### 4. Build for production
```bash
npm run build
```
The optimized, minified production assets will be generated in the `/dist` directory.

### 5. Preview production build
```bash
npm run preview
```

---

## 📂 Project Architecture

```
SoloFlow/
├── public/
│   ├── icon-512.png       # High-res 512x512 PWA application icon
│   ├── logo.png           # Transparent signature brand logo
│   ├── og-image.png       # 1200x630 social share Open Graph image
│   ├── manifest.json      # PWA Web App Manifest
│   └── sw.js              # PWA Service Worker (Cache v2)
├── src/
│   ├── components/
│   │   ├── ui/                      # shadcn/ui components
│   │   ├── ActionCardsFeed.tsx      # Meeting cards & structured notes feed
│   │   ├── BottomThumbDock.tsx      # Mobile 4-tab frosted glass dock
│   │   ├── DesktopLeftSidebar.tsx   # Desktop command center widgets & metrics
│   │   ├── DetailsView.tsx          # Second Brain architecture & live demo
│   │   ├── InstallModal.tsx         # iOS Safari / Android PWA install guide
│   │   ├── LiveVoiceZone.tsx        # Centerpiece voice capsule & equalizer
│   │   ├── SettingsView.tsx         # Audio preferences & data management
│   │   ├── SoloFlowLogo.tsx         # Official brand signature emblem
│   │   └── TopBar.tsx               # Header with status & view mode toggles
│   ├── lib/
│   │   └── utils.ts                 # shadcn/ui className merge helper
│   ├── App.tsx            # Core state management & speech orchestration
│   ├── types.ts           # Shared TypeScript interfaces & Web Speech types
│   ├── index.css          # Tailwind CSS v4 + shadcn/ui theme variables
│   └── main.tsx           # React root mounting
├── components.json        # shadcn/ui configuration
├── index.html             # HTML5 entry with PWA & Open Graph meta tags
├── LICENSE                # MIT License
├── tsconfig.json          # TypeScript project references & path aliases
├── vite.config.ts         # Vite configuration with React & Tailwind plugins
└── package.json           # Dependencies and build scripts
```

---

## 📲 PWA Installation

### iOS (Safari)
1. Open Solo Flow in Safari on your iPhone.
2. Tap the **Share** button (box with an upward arrow) in the bottom toolbar.
3. Scroll down and tap **"Add to Home Screen"**.
4. Tap **Add** in the top right corner. Solo Flow will launch as a standalone native app.

### Android (Chrome)
1. Open Solo Flow in Chrome on your Android device.
2. Tap the **Install** button in the top bar (or tap the 3 dots menu and select **"Install App"**).
3. Confirm installation. The app will appear in your app drawer with offline support.

---

## 🔮 Roadmap

- [ ] **Direct LLM Integration:** Plug in Gemini 1.5 Pro / Flash API keys for autonomous multi-turn reasoning.
- [ ] **Live Google OAuth:** Two-way sync to push calendar invites directly to attendee emails.
- [ ] **Notion & Slack Export:** One-click distribution of executive meeting memos to team channels.
- [ ] **Multi-Language Speech Support:** Native Hindi, Spanish, and German voice dictation models.
- [ ] **Whisper WASM Engine:** Client-side local transcription for 100% offline accuracy.

---

## 📄 License

This project is licensed under the **MIT License**. Feel free to use, modify, and distribute for personal and commercial projects.

---

<p align="center">
  Built with precision for leaders who value their time and privacy.
</p>
