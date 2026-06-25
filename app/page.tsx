"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Play,
  Pause,
  RotateCcw,
  Settings,
  Plus,
  Trash,
  Check,
  Eye,
  EyeOff,
  Lock,
  Unlock,
  Fingerprint,
  Accessibility,
  Download,
  FileText,
  Database,
  Activity,
  Calendar,
  ListTodo,
  Moon,
  Sun,
  Clock,
  User,
  RefreshCw,
  Sliders,
  Volume2,
  VolumeX,
  Wifi,
  WifiOff,
  Briefcase,
  AlertCircle,
  TrendingUp,
  FileSpreadsheet,
  Trash2,
  Palette,
  Wind,
  Sparkles,
  Bell,
  BellRing,
  Maximize2,
  Minimize2
} from "lucide-react";

import { AppState, UserProfile, TimeBlock, ProductivitySession, NotionTask, TrelloCard } from "../lib/types";
import { DEFAULT_APP_STATE, loadState, saveState, resetLocalData } from "../lib/state";

const ACCENT_MAP = {
  indigo: {
    text: "text-indigo-400",
    textHover: "hover:text-indigo-300",
    textDark: "text-indigo-500",
    bg: "bg-indigo-600",
    bgHover: "hover:bg-indigo-500",
    bgLight: "bg-indigo-500/10",
    border: "border-indigo-500",
    borderLight: "border-indigo-500/20",
    borderFocus: "focus:border-indigo-500",
    borderFocusRing: "focus:ring-indigo-500",
    shadow: "shadow-indigo-500/20",
    shadowHover: "hover:shadow-indigo-500/30",
    badge: "bg-indigo-500/10 text-indigo-400 border border-indigo-500/20",
    activeDot: "bg-indigo-400",
    glow: "shadow-[0_0_15px_rgba(99,102,241,0.4)]",
    ambient: "bg-indigo-500/25 shadow-[0_0_100px_rgba(99,102,241,0.25)]",
    pulse: "bg-indigo-500/10 border-indigo-500/25"
  },
  emerald: {
    text: "text-emerald-400",
    textHover: "hover:text-emerald-300",
    textDark: "text-emerald-500",
    bg: "bg-emerald-600",
    bgHover: "hover:bg-emerald-500",
    bgLight: "bg-emerald-500/10",
    border: "border-emerald-500",
    borderLight: "border-emerald-500/20",
    borderFocus: "focus:border-emerald-500",
    borderFocusRing: "focus:ring-emerald-500",
    shadow: "shadow-emerald-500/20",
    shadowHover: "hover:shadow-emerald-500/30",
    badge: "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20",
    activeDot: "bg-emerald-400",
    glow: "shadow-[0_0_15px_rgba(16,185,129,0.4)]",
    ambient: "bg-emerald-500/20 shadow-[0_0_100px_rgba(16,185,129,0.2)]",
    pulse: "bg-emerald-500/10 border-emerald-500/25"
  },
  violet: {
    text: "text-violet-400",
    textHover: "hover:text-violet-300",
    textDark: "text-violet-500",
    bg: "bg-violet-600",
    bgHover: "hover:bg-violet-500",
    bgLight: "bg-violet-500/10",
    border: "border-violet-500",
    borderLight: "border-violet-500/20",
    borderFocus: "focus:border-violet-500",
    borderFocusRing: "focus:ring-violet-500",
    shadow: "shadow-violet-500/20",
    shadowHover: "hover:shadow-violet-500/30",
    badge: "bg-violet-500/10 text-violet-400 border border-violet-500/20",
    activeDot: "bg-violet-400",
    glow: "shadow-[0_0_15px_rgba(139,92,246,0.4)]",
    ambient: "bg-violet-500/20 shadow-[0_0_100px_rgba(139,92,246,0.2)]",
    pulse: "bg-violet-500/10 border-violet-500/25"
  },
  rose: {
    text: "text-rose-400",
    textHover: "hover:text-rose-300",
    textDark: "text-rose-500",
    bg: "bg-rose-600",
    bgHover: "hover:bg-rose-500",
    bgLight: "bg-rose-500/10",
    border: "border-rose-500",
    borderLight: "border-rose-500/20",
    borderFocus: "focus:border-rose-500",
    borderFocusRing: "focus:ring-rose-500",
    shadow: "shadow-rose-500/20",
    shadowHover: "hover:shadow-rose-500/30",
    badge: "bg-rose-500/10 text-rose-400 border border-rose-500/20",
    activeDot: "bg-rose-400",
    glow: "shadow-[0_0_15px_rgba(244,63,94,0.4)]",
    ambient: "bg-rose-500/20 shadow-[0_0_100px_rgba(244,63,94,0.2)]",
    pulse: "bg-rose-500/10 border-rose-500/25"
  },
  amber: {
    text: "text-amber-400",
    textHover: "hover:text-amber-300",
    textDark: "text-amber-500",
    bg: "bg-amber-600",
    bgHover: "hover:bg-amber-500",
    bgLight: "bg-amber-500/10",
    border: "border-amber-500",
    borderLight: "border-amber-500/20",
    borderFocus: "focus:border-amber-500",
    borderFocusRing: "focus:ring-amber-500",
    shadow: "shadow-amber-500/20",
    shadowHover: "hover:shadow-amber-500/30",
    badge: "bg-amber-500/10 text-amber-400 border border-amber-500/20",
    activeDot: "bg-amber-400",
    glow: "shadow-[0_0_15px_rgba(245,158,11,0.4)]",
    ambient: "bg-amber-500/20 shadow-[0_0_100px_rgba(245,158,11,0.2)]",
    pulse: "bg-amber-500/10 border-amber-500/25"
  },
  blue: {
    text: "text-blue-400",
    textHover: "hover:text-blue-300",
    textDark: "text-blue-500",
    bg: "bg-blue-600",
    bgHover: "hover:bg-blue-500",
    bgLight: "bg-blue-500/10",
    border: "border-blue-500",
    borderLight: "border-blue-500/20",
    borderFocus: "focus:border-blue-500",
    borderFocusRing: "focus:ring-blue-500",
    shadow: "shadow-blue-500/20",
    shadowHover: "hover:shadow-blue-500/30",
    badge: "bg-blue-500/10 text-blue-400 border border-blue-500/20",
    activeDot: "bg-blue-400",
    glow: "shadow-[0_0_15px_rgba(59,130,246,0.4)]",
    ambient: "bg-blue-500/20 shadow-[0_0_100px_rgba(59,130,246,0.2)]",
    pulse: "bg-blue-500/10 border-blue-500/25"
  },
  cyan: {
    text: "text-cyan-400",
    textHover: "hover:text-cyan-300",
    textDark: "text-cyan-500",
    bg: "bg-cyan-600",
    bgHover: "hover:bg-cyan-500",
    bgLight: "bg-cyan-500/10",
    border: "border-cyan-500",
    borderLight: "border-cyan-500/20",
    borderFocus: "focus:border-cyan-500",
    borderFocusRing: "focus:ring-cyan-500",
    shadow: "shadow-cyan-500/20",
    shadowHover: "hover:shadow-cyan-500/30",
    badge: "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20",
    activeDot: "bg-cyan-400",
    glow: "shadow-[0_0_15px_rgba(6,182,212,0.4)]",
    ambient: "bg-cyan-500/20 shadow-[0_0_100px_rgba(6,182,212,0.2)]",
    pulse: "bg-cyan-500/10 border-cyan-500/25"
  }
};

const BG_MAP = {
  dark: {
    container: "bg-[#09090B] text-slate-100",
    card: "bg-[#0F0F12]/80 backdrop-blur-md border border-white/5",
    subCard: "bg-black/30 border border-white/5",
    input: "bg-black/40 border border-white/5 focus:border-indigo-500",
    subText: "text-slate-400",
    mutedText: "text-slate-500",
    borderClass: "border-white/5",
    title: "text-white"
  },
  glass: {
    container: "bg-gradient-to-br from-slate-950 via-[#0B0914] to-zinc-950 text-slate-200 min-h-screen relative overflow-x-hidden",
    card: "bg-white/5 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]",
    subCard: "bg-white/5 border border-white/10 backdrop-blur-md",
    input: "bg-black/20 border border-white/10 focus:border-indigo-500",
    subText: "text-slate-300",
    mutedText: "text-slate-400",
    borderClass: "border-white/10",
    title: "text-white"
  },
  retro: {
    container: "bg-[#050D06] text-emerald-400 font-mono min-h-screen",
    card: "bg-[#091F0B]/90 border border-emerald-500/30 shadow-[0_0_15px_rgba(16,185,129,0.1)]",
    subCard: "bg-[#061507] border border-emerald-500/20",
    input: "bg-black/80 border border-emerald-500/30 text-emerald-400 focus:border-emerald-500 font-mono",
    subText: "text-emerald-500/80",
    mutedText: "text-emerald-600",
    borderClass: "border-emerald-500/20",
    title: "text-emerald-300"
  },
  amoled: {
    container: "bg-black text-neutral-200 min-h-screen",
    card: "bg-black border border-neutral-800 shadow-none",
    subCard: "bg-black border border-neutral-900",
    input: "bg-black border border-neutral-800 focus:border-neutral-500",
    subText: "text-neutral-400",
    mutedText: "text-neutral-500",
    borderClass: "border-neutral-800",
    title: "text-neutral-100"
  }
};

function sanitizeTextInput(text: string): string {
  if (!text) return "";
  return text.replace(/<[^>]*>/g, "");
}

function finalizeTextInput(text: string): string {
  return sanitizeTextInput(text).trim();
}

function generateSessionId(): string {
  if (typeof window !== "undefined") {
    return `sess-${Math.floor(Math.random() * 10000000) + window.performance.now()}`;
  }
  return `sess-${Math.floor(Math.random() * 10000000)}`;
}

function createBrownNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const bufferSize = 10 * ctx.sampleRate;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  let lastOut = 0.0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    output[i] = (lastOut + (0.02 * white)) / 1.02;
    lastOut = output[i];
    output[i] *= 3.5;
  }
  return noiseBuffer;
}

function createRainNoiseBuffer(ctx: AudioContext): AudioBuffer {
  const bufferSize = 4 * ctx.sampleRate;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const output = noiseBuffer.getChannelData(0);
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
  for (let i = 0; i < bufferSize; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    output[i] = b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362;
    output[i] *= 0.11;
    b6 = white * 0.115926;
  }
  return noiseBuffer;
}

function WaveVisualizer({ isActive, colorClass }: { isActive: boolean; colorClass: string }) {
  const bars = Array.from({ length: 18 });
  return (
    <div className="flex items-end justify-center gap-1.5 h-10 w-full px-4 overflow-hidden my-2">
      {bars.map((_, i) => {
        const delay = i * 0.08;
        const duration = 0.5 + (i % 4) * 0.15;
        return (
          <motion.div
            key={i}
            className={`w-1 rounded-full ${colorClass} opacity-80`}
            animate={isActive ? {
              height: ["15%", "95%", "15%"]
            } : {
              height: ["15%", "35%", "15%"]
            }}
            transition={{
              duration: isActive ? duration : 1.8,
              repeat: Infinity,
              delay: delay,
              ease: "easeInOut"
            }}
          />
        );
      })}
    </div>
  );
}

export default function ProductivityApp() {
  // Application State
  const [state, setState] = useState<AppState>(DEFAULT_APP_STATE);
  const [isLoading, setIsLoading] = useState(true);
  const [isEncrypted, setIsEncrypted] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [unlockError, setUnlockError] = useState("");
  
  // Timer State
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [activeBlockIndex, setActiveBlockIndex] = useState(0);
  const [timeLeft, setTimeLeft] = useState(0); // in seconds
  const [totalDuration, setTotalDuration] = useState(0); // total starting seconds
  const [selectedCategory, setSelectedCategory] = useState("Programación");
  const [timerNotes, setTimerNotes] = useState("");
  const timerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Ambient Sound Focus Synthesis Refs & State
  const ambientAudioContextRef = useRef<AudioContext | null>(null);
  const ambientSourceNodesRef = useRef<any[]>([]);
  const ambientGainRef = useRef<GainNode | null>(null);
  const [isAmbientPlaying, setIsAmbientPlaying] = useState(false);

  // Guided Breathing State
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold1' | 'exhale' | 'hold2' | 'idle'>('idle');
  const [breathingSeconds, setBreathingSeconds] = useState(4);
  const [breathingCycles, setBreathingCycles] = useState(0);
  const [breathingSoundGuidance, setBreathingSoundGuidance] = useState(true);
  const breathingIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const breathingOscRef = useRef<any | null>(null);
  const breathingGainRef = useRef<any | null>(null);

  // Connection/Sync States
  const [isOnline, setIsOnline] = useState(true);
  const [pulseIndicator, setPulseIndicator] = useState(false);

  const [showConfig, setShowConfig] = useState(false);
  const [showBiometricScan, setShowBiometricScan] = useState(false);
  const [biometricScanning, setBiometricScanning] = useState(false);
  const [lockScreenPIN, setLockScreenPIN] = useState("");
  const [lockScreenPINError, setLockScreenPINError] = useState("");
  const [biometricHardwareAvailable, setBiometricHardwareAvailable] = useState<boolean | null>(null);
  const [apiLogs, setApiLogs] = useState<string[]>([]);
  const [calendarSyncSuccess, setCalendarSyncSuccess] = useState<string | null>(null);

  // Push Notification States
  const [pushSubscription, setPushSubscription] = useState<any | null>(null);
  const [pushSupported, setPushSupported] = useState<boolean>(false);
  const [pushPermission, setPushPermission] = useState<string>("default");
  const [isPushLoading, setIsPushLoading] = useState<boolean>(false);

  // Manual Log States
  const [showManualLog, setShowManualLog] = useState(false);
  const [manualBlockName, setManualBlockName] = useState("");
  const [manualCategory, setManualCategory] = useState("Programación");
  const [manualDuration, setManualDuration] = useState(25);
  const [manualNotes, setManualNotes] = useState("");

  // Immersive Zen Mode & History Advanced Filters States
  const [isZenMode, setIsZenMode] = useState(false);
  const [historySearch, setHistorySearch] = useState("");
  const [historyCategoryFilter, setHistoryCategoryFilter] = useState("all");

  // Security Inputs
  const [newPasscode, setNewPasscode] = useState("");
  const [encryptionPassword, setEncryptionPassword] = useState("");

  // Accessibility Audio Narrator Helper
  const speakMessage = (text: string) => {
    if (typeof window !== "undefined" && state.accessibility.screenReaderActive && window.speechSynthesis) {
      // Cancel active voice speech first
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = "es-ES";

      // Apply master volume and mute
      const isMuted = state.customMuted || false;
      const masterVol = isMuted ? 0 : (state.customVolume !== undefined ? state.customVolume : 0.5);
      utterance.volume = masterVol;

      try {
        const voices = window.speechSynthesis.getVoices();
        const spanishVoices = voices.filter(v => v.lang.toLowerCase().startsWith("es"));
        
        // Comprehensive list of female and male keywords for Spanish voices
        const femaleKeywords = [
          "female", "femenin", "helena", "sabina", "laura", "paulina", 
          "monica", "mónica", "lucia", "lucía", "elena", "marisol", 
          "maria", "maría", "sara", "sofia", "sofía", "marta", 
          "conchita", "clara", "alva", "luciana", "lupita", "sandra", 
          "esperanza", "silvia", "teresa", "carmen", "isabel", "ana", 
          "rosa", "luisa", "andrea"
        ];
        
        const maleKeywords = [
          "male", "enrique", "pablo", "jorge", "mateo", "julio", 
          "diego", "manuel", "miguel", "francisco", "carlos", "jose", 
          "josé", "juan", "pedro", "alberto", "fernando", "david", 
          "javier", "alejandro", "raul", "raúl", "luis", "antonio", 
          "tomás", "tomas"
        ];

        if (spanishVoices.length > 0) {
          // 1. First choice: Spanish voice matching female keywords and avoiding male keywords
          let selectedVoice = spanishVoices.find(v => {
            const name = v.name.toLowerCase();
            const hasFemale = femaleKeywords.some(kw => name.includes(kw));
            const hasMale = maleKeywords.some(kw => name.includes(kw));
            return hasFemale && !hasMale;
          });

          // 2. Second choice: Any Spanish voice that does NOT match any male keywords
          if (!selectedVoice) {
            selectedVoice = spanishVoices.find(v => {
              const name = v.name.toLowerCase();
              return !maleKeywords.some(kw => name.includes(kw));
            });
          }

          // 3. Fallback: First Spanish voice
          if (!selectedVoice) {
            selectedVoice = spanishVoices[0];
          }

          if (selectedVoice) {
            utterance.voice = selectedVoice;
            const isKnownFemale = femaleKeywords.some(kw => selectedVoice!.name.toLowerCase().includes(kw));
            
            if (!isKnownFemale) {
              // If the voice is generic or unconfirmed, increase the pitch to guarantee a clear feminine tone
              utterance.pitch = 1.35;
            } else {
              // Even for a female voice, a slightly elevated pitch (e.g. 1.15) provides high-clarity narration
              utterance.pitch = 1.15;
            }
          }
        } else {
          // If no Spanish voices are cached/loaded yet, raise pitch to make default browser voice feminine
          utterance.pitch = 1.35;
        }
      } catch (e) {
        console.error("Error setting voice:", e);
        utterance.pitch = 1.35;
      }

      window.speechSynthesis.speak(utterance);
    }
  };

  const stopAmbientSound = () => {
    ambientSourceNodesRef.current.forEach(node => {
      try { node.stop?.(); } catch (e) {}
      try { node.disconnect?.(); } catch (e) {}
    });
    ambientSourceNodesRef.current = [];
    ambientGainRef.current = null;
    setIsAmbientPlaying(false);
  };

  const startAmbientSound = (soundTypeArg?: 'none' | 'brown' | 'rain' | 'binaural') => {
    if (typeof window === "undefined") return;
    stopAmbientSound();

    const currentType = soundTypeArg || state.customAmbientSoundType || "none";
    if (currentType === "none") {
      setIsAmbientPlaying(false);
      return;
    }

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      let ctx = ambientAudioContextRef.current;
      if (!ctx || ctx.state === "closed") {
        ctx = new AudioCtx();
        ambientAudioContextRef.current = ctx;
      }
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      const isMuted = state.customMuted || false;
      const masterVol = isMuted ? 0 : (state.customVolume !== undefined ? state.customVolume : 0.5);

      const ambientGain = ctx.createGain();
      ambientGainRef.current = ambientGain;

      if (currentType === "brown") {
        const noiseBuffer = createBrownNoiseBuffer(ctx);

        const source = ctx.createBufferSource();
        source.buffer = noiseBuffer;
        source.loop = true;

        ambientGain.gain.setValueAtTime(masterVol * 0.45, ctx.currentTime);
        source.connect(ambientGain);
        ambientGain.connect(ctx.destination);

        source.start();
        ambientSourceNodesRef.current.push(source, ambientGain);

      } else if (currentType === "rain") {
        const noiseBuffer = createRainNoiseBuffer(ctx);

        const source = ctx.createBufferSource();
        source.buffer = noiseBuffer;
        source.loop = true;

        const lfo = ctx.createOscillator();
        lfo.frequency.setValueAtTime(0.12, ctx.currentTime);
        const lfoGain = ctx.createGain();
        lfoGain.gain.setValueAtTime(0.12, ctx.currentTime);

        ambientGain.gain.setValueAtTime(masterVol * 0.30, ctx.currentTime);

        lfo.connect(lfoGain);
        lfoGain.connect(ambientGain.gain);

        source.connect(ambientGain);
        ambientGain.connect(ctx.destination);

        lfo.start();
        source.start();
        ambientSourceNodesRef.current.push(source, lfo, lfoGain, ambientGain);

      } else if (currentType === "binaural") {
        const leftOsc = ctx.createOscillator();
        const rightOsc = ctx.createOscillator();

        leftOsc.type = "sine";
        leftOsc.frequency.setValueAtTime(135, ctx.currentTime);

        rightOsc.type = "sine";
        rightOsc.frequency.setValueAtTime(140, ctx.currentTime);

        const leftPanner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
        const rightPanner = ctx.createStereoPanner ? ctx.createStereoPanner() : null;

        ambientGain.gain.setValueAtTime(masterVol * 0.22, ctx.currentTime);

        if (leftPanner && rightPanner) {
          leftPanner.pan.setValueAtTime(-1, ctx.currentTime);
          rightPanner.pan.setValueAtTime(1, ctx.currentTime);

          leftOsc.connect(leftPanner);
          leftPanner.connect(ambientGain);

          rightOsc.connect(rightPanner);
          rightPanner.connect(ambientGain);
          ambientSourceNodesRef.current.push(leftPanner, rightPanner);
        } else {
          leftOsc.connect(ambientGain);
          rightOsc.connect(ambientGain);
        }

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(150, ctx.currentTime);

        ambientGain.connect(filter);
        filter.connect(ctx.destination);

        leftOsc.start();
        rightOsc.start();
        ambientSourceNodesRef.current.push(leftOsc, rightOsc, ambientGain, filter);
      }

      setIsAmbientPlaying(true);
    } catch (e) {
      console.error("Failed to start ambient sound:", e);
      setIsAmbientPlaying(false);
    }
  };

  // Sound Synthesizer using Web Audio API (Offline-ready, no files required!)
  const playAlarmSound = (type: "beep" | "success" | "click") => {
    if (typeof window === "undefined") return;
    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;
      const ctx = new AudioCtx();
      const soundType = state.customSoundType || "synth";

      // Setup master gain node for volume control & mute
      const masterGain = ctx.createGain();
      const isMuted = state.customMuted || false;
      const masterVol = isMuted ? 0 : (state.customVolume !== undefined ? state.customVolume : 0.5);
      masterGain.gain.setValueAtTime(masterVol, ctx.currentTime);
      masterGain.connect(ctx.destination);
      
      if (type === "click") {
        if (soundType === "classic") {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "square";
          osc.frequency.setValueAtTime(1000, ctx.currentTime);
          gain.gain.setValueAtTime(0.02, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.05);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start();
          osc.stop(ctx.currentTime + 0.05);
        } else if (soundType === "zen") {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(250, ctx.currentTime);
          gain.gain.setValueAtTime(0.06, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.15);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start();
          osc.stop(ctx.currentTime + 0.15);
        } else if (soundType === "arcade") {
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(400, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(1200, ctx.currentTime + 0.08);
          gain.gain.setValueAtTime(0.05, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.08);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start();
          osc.stop(ctx.currentTime + 0.08);
        } else { // synth
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(800, ctx.currentTime);
          gain.gain.setValueAtTime(0.05, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start();
          osc.stop(ctx.currentTime + 0.1);
        }
      } else if (type === "beep") {
        if (soundType === "classic") {
          // Double beep
          [0, 0.18].forEach(delay => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "square";
            osc.frequency.setValueAtTime(880, ctx.currentTime + delay);
            gain.gain.setValueAtTime(0.1, ctx.currentTime + delay);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + 0.12);
            osc.connect(gain);
            gain.connect(masterGain);
            osc.start(ctx.currentTime + delay);
            osc.stop(ctx.currentTime + delay + 0.12);
          });
        } else if (soundType === "zen") {
          // Deep soothing bowl chime
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "sine";
          osc.frequency.setValueAtTime(220, ctx.currentTime); // Low A
          
          const osc2 = ctx.createOscillator();
          const gain2 = ctx.createGain();
          osc2.type = "sine";
          osc2.frequency.setValueAtTime(440, ctx.currentTime);
          
          gain.gain.setValueAtTime(0.2, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.5);
          gain2.gain.setValueAtTime(0.05, ctx.currentTime);
          gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.0);
          
          osc.connect(gain);
          gain.connect(masterGain);
          osc2.connect(gain2);
          gain2.connect(masterGain);
          
          osc.start();
          osc.stop(ctx.currentTime + 2.5);
          osc2.start();
          osc2.stop(ctx.currentTime + 2.0);
        } else if (soundType === "arcade") {
          // Retro laser zap slide down
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(1200, ctx.currentTime);
          osc.frequency.exponentialRampToValueAtTime(150, ctx.currentTime + 0.4);
          gain.gain.setValueAtTime(0.18, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.4);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start();
          osc.stop(ctx.currentTime + 0.4);
        } else { // synth
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          osc.type = "triangle";
          osc.frequency.setValueAtTime(440, ctx.currentTime);
          gain.gain.setValueAtTime(0.2, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);
          osc.connect(gain);
          gain.connect(masterGain);
          osc.start();
          osc.stop(ctx.currentTime + 0.3);
        }
      } else if (type === "success") {
        if (soundType === "classic") {
          // Ascending square arpeggio
          const notes = [523.25, 659.25, 783.99, 1046.50];
          notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "square";
            osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.08);
            gain.gain.setValueAtTime(0.08, ctx.currentTime + idx * 0.08);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.08 + 0.2);
            osc.connect(gain);
            gain.connect(masterGain);
            osc.start(ctx.currentTime + idx * 0.08);
            osc.stop(ctx.currentTime + idx * 0.08 + 0.2);
          });
        } else if (soundType === "zen") {
          // Harmonic perfect fifth slowly fading
          const notes = [261.63, 392.00, 523.25];
          notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, ctx.currentTime);
            gain.gain.setValueAtTime(0.12 / notes.length, ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 2.0);
            osc.connect(gain);
            gain.connect(masterGain);
            osc.start();
            osc.stop(ctx.currentTime + 2.0);
          });
        } else if (soundType === "arcade") {
          // Happy coin arpeggio
          const notes = [587.33, 880, 1174.66, 1760];
          notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "triangle";
            osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.06);
            gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.06);
            gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.06 + 0.15);
            osc.connect(gain);
            gain.connect(masterGain);
            osc.start(ctx.currentTime + idx * 0.06);
            osc.stop(ctx.currentTime + idx * 0.06 + 0.15);
          });
        } else { // synth
          const notes = [523.25, 659.25, 783.99, 1046.50];
          notes.forEach((freq, idx) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
            gain.gain.setValueAtTime(0.15, ctx.currentTime + idx * 0.1);
            gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + idx * 0.1 + 0.4);
            osc.connect(gain);
            gain.connect(masterGain);
            osc.start(ctx.currentTime + idx * 0.1);
            osc.stop(ctx.currentTime + idx * 0.1 + 0.4);
          });
        }
      }
    } catch (e) {
      console.error("Web Audio error", e);
    }
  };

  // Handle Offline trigger to show beautiful notification
  const logApiAction = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setApiLogs(prev => [`[${timestamp}] ${message}`, ...prev.slice(0, 49)]);
  };

  // Add system-theme watcher and local load
  useEffect(() => {
    // Check network status
    setTimeout(() => {
      setIsOnline(navigator.onLine);
    }, 0);

    const checkBiometrics = async () => {
      if (typeof window === "undefined") return;
      if (!window.PublicKeyCredential) {
        setBiometricHardwareAvailable(false);
        return;
      }
      try {
        const available = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
        setBiometricHardwareAvailable(!!available);
      } catch (err) {
        setBiometricHardwareAvailable(false);
      }
    };
    checkBiometrics();
    const handleOnline = () => {
      setIsOnline(true);
      setPulseIndicator(true);
      setTimeout(() => setPulseIndicator(false), 4000);
      logApiAction("Conectado de nuevo. Modo online activo.");
    };
    const handleOffline = () => {
      setIsOnline(false);
      setPulseIndicator(true);
      setTimeout(() => setPulseIndicator(false), 4000);
      logApiAction("Conexión perdida. Modo Offline de resguardo activo.");
    };

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // Register Service Worker for offline PWA support
    if (typeof window !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker
        .register("/sw.js")
        .then((reg) => {
          console.log("[PWA] Service Worker registrado con éxito en el ámbito:", reg.scope);
          logApiAction("Servicio offline (Service Worker) inicializado con éxito.");

          // Check Push Notification Support & Existing Subscription
          if ("PushManager" in window && "Notification" in window) {
            setPushSupported(true);
            setPushPermission(Notification.permission);
            reg.pushManager.getSubscription().then((sub) => {
              if (sub) {
                setPushSubscription(sub);
                logApiAction("Suscripción activa de notificaciones Push detectada.");
              }
            });
          }
        })
        .catch((err) => {
          console.error("[PWA] Error al registrar el Service Worker:", err);
          logApiAction("Fallo al inicializar el servicio offline.");
        });
    }

    // Initial load
    async function initLoad() {
      try {
        const loaded = await loadState();
        if (loaded.isEncrypted) {
          setIsEncrypted(true);
          setIsLoading(false);
        } else {
          setState(loaded.state);
          const activeProfile = loaded.state.profiles.find(p => p.id === loaded.state.activeProfileId) || loaded.state.profiles[0];
          const initialBlock = activeProfile?.blocks[0];
          if (initialBlock) {
            setTimeLeft(initialBlock.duration * 60);
            setTotalDuration(initialBlock.duration * 60);
          }
          setIsLoading(false);

          // Apply accessibility setup
          if (loaded.state.accessibility.screenReaderActive) {
            setTimeout(() => speakMessage("Bienvenido a Tempo. Autenticación completada."), 1000);
          }
        }
      } catch (e) {
        console.error("Error on load", e);
        setIsLoading(false);
      }
    }

    initLoad();

    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Sync state autosave
  useEffect(() => {
    if (!isLoading && !isEncrypted) {
      saveState(state);
    }
  }, [state, isLoading, isEncrypted]);

  // Biometric Unlock Trigger (TouchID / FaceID)
  const runSimulatedBiometricRegistration = () => {
    setBiometricScanning(true);
    speakMessage("Iniciando simulación de registro biométrico para el entorno sandbox.");
    
    setTimeout(() => {
      setBiometricScanning(false);
      setState(prev => {
        const updated = {
          ...prev,
          security: {
            ...prev.security,
            biometricEnabled: true,
            biometricRegistered: true,
            biometricCredentialId: "simulated-id-" + Math.floor(Math.random() * 1000000),
            biometricCredentialName: "Dispositivo TouchID/FaceID Enlazado"
          }
        };
        saveState(updated);
        return updated;
      });
      playAlarmSound("success");
      speakMessage("Datos biométricos registrados exitosamente.");
      logApiAction("Biometría registrada en almacenamiento local seguro.");
    }, 1800);
  };

  const handleRegisterBiometric = async () => {
    if (typeof window === "undefined" || !navigator.credentials) {
      runSimulatedBiometricRegistration();
      return;
    }
    
    try {
      const challenge = new Uint8Array([12, 34, 56, 78, 90, 12, 34, 56, 78, 90, 12, 34, 56, 78, 90, 12]);
      const userId = new Uint8Array([1, 9, 8, 4, 1, 1, 2, 6]);
      
      const options: PublicKeyCredentialCreationOptions = {
        challenge: challenge.buffer,
        rp: {
          name: "Tempo Productivity App",
          id: window.location.hostname || "localhost",
        },
        user: {
          id: userId.buffer,
          name: "usuario@tempo.io",
          displayName: "Usuario Tempo",
        },
        pubKeyCredParams: [{ type: "public-key", alg: -7 }], // ES256
        authenticatorSelection: {
          authenticatorAttachment: "platform",
          userVerification: "required",
        },
        timeout: 30000,
      };
      
      setBiometricScanning(true);
      speakMessage("Por favor, interactúa con el lector de huellas o reconocimiento facial de tu dispositivo.");
      
      const credential = await navigator.credentials.create({
        publicKey: options
      }) as PublicKeyCredential;
      
      if (credential) {
        const rawIdArray = new Uint8Array(credential.rawId);
        // Safe base64 encoding
        const idString = btoa(String.fromCharCode.apply(null, Array.from(rawIdArray)));
        setState(prev => {
          const updated = {
            ...prev,
            security: {
              ...prev.security,
              biometricEnabled: true,
              biometricRegistered: true,
              biometricCredentialId: idString,
              biometricCredentialName: "Dispositivo Biométrico Físico"
            }
          };
          saveState(updated);
          return updated;
        });
        setBiometricScanning(false);
        playAlarmSound("success");
        speakMessage("Biometría física enlazada exitosamente.");
        logApiAction("WebAuthn: Credencial biométrica registrada con éxito.");
      }
    } catch (err) {
      console.warn("Fallo en registro WebAuthn real. Usando simulador nativo de alta fidelidad.", err);
      runSimulatedBiometricRegistration();
    }
  };

  const handleDeregisterBiometric = () => {
    setState(prev => {
      const updated = {
        ...prev,
        security: {
          ...prev.security,
          biometricEnabled: false,
          biometricRegistered: false,
          biometricCredentialId: "",
          biometricCredentialName: ""
        }
      };
      saveState(updated);
      return updated;
    });
    playAlarmSound("beep");
    speakMessage("Biometría desvinculada de la cuenta local.");
    logApiAction("Eliminados los registros biométricos locales.");
  };

  const handleLockScreenPINSubmit = (pin: string) => {
    const cleanPin = pin.trim().replace(/\D/g, "");
    if (cleanPin.length !== 4) return;

    if (cleanPin === state.security.passcodeHash) {
      setLockScreenPIN("");
      setLockScreenPINError("");
      playAlarmSound("success");
      setState(prev => ({
        ...prev,
        security: { ...prev.security, isLocked: false }
      }));
      setShowBiometricScan(false);
      speakMessage("Acceso concedido con PIN de resguardo.");
      logApiAction("Pantalla desbloqueada con PIN de resguardo.");
    } else {
      setLockScreenPIN("");
      setLockScreenPINError("PIN incorrecto. Acceso denegado.");
      playAlarmSound("beep");
      speakMessage("PIN incorrecto. Intente de nuevo.");
      logApiAction("Intento fallido de desbloqueo con PIN de resguardo.");
    }
  };

  const handleBiometricAuth = async () => {
    if (biometricScanning) return;
    setBiometricScanning(true);
    setLockScreenPINError("");
    playAlarmSound("click");
    speakMessage("Iniciando escaneo biométrico.");

    // Check if biometric hardware is actually available on this device
    let isHardwareSupported = false;
    if (typeof window !== "undefined") {
      if (window.PublicKeyCredential) {
        try {
          isHardwareSupported = await PublicKeyCredential.isUserVerifyingPlatformAuthenticatorAvailable();
        } catch (e) {
          isHardwareSupported = false;
        }
      }
    }

    if (!isHardwareSupported) {
      setTimeout(() => {
        setBiometricScanning(false);
        playAlarmSound("beep");
        speakMessage("Dispositivo biométrico no detectado. Por favor, usa tu PIN de resguardo.");
        setLockScreenPINError("Hardware biométrico ausente. Usa tu PIN.");
        logApiAction("Fallo de acceso biométrico: Lector de huella no disponible en este equipo.");
      }, 1500);
      return;
    }

    if (
      typeof window !== "undefined" &&
      navigator.credentials &&
      state.security.biometricRegistered &&
      state.security.biometricCredentialId &&
      !state.security.biometricCredentialId.startsWith("simulated")
    ) {
      try {
        const challenge = new Uint8Array([12, 34, 56, 78, 90, 12, 34, 56, 78, 90, 12, 34, 56, 78, 90, 12]);
        const rawId = Uint8Array.from(atob(state.security.biometricCredentialId), c => c.charCodeAt(0));
        
        const options: PublicKeyCredentialRequestOptions = {
          challenge: challenge.buffer,
          allowCredentials: [{
            id: rawId.buffer,
            type: "public-key"
          }],
          userVerification: "required",
          timeout: 30000,
        };
        
        const assertion = await navigator.credentials.get({
          publicKey: options
        });
        
        if (assertion) {
          setBiometricScanning(false);
          setShowBiometricScan(false);
          playAlarmSound("success");
          setState(prev => {
            const updated = {
              ...prev,
              security: { ...prev.security, isLocked: false }
            };
            saveState(updated);
            return updated;
          });
          speakMessage("Acceso biométrico autorizado correctamente.");
          logApiAction("WebAuthn: Autenticación biométrica física autorizada.");
          return;
        }
      } catch (err) {
        console.warn("Autenticación biométrica física fallida, procediendo con simulación.", err);
      }
    }

    setTimeout(() => {
      setBiometricScanning(false);
      playAlarmSound("beep");
      speakMessage("No se ha podido autenticar biométricamente. Por favor, usa tu PIN de resguardo.");
      setLockScreenPINError("Acceso biométrico denegado. Usa tu PIN.");
      logApiAction("Fallo de autenticación biométrica.");
    }, 2000);
  };

  // Plain Text PIN Unlock Fallback
  const handlePasscodeUnlock = async () => {
    try {
      setUnlockError("");
      const loaded = await loadState(passcode);
      if (loaded.isEncrypted) {
        setUnlockError("Contraseña incorrecta de descifrado E2EE");
        playAlarmSound("beep");
        speakMessage("Contraseña de cifrado incorrecta. Intente de nuevo.");
      } else {
        setState(loaded.state);
        setIsEncrypted(false);
        const activeProfile = loaded.state.profiles.find(p => p.id === loaded.state.activeProfileId) || loaded.state.profiles[0];
        const initialBlock = activeProfile?.blocks[0];
        if (initialBlock) {
          setTimeLeft(initialBlock.duration * 60);
          setTotalDuration(initialBlock.duration * 60);
        }
        playAlarmSound("success");
        speakMessage("Base de datos descifrada de extremo a extremo.");
        logApiAction("Cifrado E2EE desbloqueado.");
      }
    } catch (e) {
      setUnlockError("Error al validar contraseña. Revisa tus credenciales.");
      playAlarmSound("beep");
    }
  };

  // Helper to convert public VAPID key
  const urlBase64ToUint8Array = (base64String: string) => {
    const padding = "=".repeat((4 - (base64String.length % 4)) % 4);
    const base64 = (base64String + padding)
      .replace(/\-/g, "+")
      .replace(/_/g, "/");

    const rawData = window.atob(base64);
    const outputArray = new Uint8Array(rawData.length);

    for (let i = 0; i < rawData.length; ++i) {
      outputArray[i] = rawData.charCodeAt(i);
    }
    return outputArray;
  };

  const subscribeToPushNotifications = async () => {
    if (!pushSupported) {
      alert("Tu navegador no soporta Notificaciones Push.");
      return;
    }
    setIsPushLoading(true);
    logApiAction("Solicitando permiso de notificaciones...");

    try {
      const permission = await Notification.requestPermission();
      setPushPermission(permission);
      
      if (permission !== "granted") {
        logApiAction("Permiso de notificaciones denegado por el usuario.");
        setIsPushLoading(false);
        speakMessage("Permiso de notificaciones rechazado.");
        return;
      }

      logApiAction("Obteniendo clave pública VAPID...");
      const res = await fetch("/api/push/vapid");
      const { publicKey } = await res.json();

      if (!publicKey) {
        throw new Error("No se pudo obtener la clave VAPID");
      }

      const reg = await navigator.serviceWorker.ready;
      logApiAction("Suscribiendo dispositivo al servicio Push...");
      const sub = await reg.pushManager.subscribe({
        userVisibleOnly: true,
        applicationServerKey: urlBase64ToUint8Array(publicKey)
      });

      setPushSubscription(sub);
      logApiAction("¡Suscrito con éxito a las Notificaciones Push de segundo plano!");
      speakMessage("Notificaciones en segundo plano activadas.");
      playAlarmSound("success");
    } catch (err: any) {
      console.error("Error subscribing to push:", err);
      logApiAction(`Error al activar notificaciones Push: ${err.message || err}`);
      speakMessage("Error al configurar notificaciones.");
    } finally {
      setIsPushLoading(false);
    }
  };

  const unsubscribeFromPushNotifications = async () => {
    if (!pushSubscription) return;
    setIsPushLoading(true);
    try {
      await pushSubscription.unsubscribe();
      setPushSubscription(null);
      logApiAction("Suscripción de notificaciones Push anulada.");
      speakMessage("Notificaciones desactivadas.");
    } catch (err: any) {
      console.error("Error unsubscribing:", err);
      logApiAction(`Error al desactivar notificaciones: ${err.message || err}`);
    } finally {
      setIsPushLoading(false);
    }
  };

  const cancelPushSchedule = () => {
    if (pushSubscription) {
      fetch("/api/push/cancel", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ timerId: "tempo-main-timer" })
      }).catch(err => console.error("Error canceling push:", err));
    }
  };

  // Toggle App Lock Screen
  const triggerManualLock = () => {
    const updatedState = {
      ...state,
      security: { ...state.security, isLocked: true }
    };
    setState(updatedState);
    saveState(updatedState);
    speakMessage("Aplicación bloqueada para tu privacidad.");
  };

  // Active Profile details
  const activeProfile = state.profiles.find(p => p.id === state.activeProfileId) || state.profiles[0];
  const activeBlock = activeProfile?.blocks[activeBlockIndex] || activeProfile?.blocks[0];

  const simulateGoogleCalendarEvent = (session: ProductivitySession) => {
    const start = new Date(new Date(session.completedAt).getTime() - session.durationMinutes * 60 * 1000).toISOString();
    const end = session.completedAt;

    logApiAction(`POST https://www.googleapis.com/calendar/v3/calendars/primary/events`);
    logApiAction(`Payload: { summary: "Tempo: ${session.blockName}", start: "${start}", end: "${end}" }`);
    
    setCalendarSyncSuccess(`Bloque "${session.blockName}" sincronizado automáticamente en Google Calendar.`);
    setTimeout(() => setCalendarSyncSuccess(null), 6000);
  };

  // Handle completion of a study or break block
  const handleTimerCompletion = () => {
    setIsTimerRunning(false);
    stopAmbientSound();
    playAlarmSound("success");
    cancelPushSchedule();
    
    const isStudy = activeBlock.type === "study";
    const title = isStudy ? "¡Bloque de Enfoque Terminado!" : "¡Descanso Terminado!";
    const body = isStudy 
      ? `Completaste "${activeBlock.name}" de ${activeBlock.duration} minutos.`
      : `El descanso finalizó. Prepárate para el siguiente bloque.`;

    // Show HTML5 desktop push notifications
    if (typeof window !== "undefined" && "Notification" in window) {
      if (Notification.permission === "granted") {
        new Notification(title, { body, icon: "/favicon.ico" });
      } else if (Notification.permission !== "denied") {
        Notification.requestPermission().then(permission => {
          if (permission === "granted") {
            new Notification(title, { body });
          }
        });
      }
    }

    speakMessage(`${title}. ${body}`);

    if (isStudy) {
      // Save productivity session
      const cleanNotes = finalizeTextInput(timerNotes);
      const newSession: ProductivitySession = {
        id: generateSessionId(),
        profileId: state.activeProfileId,
        blockName: activeBlock.name,
        durationMinutes: activeBlock.duration,
        completedAt: new Date().toISOString(),
        type: "study",
        syncedToGoogleCalendar: false,
        category: selectedCategory,
        notes: cleanNotes || `Sesión completada en perfil ${activeProfile.name}.`
      };

      // Add and auto sync to calendar
      const autoSyncEnabled = state.integrations.googleCalendarAutoSync;
      let syncResult = false;
      
      if (autoSyncEnabled && state.integrations.googleCalendarConnected) {
        // Trigger calendar event post simulation/real API call
        syncResult = true;
        simulateGoogleCalendarEvent(newSession);
      }

      const updatedSessions = [
        ...state.sessions,
        { ...newSession, syncedToGoogleCalendar: syncResult }
      ];

      setState(prev => ({
        ...prev,
        sessions: updatedSessions
      }));
      
      setTimerNotes("");
      logApiAction(`Sesión guardada: "${activeBlock.name}" (${activeBlock.duration} min)`);
    }

    // Auto transition to next block in list
    const nextIdx = (activeBlockIndex + 1) % activeProfile.blocks.length;
    setActiveBlockIndex(nextIdx);
  };

  // Reset timer configuration when active block changes
  useEffect(() => {
    if (activeBlock) {
      setTimeout(() => {
        setTimeLeft(activeBlock.duration * 60);
        setTotalDuration(activeBlock.duration * 60);
      }, 0);
    }
  }, [activeBlockIndex, state.activeProfileId, activeBlock]);

  // Timer Core logic
  useEffect(() => {
    if (isTimerRunning) {
      timerIntervalRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            handleTimerCompletion();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    }

    return () => {
      if (timerIntervalRef.current) clearInterval(timerIntervalRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isTimerRunning, timeLeft, activeBlockIndex]);

  // Google Calendar API Connection & Sync simulation
  const handleConnectCalendar = () => {
    if (state.integrations.googleCalendarConnected) {
      // Toggle off
      setState(prev => ({
        ...prev,
        integrations: {
          ...prev.integrations,
          googleCalendarConnected: false,
          googleCalendarAccessToken: null
        }
      }));
      logApiAction("Google Calendar desvinculado.");
      speakMessage("Cuenta de Google desvinculada.");
    } else {
      // Start implicit OAuth mockup / request
      logApiAction("Iniciando conexión con Google Calendar...");
      setState(prev => ({
        ...prev,
        integrations: {
          ...prev.integrations,
          googleCalendarConnected: true,
          googleCalendarAccessToken: "mock-oauth-token-2026-calendar"
        }
      }));
      logApiAction("Google Calendar conectado con éxito (AccessToken registrado).");
      speakMessage("Conectado con Google Calendar exitosamente.");
    }
  };

  // Notion task sync simulation
  const [newNotionTitle, setNewNotionTitle] = useState("");
  const handleAddNotionTask = () => {
    const cleanTitle = finalizeTextInput(newNotionTitle);
    if (!cleanTitle) return;
    const newTask: NotionTask = {
      id: `notion-${Date.now()}`,
      title: cleanTitle,
      status: "Not Started",
      lastEdited: new Date().toISOString()
    };

    setState(prev => ({
      ...prev,
      integrations: {
        ...prev.integrations,
        notionTasks: [newTask, ...prev.integrations.notionTasks]
      }
    }));
    
    setNewNotionTitle("");
    playAlarmSound("click");
    logApiAction(`POST https://api.notion.com/v1/pages (Creada tarea: "${newTask.title}")`);
  };

  const handleToggleNotionTask = (id: string) => {
    setState(prev => {
      const updated = prev.integrations.notionTasks.map(t => {
        if (t.id === id) {
          const nextStatus: "Not Started" | "Completed" = t.status === "Completed" ? "Not Started" : "Completed";
          logApiAction(`PATCH https://api.notion.com/v1/pages/${id} (Status: ${nextStatus})`);
          return { ...t, status: nextStatus, lastEdited: new Date().toISOString() };
        }
        return t;
      });
      return {
        ...prev,
        integrations: { ...prev.integrations, notionTasks: updated }
      };
    });
  };

  const handleDeleteNotionTask = (id: string) => {
    setState(prev => ({
      ...prev,
      integrations: {
        ...prev.integrations,
        notionTasks: prev.integrations.notionTasks.filter(t => t.id !== id)
      }
    }));
    logApiAction(`DELETE https://api.notion.com/v1/blocks/${id} (Archivada en Notion)`);
  };

  // Trello custom kanban widgets simulation
  const [newTrelloName, setNewTrelloName] = useState("");
  const handleAddTrelloCard = () => {
    const cleanName = finalizeTextInput(newTrelloName);
    if (!cleanName) return;
    const newCard: TrelloCard = {
      id: `trello-${Date.now()}`,
      name: cleanName,
      listName: "Por Hacer"
    };

    setState(prev => ({
      ...prev,
      integrations: {
        ...prev.integrations,
        trelloCards: [...prev.integrations.trelloCards, newCard]
      }
    }));

    setNewTrelloName("");
    playAlarmSound("click");
    logApiAction(`POST https://api.trello.com/1/cards (Creada tarjeta: "${newCard.name}")`);
  };

  const handleMoveTrelloCard = (id: string, targetList: "Por Hacer" | "En Proceso" | "Terminado") => {
    setState(prev => {
      const updated = prev.integrations.trelloCards.map(c => {
        if (c.id === id) {
          logApiAction(`PUT https://api.trello.com/1/cards/${id} (Mover a: ${targetList})`);
          return { ...c, listName: targetList };
        }
        return c;
      });
      return {
        ...prev,
        integrations: { ...prev.integrations, trelloCards: updated }
      };
    });
  };

  // Profile Manager Switch
  const handleProfileSwitch = (profileId: string) => {
    setState(prev => ({
      ...prev,
      activeProfileId: profileId
    }));
    setActiveBlockIndex(0);
    const target = state.profiles.find(p => p.id === profileId);
    if (target) {
      speakMessage(`Cargado perfil de ${target.name}.`);
      logApiAction(`Perfil cambiado a: ${target.name}`);
    }
  };

  // Block Adjuster Config
  const handleBlockDurationChange = (blockId: string, duration: number) => {
    let finalDuration = duration;
    if (isNaN(finalDuration) || finalDuration < 1) finalDuration = 1;
    if (finalDuration > 180) finalDuration = 180;
    setState(prev => {
      const updatedProfiles = prev.profiles.map(p => {
        const updatedBlocks = p.blocks.map(b => {
          if (b.id === blockId) {
            return { ...b, duration: finalDuration };
          }
          return b;
        });
        return { ...p, blocks: updatedBlocks };
      });
      return { ...prev, profiles: updatedProfiles };
    });
    logApiAction(`Duración de bloque ${blockId} ajustada a ${finalDuration} minutos.`);
  };

  const handleBlockNameChange = (blockId: string, name: string) => {
    const cleanName = sanitizeTextInput(name);
    setState(prev => {
      const updatedProfiles = prev.profiles.map(p => {
        if (p.id === prev.activeProfileId) {
          return {
            ...p,
            blocks: p.blocks.map(b => b.id === blockId ? { ...b, name: cleanName } : b)
          };
        }
        return p;
      });
      return { ...prev, profiles: updatedProfiles };
    });
  };

  const handleBlockNameBlur = (blockId: string, name: string) => {
    let finalName = finalizeTextInput(name);
    if (!finalName) finalName = "Bloque de Enfoque";
    setState(prev => {
      const updatedProfiles = prev.profiles.map(p => {
        if (p.id === prev.activeProfileId) {
          return {
            ...p,
            blocks: p.blocks.map(b => b.id === blockId ? { ...b, name: finalName } : b)
          };
        }
        return p;
      });
      return { ...prev, profiles: updatedProfiles };
    });
  };

  const handleBlockColorChange = (blockId: string, color: string) => {
    setState(prev => {
      const updatedProfiles = prev.profiles.map(p => {
        if (p.id === prev.activeProfileId) {
          return {
            ...p,
            blocks: p.blocks.map(b => b.id === blockId ? { ...b, color } : b)
          };
        }
        return p;
      });
      return { ...prev, profiles: updatedProfiles };
    });
  };

  const handleAddBlock = () => {
    const id = `b-${Date.now()}`;
    const presetColors = ['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#06b6d4', '#f97316'];
    const randomColor = presetColors[Math.floor(Math.random() * presetColors.length)];
    
    setState(prev => {
      const activeProfile = prev.profiles.find(p => p.id === prev.activeProfileId);
      if (!activeProfile) return prev;
      
      const updatedProfiles = prev.profiles.map(p => {
        if (p.id === prev.activeProfileId) {
          const newBlock: TimeBlock = {
            id,
            name: 'Nuevo Bloque',
            duration: 25,
            type: p.blocks.length % 2 === 0 ? 'study' : 'break',
            color: randomColor
          };
          return {
            ...p,
            blocks: [...p.blocks, newBlock]
          };
        }
        return p;
      });
      return { ...prev, profiles: updatedProfiles };
    });
    logApiAction("Añadido nuevo bloque de tiempo al perfil.");
    speakMessage("Nuevo bloque de tiempo añadido.");
  };

  const handleDeleteBlock = (blockId: string) => {
    setState(prev => {
      const activeProfile = prev.profiles.find(p => p.id === prev.activeProfileId);
      if (!activeProfile || activeProfile.blocks.length <= 1) return prev;
      
      const updatedProfiles = prev.profiles.map(p => {
        if (p.id === prev.activeProfileId) {
          return {
            ...p,
            blocks: p.blocks.filter(b => b.id !== blockId)
          };
        }
        return p;
      });
      return { ...prev, profiles: updatedProfiles };
    });
    
    // Ensure active block index is safe
    const activeProfile = state.profiles.find(p => p.id === state.activeProfileId);
    if (activeProfile && activeBlockIndex >= activeProfile.blocks.length - 1) {
      setActiveBlockIndex(0);
    }
    logApiAction("Eliminado bloque de tiempo del perfil.");
    speakMessage("Bloque de tiempo eliminado.");
  };

  const handleThemeAccentChange = (accent: "indigo" | "emerald" | "violet" | "rose" | "amber" | "blue" | "cyan") => {
    setState(prev => ({
      ...prev,
      customThemeAccent: accent
    }));
    speakMessage(`Color de acento cambiado a ${accent}.`);
    logApiAction(`Color de acento del tema modificado a: ${accent}`);
  };

  const handleSoundTypeChange = (sound: "synth" | "classic" | "zen" | "arcade") => {
    setState(prev => ({
      ...prev,
      customSoundType: sound
    }));
    speakMessage(`Efecto de alarma cambiado a ${sound}.`);
    logApiAction(`Efecto acústico de alarma modificado a: ${sound}`);
    // Play quick sound sample
    setTimeout(() => {
      playAlarmSound("beep");
    }, 100);
  };

  const handleBackgroundModeChange = (mode: "dark" | "glass" | "retro" | "amoled") => {
    setState(prev => ({
      ...prev,
      customBackgroundMode: mode
    }));
    speakMessage(`Tema de fondo cambiado a ${mode === 'dark' ? 'oscuro' : mode === 'glass' ? 'cristal' : mode === 'retro' ? 'retro terminal' : 'amoled'}.`);
    logApiAction(`Tema de fondo del sistema modificado a: ${mode}`);
  };

  const handleVolumeChange = (vol: number) => {
    setState(prev => ({
      ...prev,
      customVolume: vol
    }));

    if (ambientGainRef.current && !state.customMuted) {
      try {
        const soundType = state.customAmbientSoundType || "none";
        const factor = soundType === "brown" ? 0.45 : soundType === "rain" ? 0.30 : 0.22;
        ambientGainRef.current.gain.setValueAtTime(vol * factor, ambientAudioContextRef.current?.currentTime || 0);
      } catch (e) {
        console.error("Error adjusting volume dynamically:", e);
      }
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !(state.customMuted || false);
    setState(prev => ({
      ...prev,
      customMuted: nextMuted
    }));

    if (ambientGainRef.current) {
      try {
        const vol = nextMuted ? 0 : (state.customVolume !== undefined ? state.customVolume : 0.5);
        const soundType = state.customAmbientSoundType || "none";
        const factor = soundType === "brown" ? 0.45 : soundType === "rain" ? 0.30 : 0.22;
        ambientGainRef.current.gain.setValueAtTime(vol * factor, ambientAudioContextRef.current?.currentTime || 0);
      } catch (e) {
        console.error("Error setting mute dynamically:", e);
      }
    }

    if (nextMuted) {
      logApiAction("Alarmas silenciadas.");
    } else {
      logApiAction("Alarmas reactivadas.");
      setTimeout(() => {
        playAlarmSound("click");
      }, 50);
    }
  };

  const handleAmbientSoundTypeChange = (type: 'none' | 'brown' | 'rain' | 'binaural') => {
    setState(prev => ({
      ...prev,
      customAmbientSoundType: type
    }));
    startAmbientSound(type);
    if (type !== "none") {
      const soundName = type === 'brown' ? 'ruido marrón' : type === 'rain' ? 'simulación de lluvia' : 'pulsos binaurales';
      speakMessage(`Iniciado sonido de ambiente: ${soundName}.`);
      logApiAction(`Sonido ambiental activado: ${type}`);
    } else {
      speakMessage("Sonido de ambiente desactivado.");
      logApiAction("Sonido ambiental desactivado.");
    }
  };

  const handleToggleAutoPlayAmbient = () => {
    const nextAuto = !(state.customAutoPlayAmbient || false);
    setState(prev => ({
      ...prev,
      customAutoPlayAmbient: nextAuto
    }));
    speakMessage(nextAuto ? "Auto-reproducción de sonido de ambiente activada al iniciar el temporizador." : "Auto-reproducción desactivada.");
    logApiAction(`Auto-reproducción de sonido de ambiente: ${nextAuto ? "activado" : "desactivado"}`);
  };

  // Guided Breathing Audio Controls
  const stopBreathingSound = () => {
    if (breathingOscRef.current) {
      try { breathingOscRef.current.stop(); } catch (e) {}
      try { breathingOscRef.current.disconnect(); } catch (e) {}
      breathingOscRef.current = null;
    }
    if (breathingGainRef.current) {
      try { breathingGainRef.current.disconnect(); } catch (e) {}
      breathingGainRef.current = null;
    }
  };

  const playBreathingCue = (phase: 'inhale' | 'hold1' | 'exhale' | 'hold2') => {
    if (typeof window === "undefined") return;
    stopBreathingSound();

    try {
      const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioCtx) return;

      let ctx = ambientAudioContextRef.current;
      if (!ctx || ctx.state === "closed") {
        ctx = new AudioCtx();
        ambientAudioContextRef.current = ctx;
      }
      if (ctx.state === "suspended") ctx.resume();

      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = "sine";

      const isMuted = state.customMuted || false;
      const masterVol = isMuted ? 0 : (state.customVolume !== undefined ? state.customVolume : 0.5);
      const vol = masterVol * 0.18;

      if (phase === "inhale") {
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(320, ctx.currentTime + 4.0);
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(vol, ctx.currentTime + 1.0);
      } else if (phase === "hold1") {
        osc.frequency.setValueAtTime(320, ctx.currentTime);
        gain.gain.setValueAtTime(vol, ctx.currentTime);
        gain.gain.setValueAtTime(vol, ctx.currentTime + 3.0);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 4.0);
      } else if (phase === "exhale") {
        osc.frequency.setValueAtTime(320, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(180, ctx.currentTime + 4.0);
        gain.gain.setValueAtTime(vol, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 4.0);
      } else { // hold2
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.linearRampToValueAtTime(vol * 0.5, ctx.currentTime + 0.5);
        gain.gain.setValueAtTime(vol * 0.5, ctx.currentTime + 3.5);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 4.0);
      }

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 4.0);

      breathingOscRef.current = osc;
      breathingGainRef.current = gain;
    } catch (e) {
      console.error("Breathing audio error", e);
    }
  };

  const startBreathingSession = () => {
    setIsBreathingActive(true);
    setBreathingPhase('inhale');
    setBreathingSeconds(4);
    setBreathingCycles(0);
    speakMessage("Iniciando respiración guiada en caja. Inhala profundamente.");
    if (breathingSoundGuidance) {
      setTimeout(() => {
        playBreathingCue('inhale');
      }, 1000);
    }
    logApiAction("Iniciada sesión de respiración guiada.");
  };

  const stopBreathingSession = () => {
    setIsBreathingActive(false);
    setBreathingPhase('idle');
    setBreathingSeconds(4);
    stopBreathingSound();
    speakMessage("Sesión de respiración finalizada.");
    logApiAction("Finalizada sesión de respiración.");
  };

  useEffect(() => {
    if (isBreathingActive) {
      breathingIntervalRef.current = setInterval(() => {
        setBreathingSeconds(prev => {
          if (prev <= 1) {
            let nextPhase: 'inhale' | 'hold1' | 'exhale' | 'hold2' = 'inhale';
            setBreathingPhase(curr => {
              if (curr === 'inhale') {
                nextPhase = 'hold1';
                speakMessage("Retén el aire.");
                if (breathingSoundGuidance) playBreathingCue('hold1');
              } else if (curr === 'hold1') {
                nextPhase = 'exhale';
                speakMessage("Exhala lentamente.");
                if (breathingSoundGuidance) playBreathingCue('exhale');
              } else if (curr === 'exhale') {
                nextPhase = 'hold2';
                speakMessage("Mantén el vacío.");
                if (breathingSoundGuidance) playBreathingCue('hold2');
              } else {
                nextPhase = 'inhale';
                setBreathingCycles(c => c + 1);
                speakMessage("Inhala profundamente.");
                if (breathingSoundGuidance) playBreathingCue('inhale');
              }
              return nextPhase;
            });
            return 4;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      if (breathingIntervalRef.current) {
        clearInterval(breathingIntervalRef.current);
      }
      stopBreathingSound();
    }

    return () => {
      if (breathingIntervalRef.current) {
        clearInterval(breathingIntervalRef.current);
      }
      stopBreathingSound();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isBreathingActive, breathingSoundGuidance]);

  // Accessibiltiy Config Switch
  const toggleAccessibility = (key: keyof typeof state.accessibility) => {
    setState(prev => {
      const updated = {
        ...prev,
        accessibility: {
          ...prev.accessibility,
          [key]: !prev.accessibility[key]
        }
      };
      if (key === "screenReaderActive" && !prev.accessibility.screenReaderActive) {
        setTimeout(() => speakMessage("Asistente de voz Tempo activado."), 300);
      }
      return updated;
    });
  };

  const handleFontSizeChange = (size: "normal" | "large" | "extra-large") => {
    setState(prev => ({
      ...prev,
      accessibility: { ...prev.accessibility, fontSize: size }
    }));
    speakMessage(`Tamaño de letra cambiado a ${size === 'normal' ? 'normal' : size === 'large' ? 'grande' : 'extra grande'}.`);
  };

  // Security Passcode setup & derivation E2EE
  const handleEnableEncryption = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!encryptionPassword.trim() || encryptionPassword.length < 4) {
      alert("La contraseña para cifrado debe tener al menos 4 caracteres.");
      return;
    }

    setIsLoading(true);
    try {
      const updatedState: AppState = {
        ...state,
        security: {
          ...state.security,
          encryptionEnabled: true,
          encryptionHint: "Base de datos local protegida mediante AES-GCM (256-bit)"
        }
      };
      
      const success = await saveState(updatedState, encryptionPassword);
      if (success) {
        setState(updatedState);
        setEncryptionPassword("");
        setIsLoading(false);
        speakMessage("Cifrado de extremo a extremo activado.");
        logApiAction("Cifrado E2EE local inicializado de manera segura.");
      } else {
        setIsLoading(false);
        alert("Error al intentar aplicar el cifrado local.");
      }
    } catch (e) {
      setIsLoading(false);
      console.error(e);
    }
  };

  const handleDisableEncryption = () => {
    setState(prev => {
      const updated = {
        ...prev,
        security: { ...prev.security, encryptionEnabled: false }
      };
      saveState(updated);
      return updated;
    });
    speakMessage("Cifrado de extremo a extremo desactivado.");
    logApiAction("Base de datos local guardada en texto plano.");
  };

  const handlePasscodeSet = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPIN = newPasscode.trim().replace(/\D/g, "");
    if (cleanPIN.length !== 4) {
      speakMessage("Error: El PIN de resguardo debe tener exactamente 4 números.");
      alert("El PIN debe constar de exactamente 4 números.");
      return;
    }
    setState(prev => {
      const updated = {
        ...prev,
        security: { ...prev.security, passcodeHash: cleanPIN, biometricEnabled: true }
      };
      saveState(updated);
      return updated;
    });
    setNewPasscode("");
    speakMessage("PIN de resguardo establecido con éxito.");
    logApiAction("PIN de autenticación modificado.");
  };

  // Manual export of Encrypted backup file
  const handleExportBackup = async () => {
    try {
      let dataToExport = JSON.stringify(state);
      let filename = "tempo-productividad-backup.json";
      
      if (state.security.encryptionEnabled) {
        // Solicit passcode to generate safe file
        const pass = prompt("Introduce tu contraseña para cifrar el archivo de respaldo exportado:");
        if (!pass) return;
        const { encryptData } = await import("../lib/crypto");
        dataToExport = await encryptData(dataToExport, pass);
        filename = "tempo-productividad-E2EE-backup.enc";
      }

      const blob = new Blob([dataToExport], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = filename;
      link.click();
      URL.revokeObjectURL(url);
      logApiAction(`Archivo de respaldo exportado con éxito: ${filename}`);
      speakMessage("Archivo de respaldo exportado.");
    } catch (e) {
      alert("Error al exportar respaldo.");
    }
  };

  // Weekly stats helper
  const getWeeklyStats = () => {
    // Days array
    const days = ["Dom", "Lun", "Mar", "Mie", "Jue", "Vie", "Sab"];
    const stats = days.map((day, idx) => {
      // Get minutes for study sessions completed on that day of week
      const totalMins = state.sessions
        .filter(s => {
          if (s.type !== "study") return false;
          const d = new Date(s.completedAt);
          return d.getDay() === idx;
        })
        .reduce((sum, s) => sum + s.durationMinutes, 0);

      return { day, minutes: totalMins };
    });

    // Rotate array so current day is last
    const currentDayIdx = new Date().getDay();
    const rotated = [...stats.slice(currentDayIdx + 1), ...stats.slice(0, currentDayIdx + 1)];
    return rotated;
  };

  const weeklyStats = getWeeklyStats();
  const maxMins = Math.max(...weeklyStats.map(d => d.minutes), 60);

  // Dynamic streak and favorite category helpers
  const getStreakDays = () => {
    const studySessions = state.sessions.filter(s => s.type === "study");
    if (studySessions.length === 0) return 0;

    const uniqueDates = Array.from(
      new Set(
        studySessions
          .map(s => {
            try {
              return new Date(s.completedAt).toISOString().split("T")[0];
            } catch (e) {
              return "";
            }
          })
          .filter(Boolean)
      )
    ).sort();

    if (uniqueDates.length === 0) return 0;

    const todayStr = new Date().toISOString().split("T")[0];
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split("T")[0];

    const lastActiveDateStr = uniqueDates[uniqueDates.length - 1];

    if (lastActiveDateStr !== todayStr && lastActiveDateStr !== yesterdayStr) {
      return 0;
    }

    let streak = 1;
    const dates = uniqueDates.map(d => new Date(d + "T12:00:00"));

    for (let i = dates.length - 1; i > 0; i--) {
      const diffTime = Math.abs(dates[i].getTime() - dates[i - 1].getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      if (diffDays === 1) {
        streak++;
      } else if (diffDays > 1) {
        break;
      }
    }
    return streak;
  };

  const getFavoriteCategory = () => {
    const studySessions = state.sessions.filter(s => s.type === "study");
    if (studySessions.length === 0) return "Ninguna";
    const counts: Record<string, number> = {};
    studySessions.forEach(s => {
      counts[s.category] = (counts[s.category] || 0) + s.durationMinutes;
    });
    let maxCat = "Ninguna";
    let maxMinsCount = 0;
    Object.entries(counts).forEach(([cat, mins]) => {
      if (mins > maxMinsCount) {
        maxMinsCount = mins;
        maxCat = cat;
      }
    });
    return maxCat === "Ninguna" ? "Ninguna" : `${maxCat} (${maxMinsCount}m)`;
  };

  const handleSaveManualSession = () => {
    if (!manualBlockName.trim()) {
      alert("Por favor introduce un nombre para el bloque.");
      return;
    }
    if (manualDuration <= 0 || manualDuration > 180) {
      alert("Por favor introduce una duración válida entre 1 y 180 minutos.");
      return;
    }

    const cleanBlockName = finalizeTextInput(manualBlockName);
    const cleanNotes = finalizeTextInput(manualNotes);

    const newSession: ProductivitySession = {
      id: generateSessionId(),
      profileId: state.activeProfileId,
      blockName: cleanBlockName,
      durationMinutes: manualDuration,
      completedAt: new Date().toISOString(),
      type: "study",
      syncedToGoogleCalendar: false,
      category: manualCategory,
      notes: cleanNotes || `Sesión manual registrada en perfil ${activeProfile.name}.`
    };

    const updatedSessions = [...state.sessions, newSession];

    setState(prev => ({
      ...prev,
      sessions: updatedSessions
    }));

    setManualBlockName("");
    setManualNotes("");
    setManualDuration(25);
    setShowManualLog(false);

    playAlarmSound("success");
    speakMessage("Sesión manual registrada correctamente.");
    logApiAction(`Sesión manual guardada: "${cleanBlockName}" (${manualDuration} min)`);
  };

  const handleDeleteSession = (id: string) => {
    if (!window.confirm("¿Estás seguro de que quieres eliminar esta sesión del historial?")) {
      return;
    }
    const updatedSessions = state.sessions.filter(s => s.id !== id);
    setState(prev => ({
      ...prev,
      sessions: updatedSessions
    }));
    playAlarmSound("beep");
    speakMessage("Sesión eliminada.");
    logApiAction("Sesión eliminada del historial.");
  };

  // Formatted timer outputs
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  // Toggle active block types (short-cut helper)
  const handleSkipBlock = () => {
    playAlarmSound("click");
    stopAmbientSound();
    const nextIdx = (activeBlockIndex + 1) % activeProfile.blocks.length;
    setActiveBlockIndex(nextIdx);
    setIsTimerRunning(false);
    speakMessage("Bloque de tiempo omitido.");
    cancelPushSchedule();
  };

  const handleResetTimer = () => {
    playAlarmSound("click");
    stopAmbientSound();
    if (activeBlock) {
      setTimeLeft(activeBlock.duration * 60);
      setTotalDuration(activeBlock.duration * 60);
    }
    setIsTimerRunning(false);
    speakMessage("Temporizador reiniciado.");
    cancelPushSchedule();
  };

  const toggleTimer = async () => {
    const nextRunning = !isTimerRunning;
    setIsTimerRunning(nextRunning);
    playAlarmSound("click");
    speakMessage(nextRunning ? "Iniciando temporizador" : "Temporizador pausado");

    if (state.customAutoPlayAmbient && (state.customAmbientSoundType || "none") !== "none") {
      if (nextRunning) {
        startAmbientSound();
      } else {
        stopAmbientSound();
      }
    }

    // Push Notification scheduling
    if (pushSubscription) {
      if (nextRunning) {
        const title = activeBlock.type === "study" ? "¡Bloque de Enfoque Terminado!" : "¡Descanso Terminado!";
        const body = activeBlock.type === "study" 
          ? `Completaste "${activeBlock.name}" de ${activeBlock.duration} minutos.`
          : `El descanso finalizó. Prepárate para el siguiente bloque.`;
        
        logApiAction("Programando alerta Push en segundo plano...");
        try {
          await fetch("/api/push/schedule", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              timerId: "tempo-main-timer",
              subscription: pushSubscription,
              title,
              message: body,
              delaySeconds: timeLeft
            })
          });
          logApiAction(`Alerta Push programada para dentro de ${Math.round(timeLeft / 60)} minutos.`);
        } catch (err: any) {
          console.error("Error scheduling push:", err);
          logApiAction(`Error de red programando Push: ${err.message || err}`);
        }
      } else {
        // Cancel scheduled notification if paused
        logApiAction("Cancelando alerta Push en segundo plano...");
        try {
          await fetch("/api/push/cancel", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ timerId: "tempo-main-timer" })
          });
        } catch (err) {
          console.error("Error canceling push:", err);
        }
      }
    }
  };

  // Keyboard Shortcuts Refs & Effect
  const toggleTimerRef = useRef(toggleTimer);
  const handleResetTimerRef = useRef(handleResetTimer);
  const handleSkipBlockRef = useRef(handleSkipBlock);

  useEffect(() => {
    toggleTimerRef.current = toggleTimer;
    handleResetTimerRef.current = handleResetTimer;
    handleSkipBlockRef.current = handleSkipBlock;
  });

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Ignore if user is typing in form controls
      if (
        document.activeElement?.tagName === "INPUT" ||
        document.activeElement?.tagName === "TEXTAREA" ||
        document.activeElement?.hasAttribute("contenteditable")
      ) {
        return;
      }

      switch (e.code) {
        case "Space":
          e.preventDefault(); // Prevent page scroll on spacebar press
          toggleTimerRef.current();
          break;
        case "ArrowRight":
          e.preventDefault();
          handleSkipBlockRef.current();
          break;
        case "ArrowLeft":
          e.preventDefault();
          handleResetTimerRef.current();
          break;
        default:
          break;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  // Generate Reports URLs
  const getCSVReportUrl = () => {
    const encodedSessions = encodeURIComponent(JSON.stringify(state.sessions));
    return `/api/reports/csv?profile=${encodeURIComponent(activeProfile.name)}&sessions=${encodedSessions}`;
  };

  const getPDFReportUrl = () => {
    const encodedSessions = encodeURIComponent(JSON.stringify(state.sessions));
    return `/api/reports/pdf?profile=${encodeURIComponent(activeProfile.name)}&sessions=${encodedSessions}`;
  };

  // Accessibility Style modifiers
  const accessibilityClassFontSize = 
    state.accessibility.fontSize === "large" ? "text-lg font-medium" : 
    state.accessibility.fontSize === "extra-large" ? "text-xl font-semibold" : "";

  const accessibilityClassContainer = 
    state.accessibility.highContrast 
      ? "bg-white text-black contrast-150 border-4 border-black" 
      : "bg-[#09090B] text-slate-100";

  const isHighContrast = state.accessibility.highContrast;

  // Custom visual theme selection (automatic light/dark based on system media or system settings)
  const [themeMode, setThemeMode] = useState<"dark" | "light">("dark");
  useEffect(() => {
    if (typeof window !== "undefined") {
      const media = window.matchMedia("(prefers-color-scheme: dark)");
      setTimeout(() => {
        setThemeMode(media.matches ? "dark" : "light");
      }, 0);
      const listener = (e: MediaQueryListEvent) => {
        setThemeMode(e.matches ? "dark" : "light");
      };
      media.addEventListener("change", listener);
      return () => media.removeEventListener("change", listener);
    }
  }, []);

  // UI Loadings
  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#09090B] flex flex-col items-center justify-center text-white font-sans">
        <RefreshCw className="w-12 h-12 text-indigo-500 animate-spin mb-4" />
        <p className="text-slate-400 font-mono text-sm">Cargando base de datos local cifrada...</p>
      </div>
    );
  }

  // E2EE Lock / Unlock Barrier Screen
  if (isEncrypted) {
    return (
      <div className="min-h-screen bg-[#09090B] flex flex-col items-center justify-center p-4 text-white font-sans relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px]"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-[#0F0F12]/80 backdrop-blur-md border border-white/5 rounded-3xl p-8 max-w-md w-full shadow-[0_0_50px_rgba(99,102,241,0.15)] relative overflow-hidden"
        >
          <div className="absolute top-0 left-0 w-full h-1 bg-indigo-500 shadow-[0_0_15px_rgba(99,102,241,0.5)]" />
          
          <div className="flex flex-col items-center text-center mb-6">
            <div className="p-4 bg-indigo-500/10 rounded-full text-indigo-400 mb-4 border border-indigo-500/20">
              <Lock className="w-10 h-10" />
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-white">Acceso Cifrado E2EE</h1>
            <p className="text-sm text-slate-400 mt-2">
              Esta base de datos de productividad local está blindada de extremo a extremo con AES-GCM. Introduce tu contraseña maestra de descifrado.
            </p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block mb-2">Contraseña Maestra</label>
              <div className="relative">
                <input
                  type="password"
                  placeholder="••••••••"
                  className="w-full bg-black/40 border border-white/5 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 text-center font-mono tracking-widest text-sm"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handlePasscodeUnlock()}
                />
              </div>
              {unlockError && (
                <div className="flex items-center gap-2 text-rose-400 text-xs mt-2 justify-center bg-rose-500/10 py-2 rounded-lg border border-rose-500/20">
                  <AlertCircle className="w-4 h-4" />
                  <span>{unlockError}</span>
                </div>
              )}
            </div>

            <button
              onClick={handlePasscodeUnlock}
              className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl shadow-lg shadow-indigo-500/20 hover:shadow-indigo-500/30 transition-all flex items-center justify-center gap-2 cursor-pointer text-sm uppercase tracking-wider"
            >
              <Unlock className="w-5 h-5" />
              <span>Descifrar Base de Datos</span>
            </button>

            <div className="text-center pt-2">
              <button 
                onClick={() => {
                  if (confirm("¿Estás seguro de que deseas restablecer por completo la base de datos? Se perderá todo el historial.")) {
                    resetLocalData();
                    window.location.reload();
                  }
                }}
                className="text-xs text-slate-500 hover:text-slate-300 transition-colors"
              >
                Restablecer base de datos limpia
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  // Biometric Barrier Lock screen
  if (state.security.isLocked || showBiometricScan) {
    return (
      <div className="min-h-screen bg-[#09090B] flex flex-col items-center justify-center p-4 text-white font-sans relative">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-emerald-500/10 rounded-full blur-[100px]"></div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-[#0F0F12]/80 backdrop-blur-md border border-white/5 rounded-3xl p-8 max-w-sm w-full text-center shadow-[0_0_50px_rgba(16,185,129,0.15)] relative"
        >
          <div className="p-4 bg-emerald-500/10 rounded-full text-emerald-400 w-20 h-20 mx-auto flex items-center justify-center border border-emerald-500/20 mb-6 shadow-[0_0_15px_rgba(16,185,129,0.3)]">
            <Fingerprint className={`w-12 h-12 ${biometricScanning ? "animate-pulse scale-110" : ""}`} />
          </div>

          <h2 className="text-xl font-bold tracking-tight text-white">Identificación Requerida</h2>
          <p className="text-sm text-slate-400 mt-2 mb-8">
            Verificación biométrica obligatoria para proteger tu privacidad de accesos no autorizados.
          </p>

          <div className="space-y-4">
            <button
              onClick={handleBiometricAuth}
              disabled={biometricScanning}
              className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-xl transition-all shadow-md shadow-emerald-900/30 flex items-center justify-center gap-2 cursor-pointer text-sm uppercase tracking-wider"
            >
              {biometricScanning ? (
                <>
                  <RefreshCw className="w-5 h-5 animate-spin" />
                  <span>Escaneando Identidad...</span>
                </>
              ) : (
                <>
                  <Fingerprint className="w-5 h-5" />
                  <span>Verificar con TouchID / FaceID</span>
                </>
              )}
            </button>

            <div className="border-t border-white/5 pt-4 mt-4 space-y-3">
              <div className="flex flex-col gap-1">
                <label className="text-xs text-slate-400 block font-semibold">PIN de Resguardo</label>
                <p className="text-[10px] text-slate-500">Ingresa tu clave de 4 dígitos para acceder</p>
              </div>
              <div className="flex flex-col gap-2 justify-center max-w-[200px] mx-auto">
                <input
                  type="password"
                  maxLength={4}
                  placeholder="••••"
                  className={`w-full bg-black/40 border ${lockScreenPINError ? 'border-rose-500/50 focus:border-rose-500' : 'border-white/5 focus:border-emerald-500'} rounded-xl py-2.5 text-center text-white tracking-[0.5em] font-mono text-xl focus:outline-none transition-all shadow-inner`}
                  value={lockScreenPIN}
                  onChange={(e) => {
                    const val = e.target.value.replace(/\D/g, "");
                    setLockScreenPIN(val);
                    if (val.length === 4) {
                      handleLockScreenPINSubmit(val);
                    }
                  }}
                  autoFocus
                />
                
                {lockScreenPINError && (
                  <motion.p 
                    initial={{ opacity: 0, y: -2 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[11px] text-rose-400 font-semibold mt-1 flex items-center justify-center gap-1 bg-rose-500/10 border border-rose-500/20 py-1 px-2 rounded-lg"
                  >
                    <span>⚠️</span> {lockScreenPINError}
                  </motion.p>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  const accent = state.customThemeAccent || "indigo";
  const bgMode = state.customBackgroundMode || "dark";
  const accentStyle = ACCENT_MAP[accent] || ACCENT_MAP.indigo;
  const bgStyle = BG_MAP[bgMode] || BG_MAP.dark;

  const resolvedAccessibilityContainer = 
    state.accessibility.highContrast 
      ? "bg-white text-black contrast-150 border-4 border-black" 
      : `${bgStyle.container} ${bgMode === 'retro' ? 'retro-scrollbar' : ''}`;

  return (
    <div className={`min-h-screen ${resolvedAccessibilityContainer} ${accessibilityClassFontSize} transition-all duration-300 font-sans pb-12 relative overflow-hidden`}>
      
      {/* Immersive Zen Mode View */}
      <AnimatePresence>
        {isZenMode && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className="fixed inset-0 z-[200] bg-[#090a0f] text-white flex flex-col items-center justify-between p-8 sm:p-12 overflow-hidden"
          >
            {/* Ambient Background Glows */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              <div className="absolute -top-40 -left-40 w-96 h-96 bg-purple-500/10 rounded-full filter blur-[120px]" />
              <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-cyan-500/10 rounded-full filter blur-[120px]" />
              <div className="absolute top-1/4 right-10 w-80 h-80 bg-indigo-500/10 rounded-full filter blur-[150px]" />
              <div className="absolute bottom-1/4 left-10 w-80 h-80 bg-rose-500/5 rounded-full filter blur-[150px]" />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-500/5 rounded-full filter blur-[180px]" />
              
              {/* Elegant Grid Background */}
              <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] opacity-30" />
            </div>

            {/* Header: Brand Name & Close/Exit Button */}
            <div className="w-full flex items-center justify-between z-10">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-lg bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <Clock className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-xs font-mono font-bold uppercase tracking-widest text-slate-300">Tempo Pro <span className="text-indigo-400">Zen</span></span>
              </div>

              <button
                onClick={() => {
                  setIsZenMode(false);
                  playAlarmSound("click");
                  speakMessage("Modo inmersivo finalizado.");
                }}
                className="flex items-center gap-1.5 py-1.5 px-4 rounded-xl bg-white/5 border border-white/5 hover:border-white/10 hover:bg-white/10 transition-all text-xs font-bold uppercase tracking-wider text-slate-300 cursor-pointer"
              >
                <Minimize2 className="w-3.5 h-3.5 text-indigo-400" />
                <span>Salir Zen</span>
              </button>
            </div>

            {/* Center Content: Huge Timer & Waves */}
            <div className="flex flex-col items-center justify-center max-w-lg w-full text-center z-10 space-y-8 flex-1">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-[10px] font-bold font-mono uppercase tracking-widest text-indigo-400 mb-3 animate-pulse">
                  {activeBlock.type === "study" ? "Enfoque Profundo" : "Descanso Regenerativo"}
                </span>
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">{activeBlock.name}</h1>
                {timerNotes && (
                  <p className="text-xs text-slate-400 italic mt-2 font-mono">&quot;{timerNotes}&quot;</p>
                )}
              </div>

              {/* Immersive Circular Timer Display */}
              <div className="relative w-72 h-72 sm:w-80 sm:h-80 flex items-center justify-center">
                <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="46" className="stroke-white/5" strokeWidth="3" fill="transparent" />
                  <circle
                    cx="50"
                    cy="50"
                    r="46"
                    className="stroke-indigo-500 drop-shadow-[0_0_15px_rgba(99,102,241,0.6)] transition-all duration-300"
                    strokeWidth="3.5"
                    strokeDasharray="289"
                    strokeDashoffset={totalDuration > 0 ? 289 - (289 * timeLeft) / totalDuration : 289}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>

                {/* Pulsing breathing bubble in the center of the timer */}
                <motion.div 
                  className="absolute w-60 h-60 rounded-full border border-white/5 bg-black/40 backdrop-blur-xl flex flex-col items-center justify-center"
                  animate={{
                    scale: isTimerRunning ? [1, 1.03, 1] : 1,
                    borderColor: isTimerRunning ? ["rgba(255,255,255,0.05)", "rgba(99,102,241,0.2)", "rgba(255,255,255,0.05)"] : "rgba(255,255,255,0.05)"
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <span className="text-6xl sm:text-7xl font-extrabold font-mono tracking-tighter text-white">
                    {formatTime(timeLeft)}
                  </span>
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-widest block mt-2">
                    restantes
                  </span>
                </motion.div>
              </div>

              {/* Audio visualizer */}
              <div className="w-full max-w-sm">
                <WaveVisualizer 
                  isActive={isTimerRunning || isAmbientPlaying} 
                  colorClass="text-indigo-400" 
                />
              </div>

              {/* Mini Controls */}
              <div className="flex items-center gap-4">
                <button
                  onClick={handleResetTimer}
                  title="Reiniciar"
                  className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  onClick={() => { toggleTimer(); }}
                  className="p-6 rounded-3xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 hover:scale-105 active:scale-95 transition-all cursor-pointer"
                >
                  {isTimerRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                </button>

                <button
                  onClick={handleSkipBlock}
                  title="Omitir"
                  className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-white/10 text-slate-400 hover:text-white transition-all cursor-pointer"
                >
                  <span className="text-xs font-bold font-mono">SKIP</span>
                </button>
              </div>
            </div>

            {/* Footer: Quick Ambient Sound Selector & Status */}
            <div className="w-full flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/5 pt-6 z-10">
              <div className="flex items-center gap-3">
                <span className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">Sonido Ambiental:</span>
                <div className="flex gap-1.5">
                  {(["none", "brown", "rain", "binaural"] as const).map(amb => {
                    const activeSound = state.customAmbientSoundType || "none";
                    const isSndActive = activeSound === amb;
                    return (
                      <button
                        key={amb}
                        onClick={() => {
                          let type = amb;
                          setState(prev => ({
                            ...prev,
                            customAmbientSoundType: type
                          }));
                          playAlarmSound("click");
                          startAmbientSound(type);
                          if (type !== "none") {
                            speakMessage(`Sonido ambiental ${type} activado`);
                          } else {
                            speakMessage(`Sonido ambiental desactivado`);
                          }
                        }}
                        className={`py-1 px-2.5 rounded-lg text-[9px] font-bold uppercase tracking-wider border transition-all cursor-pointer ${
                          isSndActive 
                            ? "bg-indigo-600/20 text-indigo-400 border-indigo-500/30" 
                            : "bg-white/5 text-slate-400 border-transparent hover:border-white/5"
                        }`}
                      >
                        {amb === "none" ? "Mudo" : amb === "brown" ? "Marrón" : amb === "rain" ? "Lluvia" : "Pulsos"}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Motivational message */}
              <div className="flex items-center gap-1.5 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-widest">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>Tú tienes el control del tiempo</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Ambient background accent glow if not high contrast */}
      {!state.accessibility.highContrast && (
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <div className={`absolute top-0 right-1/4 w-[400px] h-[400px] rounded-full filter blur-[150px] opacity-20 transition-all duration-700 ${accentStyle.ambient}`} />
          <div className="absolute bottom-1/4 left-10 w-[300px] h-[300px] bg-emerald-500/10 rounded-full filter blur-[120px] opacity-10" />
        </div>
      )}

      {/* Dynamic System Info & Offline Resilient Banner */}
      <div className={`w-full py-2 px-6 text-xs font-mono flex items-center justify-between transition-colors duration-300 relative z-10 ${
        isOnline 
          ? (isHighContrast ? "bg-black text-white" : `bg-black/80 ${bgStyle.mutedText} border-b ${bgStyle.borderClass}`) 
          : "bg-amber-600 text-amber-950 font-bold"
      }`}>
        <div className="flex items-center gap-2">
          {isOnline ? (
            <>
              <motion.div
                className="wifi-indicator flex items-center justify-center"
                animate={pulseIndicator ? {
                  scale: [1, 1.3, 1],
                  filter: ["drop-shadow(0px 0px 0px rgba(52, 211, 153, 0))", "drop-shadow(0px 0px 8px rgba(52, 211, 153, 0.8))", "drop-shadow(0px 0px 0px rgba(52, 211, 153, 0))"],
                } : {}}
                transition={{
                  duration: 1.2,
                  repeat: pulseIndicator ? Infinity : 0,
                  ease: "easeInOut"
                }}
              >
                <Wifi className="w-4 h-4 text-emerald-400" />
              </motion.div>
              <span className="uppercase tracking-widest text-[10px] font-bold text-emerald-400">Modo Online Sincronizado</span>
            </>
          ) : (
            <>
              <motion.div
                className="wifi-indicator flex items-center justify-center"
                animate={pulseIndicator ? {
                  scale: [1, 1.3, 1],
                  filter: ["drop-shadow(0px 0px 0px rgba(245, 158, 11, 0))", "drop-shadow(0px 0px 8px rgba(245, 158, 11, 0.8))", "drop-shadow(0px 0px 0px rgba(245, 158, 11, 0))"],
                } : {}}
                transition={{
                  duration: 1.2,
                  repeat: pulseIndicator ? Infinity : 0,
                  ease: "easeInOut"
                }}
              >
                <WifiOff className="w-4 h-4 text-amber-950 animate-bounce" />
              </motion.div>
              <span className="uppercase tracking-widest text-[10px] font-bold">Modo Offline: Almacenamiento Local Activo</span>
            </>
          )}
        </div>
        <div className="flex items-center gap-4 text-[10px] uppercase font-bold tracking-wider">
          {state.security.encryptionEnabled && (
            <span className={`flex items-center gap-1 ${accentStyle.text} ${accentStyle.glow} ${accentStyle.bgLight} px-2 py-0.5 rounded border ${accentStyle.borderLight}`}>
              <Lock className="w-3 h-3" /> Cifrado AES-GCM
            </span>
          )}
          <span className="text-slate-500">Tema: {bgMode === 'retro' ? 'Retro' : bgMode === 'glass' ? 'Cristal' : bgMode === 'amoled' ? 'Amoled' : 'Oscuro'}</span>
          <span className="hidden sm:inline text-slate-500">GMT-7 (2026)</span>
        </div>
      </div>

      {/* Main Container Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-6 relative z-10">
        
        {/* Dashboard Title Header */}
        <header className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8 border-b pb-6 ${bgStyle.borderClass}`}>
          <div>
            <div className="flex items-center gap-3">
              <div className={`w-8 h-8 rounded-lg ${accentStyle.bg} flex items-center justify-center ${accentStyle.glow} overflow-hidden`}>
                <img src="/icon.svg" className="w-full h-full object-cover" alt="Tempo Pro" referrerPolicy="no-referrer" />
              </div>
              <h1 id="app-title" className={`text-2xl font-bold tracking-tight ${bgStyle.title} uppercase font-sans`}>
                TEMPO<span className={`${accentStyle.text} font-extrabold`}>PRO</span>
              </h1>
              <span className={`text-[10px] font-mono font-bold py-0.5 px-2.5 rounded ${accentStyle.bgLight} ${accentStyle.text} border ${accentStyle.borderLight}`}>v1.1</span>
            </div>
            <p className={`${bgStyle.subText} text-xs mt-1`}>
              Plataforma de alta productividad inmersiva con cifrado extremo a extremo de resguardo local.
            </p>
          </div>

          {/* Quick Controls */}
          <div className="flex items-center gap-3">
            {/* Quick Profile Selector */}
            <div className={`flex items-center gap-1.5 bg-black/50 border ${bgStyle.borderClass} rounded-xl p-1`}>
              {state.profiles.map(p => (
                <button
                  key={p.id}
                  onClick={() => handleProfileSwitch(p.id)}
                  title={`Perfil: ${p.name}`}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    state.activeProfileId === p.id 
                      ? `${accentStyle.bg} text-white ${accentStyle.glow}` 
                      : `${bgStyle.subText} hover:text-slate-200 hover:bg-white/5`
                  }`}
                >
                  <span>{p.avatar}</span>
                  <span className="hidden lg:inline">{p.name.split(" ")[0]}</span>
                </button>
              ))}
            </div>

            {/* Quick Lock */}
            <button
              onClick={triggerManualLock}
              title="Bloquear pantalla temporalmente"
              className={`p-2.5 rounded-xl bg-black/50 hover:bg-white/5 border ${bgStyle.borderClass} ${bgStyle.subText} hover:text-white transition-all cursor-pointer shadow-sm`}
            >
              <Lock className="w-4 h-4" />
            </button>

            {/* Config modal toggler */}
            <button
              onClick={() => {
                setShowConfig(!showConfig);
                playAlarmSound("click");
              }}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border font-bold transition-all cursor-pointer text-xs uppercase tracking-wider ${
                showConfig 
                  ? "bg-white/10 border-white/20 text-white shadow-[0_0_15px_rgba(255,255,255,0.05)]" 
                  : `bg-black/50 hover:bg-white/5 border-${bgStyle.borderClass} text-slate-300`
              }`}
            >
              <Settings className="w-4 h-4" />
              <span>Configuración</span>
            </button>
          </div>
        </header>

        {/* Global Auto Sync Toast Notification */}
        <AnimatePresence>
          {calendarSyncSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="mb-6 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs py-3 px-4 rounded-xl flex items-center justify-between gap-4"
            >
              <div className="flex items-center gap-2">
                <Check className="w-4 h-4 animate-bounce text-emerald-400" />
                <span>{calendarSyncSuccess}</span>
              </div>
              <button 
                className="text-[10px] font-bold underline cursor-pointer" 
                onClick={() => setCalendarSyncSuccess(null)}
              >
                Cerrar
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Configuration Overlay panel */}
        <AnimatePresence>
          {showConfig && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className={`${bgStyle.card} rounded-3xl p-6 mb-8 overflow-hidden backdrop-blur-md shadow-2xl`}
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                
                {/* Column 1: Time Block Durations & Customization */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                    <Sliders className={`w-4 h-4 ${accentStyle.text}`} />
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-300">Bloques y Flujos</h3>
                  </div>
                  <p className="text-xs text-slate-500">
                    Edita nombres, colores, duraciones o añade bloques al perfil <span className={`font-semibold ${accentStyle.text}`}>{activeProfile.name}</span>.
                  </p>
                  <div className="space-y-3 pt-1 max-h-[300px] overflow-y-auto pr-1 custom-scrollbar">
                    {activeProfile.blocks.map(b => (
                      <div key={b.id} className="bg-black/30 p-3 rounded-2xl border border-white/5 space-y-2.5">
                        <div className="flex items-center justify-between gap-2">
                          {/* Block editable name */}
                          <input
                            type="text"
                            className="bg-transparent text-xs text-slate-200 font-semibold border-b border-transparent hover:border-white/10 focus:border-indigo-500 focus:outline-none max-w-[140px] px-1 py-0.5 rounded transition-all"
                            value={b.name}
                            onChange={(e) => handleBlockNameChange(b.id, e.target.value)}
                            onBlur={(e) => handleBlockNameBlur(b.id, e.target.value)}
                            title="Haz clic para renombrar el bloque"
                          />
                          {/* Block Delete if count > 1 */}
                          {activeProfile.blocks.length > 1 && (
                            <button
                              onClick={() => handleDeleteBlock(b.id)}
                              className="text-slate-500 hover:text-rose-400 p-1 rounded-md hover:bg-white/5 transition-colors cursor-pointer"
                              title="Eliminar este bloque"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>

                        <div className="flex items-center justify-between gap-4">
                          {/* Color Palette Selector */}
                          <div className="flex items-center gap-1">
                            {['#3b82f6', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#06b6d4'].map(c => (
                              <button
                                key={c}
                                onClick={() => handleBlockColorChange(b.id, c)}
                                className="w-3.5 h-3.5 rounded-full transition-transform hover:scale-125 focus:outline-none"
                                style={{ backgroundColor: c, border: b.color === c ? '1.5px solid white' : 'none' }}
                                title={`Seleccionar color ${c}`}
                              />
                            ))}
                          </div>

                          {/* Duration input */}
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              min={1}
                              max={180}
                              className="w-14 bg-black/40 border border-white/5 text-center py-1 rounded-lg text-xs font-semibold focus:outline-none focus:border-indigo-500 text-white"
                              value={b.duration}
                              onChange={(e) => handleBlockDurationChange(b.id, parseInt(e.target.value) || 1)}
                            />
                            <span className="text-[10px] text-slate-500 font-mono">min</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  <button
                    onClick={handleAddBlock}
                    className="w-full bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs font-bold py-2 rounded-xl flex items-center justify-center gap-1.5 cursor-pointer transition-colors mt-2"
                  >
                    <Plus className="w-4 h-4" />
                    <span>Añadir Bloque de Tiempo</span>
                  </button>
                </div>

                {/* Column 2: Advanced Accessibility settings */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                    <Accessibility className={`w-4 h-4 ${accentStyle.text}`} />
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-300">Accesibilidad Avanzada</h3>
                  </div>
                  <div className="space-y-4 pt-1">
                    {/* Font Size Toggle */}
                    <div>
                      <span className="text-xs text-slate-400 block mb-1.5 font-medium">Tamaño de Fuente</span>
                      <div className="grid grid-cols-3 gap-1 bg-black/40 p-1 rounded-lg text-[10px] font-bold border border-white/5">
                        {(['normal', 'large', 'extra-large'] as const).map(sz => (
                          <button
                            key={sz}
                            onClick={() => handleFontSizeChange(sz)}
                            className={`py-1 rounded cursor-pointer ${
                              state.accessibility.fontSize === sz 
                                ? `${accentStyle.bg} text-white shadow-[0_0_8px_rgba(99,102,241,0.3)]` 
                                : "text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {sz === 'normal' ? 'Normal' : sz === 'large' ? 'Grande' : 'Súper'}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* High contrast switch */}
                    <label className="flex items-center justify-between cursor-pointer p-2 rounded-xl bg-black/30 border border-white/5">
                      <div>
                        <span className="text-xs text-slate-300 font-medium block">Alto Contraste</span>
                        <span className="text-[10px] text-slate-500">Colores contrastados rígidos</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={state.accessibility.highContrast}
                        onChange={() => toggleAccessibility("highContrast")}
                        className="rounded border-white/10 bg-black text-indigo-600 focus:ring-indigo-500"
                      />
                    </label>

                    {/* Speech Assistant switch */}
                    <label className="flex items-center justify-between cursor-pointer p-2 rounded-xl bg-black/30 border border-white/5">
                      <div>
                        <span className="text-xs text-slate-300 font-medium block">Asistente de Voz TTS</span>
                        <span className="text-[10px] text-slate-500">Lee eventos en voz alta</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={state.accessibility.screenReaderActive}
                        onChange={() => toggleAccessibility("screenReaderActive")}
                        className="rounded border-white/10 bg-black text-indigo-600 focus:ring-indigo-500"
                      />
                    </label>

                    {/* Reduced motion */}
                    <label className="flex items-center justify-between cursor-pointer p-2 rounded-xl bg-black/30 border border-white/5">
                      <div>
                        <span className="text-xs text-slate-300 font-medium block">Animación Reducida</span>
                        <span className="text-[10px] text-slate-500">Reduce transiciones visuales</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={state.accessibility.reducedMotion}
                        onChange={() => toggleAccessibility("reducedMotion")}
                        className="rounded border-white/10 bg-black text-indigo-600 focus:ring-indigo-500"
                      />
                    </label>
                  </div>
                </div>

                {/* Column 3: E2EE Sync & Biometrics */}
                <div className="space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-white/5">
                    <Database className="w-4 h-4 text-emerald-400" />
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-300">Cifrado E2EE y Respaldos</h3>
                  </div>

                  {/* Encryption Settings form */}
                  {state.security.encryptionEnabled ? (
                    <div className="bg-emerald-500/5 p-3 rounded-xl border border-emerald-500/20 space-y-3">
                      <div className="text-xs text-emerald-400 font-semibold flex items-center gap-1.5">
                        <Lock className="w-3.5 h-3.5" />
                        <span>Cifrado Local AES-GCM Activo</span>
                      </div>
                      <p className="text-[10px] text-slate-500">
                        Tus datos se guardan en el navegador de manera segura. Si borras cookies no podrás recuperar sin clave o respaldo.
                      </p>
                      <button
                        onClick={handleDisableEncryption}
                        className="w-full bg-black/40 hover:bg-black/60 border border-white/5 text-xs text-rose-400 font-bold py-2 rounded-lg cursor-pointer"
                      >
                        Desactivar Cifrado Local
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleEnableEncryption} className="bg-black/30 p-3 rounded-xl border border-white/5 space-y-2">
                      <label className="text-xs text-slate-400 block font-semibold">Cifrar con Contraseña Local (E2EE)</label>
                      <input
                        type="password"
                        placeholder="Contraseña Maestra..."
                        className="w-full bg-black/40 border border-white/5 rounded-lg py-1.5 px-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                        value={encryptionPassword}
                        onChange={(e) => setEncryptionPassword(e.target.value)}
                      />
                      <button
                        type="submit"
                        className={`w-full ${accentStyle.bg} ${accentStyle.bgHover} text-white text-xs font-bold py-2 rounded-lg cursor-pointer transition-colors`}
                      >
                        Activar Cifrado E2EE
                      </button>
                    </form>
                  )}

                  {/* Biometrics Setup */}
                  <div className="bg-black/30 p-4 rounded-xl border border-white/5 space-y-4">
                    <div className="flex items-center gap-2">
                      <Fingerprint className="w-4 h-4 text-indigo-400" />
                      <span className="text-xs font-semibold text-slate-300">Autenticación Biométrica (TouchID/FaceID)</span>
                    </div>

                    {/* Biometrics Status */}
                    <div className="space-y-1.5 text-[11px] bg-black/20 p-2.5 rounded-lg border border-white/5">
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">PIN de Resguardo:</span>
                        {state.security.passcodeHash ? (
                          <span className="text-emerald-400 font-semibold flex items-center gap-1">
                            <Check className="w-3 h-3" /> Configurado
                          </span>
                        ) : (
                          <span className="text-amber-500 font-semibold">No configurado</span>
                        )}
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-slate-400">Lector Biométrico:</span>
                        {state.security.biometricRegistered ? (
                          <span className="text-emerald-400 font-semibold flex items-center gap-1" title={state.security.biometricCredentialName}>
                            <Check className="w-3 h-3" /> Enlazado
                          </span>
                        ) : (
                          <span className="text-slate-500">No enlazado</span>
                        )}
                      </div>
                    </div>

                    {/* Biometrics Action Buttons */}
                    {state.security.biometricRegistered ? (
                      <button
                        onClick={handleDeregisterBiometric}
                        className="w-full bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-bold py-2 rounded-lg cursor-pointer transition-colors"
                      >
                        Desvincular Dispositivo Biométrico
                      </button>
                    ) : (
                      <button
                        onClick={handleRegisterBiometric}
                        className={`w-full ${accentStyle.bg} ${accentStyle.bgHover} text-white text-xs font-bold py-2 rounded-lg cursor-pointer transition-colors flex items-center justify-center gap-1.5`}
                      >
                        <Fingerprint className="w-3.5 h-3.5" />
                        <span>Enlazar TouchID / FaceID</span>
                      </button>
                    )}

                    {/* PIN Form */}
                    <form onSubmit={handlePasscodeSet} className="space-y-2 pt-2 border-t border-white/5">
                      <label className="text-[10px] text-slate-400 block font-semibold uppercase tracking-wider">Establecer / Cambiar PIN (4 dígitos)</label>
                      <div className="flex gap-2">
                        <input
                          type="password"
                          maxLength={4}
                          placeholder="1234"
                          className="flex-1 bg-black/40 border border-white/5 rounded-lg py-1.5 px-3 text-center font-mono tracking-widest text-xs text-white focus:outline-none focus:border-indigo-500"
                          value={newPasscode}
                          onChange={(e) => setNewPasscode(e.target.value.replace(/\D/g, ""))}
                        />
                        <button
                          type="submit"
                          className="bg-black/50 hover:bg-black/75 text-xs px-4 py-1.5 rounded-lg border border-white/5 font-bold text-white cursor-pointer transition-colors"
                        >
                          Guardar PIN
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Backup export */}
                  <button
                    onClick={handleExportBackup}
                    className="w-full bg-black/30 hover:bg-black/50 border border-white/5 text-xs text-slate-300 font-bold py-2.5 rounded-xl flex items-center justify-center gap-2 cursor-pointer transition-colors"
                  >
                    <Download className={`w-3.5 h-3.5 ${accentStyle.text}`} />
                    <span>Exportar Respaldo Cifrado (.json)</span>
                  </button>

                </div>

              </div>

              {/* Personalization Section */}
              <div className="border-t border-white/5 pt-6 mt-6">
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-300 mb-4 flex items-center gap-2">
                  <Palette className={`w-4 h-4 ${accentStyle.text}`} />
                  <span>Personalización del Entorno</span>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
                  {/* Theme Accent Picker */}
                  <div>
                    <label className="text-xs text-slate-400 block mb-2 font-medium">Color de Acento del Tema</label>
                    <div className="flex flex-wrap gap-2">
                      {(["indigo", "emerald", "violet", "rose", "amber", "blue", "cyan"] as const).map(acc => {
                        const style = ACCENT_MAP[acc];
                        const isActive = (state.customThemeAccent || "indigo") === acc;
                        return (
                          <button
                            key={acc}
                            onClick={() => handleThemeAccentChange(acc)}
                            title={`Acento ${acc}`}
                            className={`w-7 h-7 rounded-full border transition-all cursor-pointer flex items-center justify-center ${style.bg} ${
                              isActive ? "border-white scale-110 shadow-lg" : "border-transparent opacity-60 hover:opacity-100 hover:scale-105"
                            }`}
                          >
                            {isActive && <Check className="w-3.5 h-3.5 text-white" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Background Mode Selector */}
                  <div>
                    <label className="text-xs text-slate-400 block mb-2 font-medium">Fondo de Pantalla</label>
                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                      {(["dark", "glass", "retro", "amoled"] as const).map(bg => {
                        const isActive = (state.customBackgroundMode || "dark") === bg;
                        return (
                          <button
                            key={bg}
                            onClick={() => handleBackgroundModeChange(bg)}
                            className={`py-2 px-3 rounded-xl border font-bold text-center cursor-pointer transition-all ${
                              isActive
                                ? "bg-white/10 border-white/25 text-white"
                                : "bg-black/40 hover:bg-black/60 border-white/5 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {bg === "dark" ? "Espacial Oscuro" : bg === "glass" ? "Efecto Cristal" : bg === "retro" ? "Terminal Retro" : "Amoled Puro"}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Sound Type Selector */}
                  <div>
                    <label className="text-xs text-slate-400 block mb-2 font-medium">Efecto de Sonido (Alarma)</label>
                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                      {(["synth", "classic", "zen", "arcade"] as const).map(snd => {
                        const isActive = (state.customSoundType || "synth") === snd;
                        return (
                          <button
                            key={snd}
                            onClick={() => handleSoundTypeChange(snd)}
                            className={`py-2 px-3 rounded-xl border font-bold text-center cursor-pointer transition-all ${
                              isActive
                                ? "bg-white/10 border-white/25 text-white"
                                : "bg-black/40 hover:bg-black/60 border-white/5 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {snd === "synth" ? "Sintetizador" : snd === "classic" ? "Doble Alarma" : snd === "zen" ? "Cuenco Zen" : "Arcade Retro"}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Master Volume and Mute Control */}
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <label className="text-xs text-slate-400 block font-medium">Volumen de Alarma</label>
                      <span className="text-[10px] font-mono font-bold text-slate-400">
                        {state.customMuted ? "SILENCIADO" : `${Math.round((state.customVolume !== undefined ? state.customVolume : 0.5) * 100)}%`}
                      </span>
                    </div>
                    <div className="flex items-center gap-3 bg-black/40 border border-white/5 p-2 rounded-xl">
                      {/* Mute Toggle Button */}
                      <button
                        onClick={handleToggleMute}
                        title={state.customMuted ? "Reactivar sonido" : "Silenciar sonido"}
                        className={`p-1.5 rounded-lg cursor-pointer transition-all ${
                          state.customMuted 
                            ? "bg-rose-500/20 text-rose-400 border border-rose-500/30" 
                            : `bg-white/5 text-slate-300 border border-white/5 hover:text-white`
                        }`}
                      >
                        {state.customMuted ? <VolumeX className="w-4 h-4 shrink-0" /> : <Volume2 className="w-4 h-4 shrink-0" />}
                      </button>

                      {/* Volume Slider Input */}
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={state.customVolume !== undefined ? state.customVolume : 0.5}
                        disabled={state.customMuted}
                        onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                        onMouseUp={() => {
                          if (!state.customMuted) playAlarmSound("click");
                        }}
                        onTouchEnd={() => {
                          if (!state.customMuted) playAlarmSound("click");
                        }}
                        className={`w-full h-1 rounded-lg appearance-none cursor-pointer bg-slate-800 disabled:opacity-30 disabled:cursor-not-allowed`}
                        style={{
                          accentColor: state.customMuted ? 'gray' : {
                            indigo: "#6366f1",
                            emerald: "#10b981",
                            violet: "#8b5cf6",
                            rose: "#f43f5e",
                            amber: "#f59e0b",
                            blue: "#3b82f6",
                            cyan: "#06b6d4"
                          }[accent] || "#6366f1"
                        }}
                      />
                    </div>
                  </div>

                  {/* Ambient Focus Sound Selector */}
                  <div>
                    <label className="text-xs text-slate-400 block mb-2 font-medium">Sonido de Ambiente (Enfoque)</label>
                    <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                      {(["none", "brown", "rain", "binaural"] as const).map(amb => {
                        const isActive = (state.customAmbientSoundType || "none") === amb;
                        return (
                          <button
                            key={amb}
                            onClick={() => handleAmbientSoundTypeChange(amb)}
                            className={`py-2 px-1 rounded-xl border font-bold text-center cursor-pointer transition-all ${
                              isActive
                                ? "bg-white/10 border-white/25 text-white"
                                : "bg-black/40 hover:bg-black/60 border-white/5 text-slate-400 hover:text-slate-200"
                            }`}
                          >
                            {amb === "none" ? "Ninguno" : amb === "brown" ? "Ruido Marrón" : amb === "rain" ? "Lluvia" : "Pulsos Binaurales"}
                          </button>
                        );
                      })}
                    </div>
                    {/* Autoplay check */}
                    <button
                      onClick={handleToggleAutoPlayAmbient}
                      className="flex items-center gap-2 mt-2.5 text-[10px] text-slate-400 hover:text-slate-200 transition-colors cursor-pointer text-left"
                    >
                      <div className={`w-3.5 h-3.5 rounded border flex items-center justify-center shrink-0 transition-colors ${
                        state.customAutoPlayAmbient ? `${accentStyle.bg} border-transparent` : "border-slate-600"
                      }`}>
                        {state.customAutoPlayAmbient && <Check className="w-2.5 h-2.5 text-white" />}
                      </div>
                      <span className="leading-tight">Autoreproducir al iniciar</span>
                    </button>
                  </div>

                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dynamic Interactive Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* LEFT COLUMN: Profiler Info and Active Block Flow */}
          <div className="space-y-8">
            {/* Active profile card */}
            <div className={`${bgStyle.card} rounded-3xl p-6 relative overflow-hidden shadow-sm`}>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <span className="text-3xl bg-black/50 p-2.5 rounded-2xl border border-white/5">{activeProfile.avatar}</span>
                  <div>
                    <span className={`text-[10px] ${bgStyle.mutedText} font-bold uppercase tracking-widest block`}>Perfil de Enfoque</span>
                    <h2 className={`text-base font-bold ${bgStyle.title}`}>{activeProfile.name}</h2>
                  </div>
                </div>
              </div>

              {/* Loop of blocks in active profile */}
              <div className="space-y-2.5 mt-6">
                <span className={`text-[10px] ${bgStyle.mutedText} font-bold block uppercase tracking-widest mb-1`}>Bloques en Rotación</span>
                {activeProfile.blocks.map((block, idx) => {
                  const isActive = idx === activeBlockIndex;
                  return (
                    <button
                      key={block.id}
                      onClick={() => {
                        setActiveBlockIndex(idx);
                        setIsTimerRunning(false);
                        speakMessage(`Seleccionado bloque de tiempo: ${block.name}`);
                        cancelPushSchedule();
                      }}
                      className={`w-full flex items-center justify-between p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                        isActive 
                          ? `bg-black ${accentStyle.border} ${accentStyle.glow} ring-1 ${accentStyle.pulse}` 
                          : "bg-black/20 border-white/5 hover:bg-white/5 hover:border-white/10"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div 
                          className="w-3 h-3 rounded-full shrink-0 animate-pulse" 
                          style={{ backgroundColor: block.color }}
                        />
                        <div className="truncate">
                          <span className={`text-xs block truncate ${isActive ? "text-white font-bold" : "text-slate-400"}`}>
                            {block.name}
                          </span>
                          <span className={`text-[10px] ${bgStyle.mutedText} font-mono`}>
                            {block.type === 'study' ? 'Estudio / Concentración' : 'Descanso'}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center gap-2 font-mono text-xs font-bold shrink-0">
                        <span className={isActive ? `${accentStyle.text} font-extrabold` : "text-slate-500"}>{block.duration}</span>
                        <span className="text-[10px] text-slate-600 font-normal">min</span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Progress to daily goal */}
              <div className={`mt-6 pt-5 border-t ${bgStyle.borderClass}`}>
                <div className="flex justify-between text-xs font-mono font-bold mb-2">
                  <span className={`${bgStyle.subText} text-[10px] uppercase tracking-wider`}>Meta Diaria de Enfoque</span>
                  <span className={`${accentStyle.text}`}>
                    {state.sessions
                      .filter(s => s.type === "study" && new Date(s.completedAt).toDateString() === new Date().toDateString())
                      .reduce((sum, s) => sum + s.durationMinutes, 0)}
                    /{activeProfile.dailyGoalMinutes} min
                  </span>
                </div>
                <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden border border-white/5">
                  <div 
                    className={`h-full transition-all duration-500 ${accentStyle.bg}`}
                    style={{ 
                      width: `${Math.min(100, (state.sessions
                        .filter(s => s.type === "study" && new Date(s.completedAt).toDateString() === new Date().toDateString())
                        .reduce((sum, s) => sum + s.durationMinutes, 0) / activeProfile.dailyGoalMinutes) * 100)}%` 
                      }}
                  />
                </div>
              </div>
            </div>

            {/* Box Breathing Guided Wellness Widget */}
            <div className={`${bgStyle.card} rounded-3xl p-6 relative overflow-hidden shadow-sm border border-white/5`}>
              <div className="flex items-center justify-between pb-3 border-b border-white/5 mb-4">
                <div className="flex items-center gap-2">
                  <Wind className={`w-4 h-4 ${accentStyle.text} animate-pulse`} />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-300">Pausa de Bienestar</span>
                </div>
                <span className={`text-[9px] px-2 py-0.5 rounded-full font-mono font-bold bg-white/5 ${bgStyle.mutedText} border border-white/5`}>
                  RESPIRACIÓN EN CAJA
                </span>
              </div>

              {isBreathingActive ? (
                <div className="flex flex-col items-center justify-center py-4">
                  {/* Outer Pulsing Container */}
                  <div className="relative w-36 h-36 flex items-center justify-center">
                    {/* Ring background */}
                    <div className="absolute inset-0 rounded-full border border-white/5" />
                    
                    {/* Pulsing guided circle */}
                    <motion.div
                      animate={{
                        scale: breathingPhase === 'inhale' ? 1.0 :
                               breathingPhase === 'hold1' ? 1.0 :
                               breathingPhase === 'exhale' ? 0.4 :
                               0.4, // hold2
                      }}
                      transition={{
                        duration: 4,
                        ease: "easeInOut"
                      }}
                      className="absolute inset-2 rounded-full opacity-20 blur-sm"
                      style={{
                        backgroundColor: {
                          indigo: "#6366f1",
                          emerald: "#10b981",
                          violet: "#8b5cf6",
                          rose: "#f43f5e",
                          amber: "#f59e0b",
                          blue: "#3b82f6",
                          cyan: "#06b6d4"
                        }[accent] || "#6366f1"
                      }}
                    />

                    <motion.div
                      animate={{
                        scale: breathingPhase === 'inhale' ? 1.0 :
                               breathingPhase === 'hold1' ? 1.0 :
                               breathingPhase === 'exhale' ? 0.35 :
                               0.35, // hold2
                      }}
                      transition={{
                        duration: 4,
                        ease: "easeInOut"
                      }}
                      className="absolute inset-4 rounded-full border flex flex-col items-center justify-center shadow-lg transition-all"
                      style={{
                        backgroundColor: "rgba(0, 0, 0, 0.4)",
                        borderColor: {
                          indigo: "#6366f1",
                          emerald: "#10b981",
                          violet: "#8b5cf6",
                          rose: "#f43f5e",
                          amber: "#f59e0b",
                          blue: "#3b82f6",
                          cyan: "#06b6d4"
                        }[accent] || "#6366f1"
                      }}
                    >
                      <span className="text-3xl font-extrabold font-mono text-white select-none">
                        {breathingSeconds}
                      </span>
                      <span className="text-[9px] uppercase tracking-wider font-bold text-slate-400 select-none">
                        segundos
                      </span>
                    </motion.div>
                  </div>

                  {/* Active Instruction Text */}
                  <div className="text-center mt-5 h-12">
                    <span className="text-sm font-bold text-white block">
                      {breathingPhase === 'inhale' && "Inhala Profundamente"}
                      {breathingPhase === 'hold1' && "Retén el Aire"}
                      {breathingPhase === 'exhale' && "Exhala Lentamente"}
                      {breathingPhase === 'hold2' && "Mantén en Vacío"}
                    </span>
                    <span className={`text-[10px] ${bgStyle.mutedText} font-mono mt-1 block`}>
                      Ciclos completados: <span className="text-slate-200 font-bold">{breathingCycles}</span>
                    </span>
                  </div>

                  {/* Controls Row */}
                  <div className="flex items-center gap-3 mt-4 w-full">
                    <button
                      onClick={() => setBreathingSoundGuidance(!breathingSoundGuidance)}
                      className={`flex-1 py-2 px-3 rounded-xl border text-xs font-bold transition-all cursor-pointer text-center ${
                        breathingSoundGuidance 
                          ? "bg-white/10 border-white/20 text-white" 
                          : "bg-black/30 border-white/5 text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {breathingSoundGuidance ? "Guía Sonora: SÍ" : "Guía Sonora: NO"}
                    </button>
                    <button
                      onClick={stopBreathingSession}
                      className="py-2 px-4 rounded-xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold hover:bg-rose-500/20 transition-all cursor-pointer"
                    >
                      Detener
                    </button>
                  </div>
                </div>
              ) : (
                <div className="py-2">
                  <p className="text-[11px] leading-relaxed text-slate-400 mb-4">
                    La respiración en caja (4s inhalar, 4s retener, 4s exhalar, 4s vacío) oxigena tu cerebro y calma tu ritmo cardíaco al instante. Ideal para hacer entre bloques de enfoque.
                  </p>
                  
                  <div className="flex items-center justify-between p-3 rounded-2xl bg-black/40 border border-white/5 mb-4">
                    <span className="text-[10px] font-mono font-bold text-slate-400">SONIDO DE GUÍA SINTETIZADO</span>
                    <button
                      onClick={() => {
                        playAlarmSound("click");
                        setBreathingSoundGuidance(!breathingSoundGuidance);
                      }}
                      className={`text-[10px] uppercase font-bold py-1 px-2.5 rounded-lg border transition-all cursor-pointer ${
                        breathingSoundGuidance 
                          ? `bg-indigo-500/20 ${accentStyle.border} ${accentStyle.text}` 
                          : "bg-black/40 border-white/5 text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {breathingSoundGuidance ? "Activado" : "Desactivado"}
                    </button>
                  </div>

                  <button
                    onClick={startBreathingSession}
                    className={`w-full py-3 rounded-2xl font-bold text-xs text-white shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer ${accentStyle.bg} ${accentStyle.bgHover} ${accentStyle.glow}`}
                  >
                    <Wind className="w-4 h-4" />
                    Iniciar Sesión de Calma (16s)
                  </button>
                </div>
              )}
            </div>

            {/* Offline-first Local API logs widget console */}
            <div className={`${bgStyle.card} backdrop-blur-md rounded-3xl p-6 shadow-sm`}>
              <div className={`flex items-center justify-between pb-3 border-b ${bgStyle.borderClass}`}>
                <div className="flex items-center gap-2">
                  <Activity className={`w-4 h-4 ${accentStyle.text}`} />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-300">Logs de Sincronización</span>
                </div>
                <button 
                  onClick={() => setApiLogs([])}
                  className="text-[10px] text-slate-500 hover:text-slate-300 font-bold cursor-pointer uppercase tracking-wider"
                >
                  Limpiar
                </button>
              </div>
              <p className="text-[10px] text-slate-500 mt-2">
                Monitorea en tiempo real las solicitudes a las APIs de Notion, Trello y Google Calendar.
              </p>
              <div className={`mt-4 bg-black/50 rounded-2xl p-4 border border-white/5 font-mono text-[10px] text-slate-400 h-36 overflow-y-auto space-y-1.5 custom-scrollbar`}>
                {apiLogs.length === 0 ? (
                  <span className="text-slate-600 italic block">No hay llamadas recientes a APIs de terceros.</span>
                ) : (
                  apiLogs.map((log, i) => (
                    <div key={i} className={`leading-relaxed border-b ${bgStyle.borderClass} pb-1 last:border-0 truncate`} title={log}>
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* CENTER COLUMN: Central Interactive Progress Timer */}
          <div className={`flex flex-col items-center justify-between ${bgStyle.card} rounded-3xl p-8 relative overflow-hidden shadow-2xl`}>
            
            {/* Absolute Zen Mode Button */}
            <button
              onClick={() => {
                setIsZenMode(true);
                playAlarmSound("click");
                speakMessage("Modo de enfoque inmersivo activado. Respira hondo y concéntrate.");
              }}
              title="Activar Modo Zen Inmersivo"
              className="absolute top-6 right-6 z-20 p-2.5 rounded-xl bg-black/40 border border-white/5 text-slate-400 hover:text-white hover:border-white/10 transition-all cursor-pointer flex items-center gap-1.5 hover:scale-105 active:scale-95"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="text-[9px] font-mono font-bold tracking-wider uppercase">MODO ZEN</span>
            </button>

            {/* Ambient Background decoration depending on active type */}
            <div className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full filter blur-[100px] opacity-25 pointer-events-none transition-colors duration-500 ${
              activeBlock.type === 'study' ? `${accentStyle.ambient}` : "bg-emerald-500/20 shadow-[0_0_100px_rgba(16,185,129,0.2)]"
            }`} />

            <div className="w-full text-center z-10">
              <div className="inline-flex items-center gap-1.5 bg-black/80 border border-white/5 py-1.5 px-4 rounded-full mb-6 shadow-md">
                <span className="relative flex h-2 w-2">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    isTimerRunning ? "bg-rose-400" : `${accentStyle.activeDot}`
                  }`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${
                    isTimerRunning ? "bg-rose-500" : `${accentStyle.text}`
                  }`}></span>
                </span>
                <span className="text-[10px] font-mono text-slate-300 font-bold uppercase tracking-widest">
                  {isTimerRunning ? "Sesión Activa" : "Temporizador en Pausa"}
                </span>
              </div>
              
              <h2 className={`text-xl font-bold tracking-tight ${bgStyle.title} mb-1`}>{activeBlock.name}</h2>
              <span className={`text-[10px] ${bgStyle.mutedText} font-bold block uppercase tracking-widest mb-6`}>
                {activeBlock.type === 'study' ? 'Enfoque / Estudio' : 'Pausa de Descanso'}
              </span>
            </div>

            {/* Circular Progress Design */}
            <div className="relative w-64 h-64 flex items-center justify-center my-4 z-10">
              <svg className="absolute w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                {/* Background Ring */}
                <circle 
                  cx="50" 
                  cy="50" 
                  r="45" 
                  className="stroke-black/50" 
                  strokeWidth="6" 
                  fill="transparent"
                />
                {/* Colored Progress Ring */}
                <circle 
                  cx="50" 
                  cy="50" 
                  r="45" 
                  className={`transition-all duration-300 ${
                    activeBlock.type === 'study' 
                      ? `${accent === "emerald" ? "stroke-emerald-500 drop-shadow-[0_0_12px_rgba(16,185,129,0.8)]" : accent === "violet" ? "stroke-violet-500 drop-shadow-[0_0_12px_rgba(139,92,246,0.8)]" : accent === "rose" ? "stroke-rose-500 drop-shadow-[0_0_12px_rgba(244,63,94,0.8)]" : accent === "amber" ? "stroke-amber-500 drop-shadow-[0_0_12px_rgba(245,158,11,0.8)]" : accent === "blue" ? "stroke-blue-500 drop-shadow-[0_0_12px_rgba(59,130,246,0.8)]" : accent === "cyan" ? "stroke-cyan-500 drop-shadow-[0_0_12px_rgba(6,182,212,0.8)]" : "stroke-indigo-500 drop-shadow-[0_0_12px_rgba(99,102,241,0.8)]"}`
                      : "stroke-emerald-400 drop-shadow-[0_0_12px_rgba(52,211,153,0.8)]"
                  }`} 
                  strokeWidth="6.5" 
                  strokeDasharray="282.7"
                  strokeDashoffset={totalDuration > 0 ? 282.7 - (282.7 * timeLeft) / totalDuration : 282.7}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>

              {/* Big central digits */}
              <div className="text-center">
                <span className="text-5xl font-extrabold font-mono tracking-tighter text-white block">
                  {formatTime(timeLeft)}
                </span>
                <span className="text-[10px] text-slate-500 font-bold uppercase tracking-widest block mt-1">
                  minutos restantes
                </span>
              </div>
            </div>

            {/* Audio Wave Visualizer */}
            <div className="w-full max-w-[200px] z-10 opacity-70">
              <WaveVisualizer 
                isActive={isTimerRunning || isAmbientPlaying} 
                colorClass={activeBlock.type === 'study' ? `${accentStyle.text}` : "text-emerald-400"} 
              />
            </div>

            {/* Category Select (Only for Study) */}
            <div className="w-full z-10 mt-6 space-y-4">
              {activeBlock.type === "study" && (
                <div className="space-y-1.5">
                  <span className={`text-[10px] ${bgStyle.mutedText} font-bold block uppercase tracking-widest`}>Categoría del Bloque</span>
                  <div className="grid grid-cols-4 gap-1.5">
                    {["Programación", "Estudio", "Diseño", "Escritura"].map(cat => (
                      <button
                        key={cat}
                        onClick={() => {
                          setSelectedCategory(cat);
                          playAlarmSound("click");
                        }}
                        className={`py-1.5 rounded-xl text-[10px] font-bold tracking-tight border transition-all cursor-pointer ${
                          selectedCategory === cat 
                            ? `bg-black ${accentStyle.text} ${accentStyle.border} ${accentStyle.glow}` 
                            : "bg-black/20 text-slate-400 border-white/5 hover:border-white/10"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Live Session Notes */}
              {activeBlock.type === "study" && (
                <div className="space-y-1.5">
                  <input
                    type="text"
                    placeholder="Escribe notas cortas de este bloque..."
                    className="w-full bg-black/40 border border-white/5 rounded-2xl py-2 px-3.5 text-xs text-white focus:outline-none focus:border-indigo-500"
                    value={timerNotes}
                    onChange={(e) => setTimerNotes(e.target.value)}
                  />
                </div>
              )}

              {/* Main Play, Pause, Skip Control panel */}
              <div className="flex items-center justify-center gap-4 pt-2">
                <button
                  onClick={handleResetTimer}
                  title="Reiniciar bloque"
                  className={`p-3.5 rounded-2xl bg-black/50 hover:bg-white/5 border ${bgStyle.borderClass} ${bgStyle.subText} hover:text-white transition-all cursor-pointer`}
                >
                  <RotateCcw className="w-4 h-4" />
                </button>

                <button
                  onClick={() => { toggleTimer(); }}
                  className={`p-5 rounded-2xl text-white font-bold transition-all shadow-lg cursor-pointer ${
                    isTimerRunning 
                      ? "bg-amber-600 hover:bg-amber-500 shadow-amber-500/25" 
                      : (activeBlock.type === 'study' ? `${accentStyle.bg} ${accentStyle.bgHover} ${accentStyle.glow}` : "bg-emerald-600 hover:bg-emerald-500 shadow-emerald-500/30")
                  }`}
                >
                  {isTimerRunning ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
                </button>

                <button
                  onClick={handleSkipBlock}
                  title="Omitir este bloque"
                  className={`p-3.5 rounded-2xl bg-black/50 hover:bg-white/5 border ${bgStyle.borderClass} ${bgStyle.subText} hover:text-white transition-all cursor-pointer`}
                >
                  <span className="text-xs font-bold font-mono">SKIP</span>
                </button>
              </div>
            </div>

          </div>

          {/* RIGHT COLUMN: Notion/Trello Widgets & Google Calendar syncing panel */}
          <div className="space-y-8">
            
            {/* Notion Widget Mock */}
            <div className={`${bgStyle.card} rounded-3xl p-6 shadow-sm`}>
              <div className={`flex items-center justify-between pb-3 border-b ${bgStyle.borderClass} mb-4`}>
                <div className="flex items-center gap-2">
                  <ListTodo className={`w-4 h-4 ${accentStyle.text}`} />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-300">Widget Notion</span>
                </div>
                <span className="text-[10px] font-bold text-slate-500 font-mono">DB Sincronizada</span>
              </div>

              {/* Notion form */}
              <div className="flex gap-1.5 mb-3">
                <input
                  type="text"
                  placeholder="Agregar nueva tarea de Notion..."
                  className="flex-1 bg-black/40 border border-white/5 text-xs py-2 px-3.5 rounded-2xl text-white focus:outline-none focus:border-indigo-500"
                  value={newNotionTitle}
                  onChange={(e) => setNewNotionTitle(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddNotionTask()}
                />
                <button
                  onClick={handleAddNotionTask}
                  className="p-2 bg-black/50 hover:bg-black/75 border border-white/5 rounded-2xl text-white cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Notion List */}
              <div className="space-y-2 max-h-[160px] overflow-y-auto pr-1">
                {state.integrations.notionTasks.map(t => (
                  <div key={t.id} className="flex items-center justify-between p-2.5 bg-black/40 rounded-2xl border border-white/5 text-xs">
                    <div className="flex items-center gap-2 min-w-0">
                      <button 
                        onClick={() => handleToggleNotionTask(t.id)}
                        className={`w-4.5 h-4.5 rounded-lg border flex items-center justify-center transition-all cursor-pointer ${
                          t.status === "Completed" 
                            ? `${accentStyle.bg} border-transparent text-white shadow-[0_0_8px_rgba(99,102,241,0.2)]` 
                            : "border-white/10 hover:border-white/20"
                        }`}
                      >
                        {t.status === "Completed" && <Check className="w-3.5 h-3.5 font-bold text-white" />}
                      </button>
                      <span className={`truncate block font-medium ${t.status === 'Completed' ? "line-through text-slate-500" : "text-slate-200"}`}>
                        {t.title}
                      </span>
                    </div>
                    <button 
                      onClick={() => handleDeleteNotionTask(t.id)}
                      className="text-slate-500 hover:text-rose-400 p-1 cursor-pointer transition-colors"
                    >
                      <Trash className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* Trello Board Custom Widget */}
            <div className={`${bgStyle.card} rounded-3xl p-6 shadow-sm`}>
              <div className={`flex items-center justify-between pb-3 border-b ${bgStyle.borderClass} mb-4`}>
                <div className="flex items-center gap-2">
                  <Briefcase className={`w-4 h-4 ${accentStyle.text}`} />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-300">Tablero Trello</span>
                </div>
                <span className="text-[10px] font-bold text-slate-500 font-mono">Widgets de Inicio</span>
              </div>

              {/* Add Trello card */}
              <div className="flex gap-1.5 mb-4">
                <input
                  type="text"
                  placeholder="Añadir tarjeta a Trello..."
                  className="flex-1 bg-black/40 border border-white/5 text-xs py-2 px-3.5 rounded-2xl text-white focus:outline-none focus:border-indigo-500"
                  value={newTrelloName}
                  onChange={(e) => setNewTrelloName(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && handleAddTrelloCard()}
                />
                <button
                  onClick={handleAddTrelloCard}
                  className="p-2 bg-black/50 hover:bg-black/75 border border-white/5 rounded-2xl text-white cursor-pointer transition-colors"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              {/* Dynamic Columns selector for responsive Trello state */}
              <div className="space-y-3 max-h-[180px] overflow-y-auto">
                {state.integrations.trelloCards.map(c => (
                  <div key={c.id} className="p-3 bg-black/40 border border-white/5 rounded-2xl text-xs space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="font-semibold text-slate-200 block truncate">{c.name}</span>
                      <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full ${
                        c.listName === "Por Hacer" ? "bg-amber-500/10 text-amber-400 border border-amber-500/20" :
                        c.listName === "En Proceso" ? `${accentStyle.bgLight} ${accentStyle.text} border ${accentStyle.borderLight}` :
                        "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                      }`}>
                        {c.listName}
                      </span>
                    </div>

                    <div className="flex justify-end gap-1 text-[9px] font-bold pt-1 border-t border-white/5">
                      {c.listName !== "Por Hacer" && (
                        <button 
                          onClick={() => handleMoveTrelloCard(c.id, "Por Hacer")}
                          className="px-2 py-1 bg-black/50 border border-white/5 text-slate-400 rounded-lg cursor-pointer transition-colors"
                        >
                          Hacer
                        </button>
                      )}
                      {c.listName !== "En Proceso" && (
                        <button 
                          onClick={() => handleMoveTrelloCard(c.id, "En Proceso")}
                          className="px-2 py-1 bg-black/50 border border-white/5 text-slate-400 rounded-lg cursor-pointer transition-colors"
                        >
                          Proceso
                        </button>
                      )}
                      {c.listName !== "Terminado" && (
                        <button 
                          onClick={() => handleMoveTrelloCard(c.id, "Terminado")}
                          className="px-2 py-1 bg-emerald-950 border border-emerald-800 text-emerald-400 rounded-lg cursor-pointer transition-colors"
                        >
                          Listo
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Google Calendar sync control card */}
            <div className={`${bgStyle.card} rounded-3xl p-6 shadow-sm`}>
              <div className={`flex items-center justify-between pb-3 border-b ${bgStyle.borderClass} mb-4`}>
                <div className="flex items-center gap-2">
                  <Calendar className={`w-4 h-4 ${accentStyle.text}`} />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-300">Google Calendar</span>
                </div>
                <div className="flex h-2 w-2 relative">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    state.integrations.googleCalendarConnected ? "bg-emerald-400" : "bg-rose-400"
                  }`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${
                    state.integrations.googleCalendarConnected ? "bg-emerald-500" : "bg-rose-500"
                  }`}></span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-slate-500">
                  Registra automáticamente tus bloques completados en Google Calendar.
                </p>

                {/* Connect button */}
                <button
                  onClick={handleConnectCalendar}
                  className={`w-full font-bold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 border cursor-pointer ${
                    state.integrations.googleCalendarConnected
                      ? "bg-black/40 hover:bg-black/60 border-white/5 text-slate-400"
                      : `${accentStyle.bg} ${accentStyle.bgHover} text-white border-transparent ${accentStyle.glow}`
                  }`}
                >
                  <Calendar className="w-4 h-4" />
                  <span>
                    {state.integrations.googleCalendarConnected 
                      ? "Desvincular Cuenta Google" 
                      : "Sincronizar con Google Calendar"}
                  </span>
                </button>

                {/* Auto Sync Toggle */}
                {state.integrations.googleCalendarConnected && (
                  <div className="flex items-center justify-between p-2.5 bg-black/40 rounded-xl border border-white/5">
                    <div>
                      <span className="text-[11px] font-bold text-slate-300 block">Sincronización Automática</span>
                      <span className="text-[9px] text-slate-500 block">Al terminar un bloque de estudio</span>
                    </div>
                    <input
                      type="checkbox"
                      checked={state.integrations.googleCalendarAutoSync}
                      onChange={(e) => {
                        setState(prev => ({
                          ...prev,
                          integrations: { ...prev.integrations, googleCalendarAutoSync: e.target.checked }
                        }));
                        logApiAction(`Config: Sincronización automática de Google Calendar cambiada a ${e.target.checked}`);
                      }}
                      className="rounded border-white/10 bg-black text-indigo-600 focus:ring-indigo-500"
                    />
                  </div>
                )}
              </div>
            </div>

            {/* Background Push Notifications Control Card */}
            <div className={`${bgStyle.card} rounded-3xl p-6 shadow-sm`}>
              <div className={`flex items-center justify-between pb-3 border-b ${bgStyle.borderClass} mb-4`}>
                <div className="flex items-center gap-2">
                  <BellRing className={`w-4 h-4 ${accentStyle.text}`} />
                  <span className="text-xs font-bold uppercase tracking-widest text-slate-300">Alertas en Segundo Plano</span>
                </div>
                <div className="flex h-2 w-2 relative">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
                    pushSubscription ? "bg-emerald-400" : "bg-rose-400"
                  }`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${
                    pushSubscription ? "bg-emerald-500" : "bg-rose-500"
                  }`}></span>
                </div>
              </div>

              <div className="space-y-4">
                <p className="text-xs text-slate-500 leading-relaxed">
                  Recibe avisos del sistema operativo cuando el temporizador finalice, incluso si cierras la pestaña o está en segundo plano (Push API).
                </p>

                {isPushLoading ? (
                  <div className="flex items-center justify-center gap-2 py-2 text-xs text-slate-400">
                    <RefreshCw className="w-4 h-4 animate-spin text-indigo-400" />
                    <span>Configurando...</span>
                  </div>
                ) : !pushSupported ? (
                  <div className="bg-rose-950/40 border border-rose-800/30 rounded-xl p-3 text-center text-xs text-rose-400">
                    Tu navegador o sistema operativo no soporta notificaciones push.
                  </div>
                ) : pushSubscription ? (
                  <div className="space-y-3">
                    <div className="bg-emerald-950/30 border border-emerald-900/30 rounded-xl p-3 text-xs text-emerald-300/95">
                      <div className="font-bold flex items-center gap-1.5 mb-1 text-emerald-400">
                        <Check className="w-3.5 h-3.5" />
                        <span>¡Servicio de Alertas Activo!</span>
                      </div>
                      <p className="text-[10px] text-slate-400 leading-snug">
                        El sistema operativo te notificará inmediatamente cuando se agote el tiempo de estudio o descanso.
                      </p>
                    </div>

                    <button
                      onClick={unsubscribeFromPushNotifications}
                      className="w-full font-bold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 border bg-black/40 hover:bg-black/60 border-white/5 text-slate-400 cursor-pointer"
                    >
                      <Bell className="w-4 h-4" />
                      <span>Desactivar Alertas en Segundo Plano</span>
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={subscribeToPushNotifications}
                    className={`w-full font-bold py-2.5 rounded-xl text-xs transition-all flex items-center justify-center gap-2 border cursor-pointer ${accentStyle.bg} ${accentStyle.bgHover} text-white border-transparent ${accentStyle.glow}`}
                  >
                    <BellRing className="w-4 h-4" />
                    <span>Activar Alertas en Segundo Plano</span>
                  </button>
                )}

                {pushPermission === "denied" && (
                  <p className="text-[10px] text-rose-400 text-center">
                    Permiso denegado. Por favor, reestablece los permisos de notificaciones en el candado de la barra del navegador para activarlo.
                  </p>
                )}
              </div>
            </div>

          </div>

        </div>

        {/* BOTTOM SECTION: Performance Analytics Dashboard & Report Export Panel */}
        <section className={`${bgStyle.card} backdrop-blur-md rounded-3xl p-8 mt-8 shadow-2xl`}>
          <div className={`flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6 border-b ${bgStyle.borderClass} mb-8`}>
            <div>
              <div className="flex items-center gap-2.5">
                <TrendingUp className={`w-5 h-5 ${accentStyle.text}`} />
                <h2 className={`text-lg font-bold tracking-tight ${bgStyle.title} uppercase font-sans`}>Análisis de Rendimiento</h2>
              </div>
              <p className="text-slate-500 text-xs mt-1">
                Progreso semanal detallado e informes exportables compatibles con sistemas de terceros.
              </p>
            </div>

            {/* Print and Export Buttons */}
            <div className="flex items-center gap-2">
              <a
                href={getCSVReportUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => logApiAction("Exportado reporte en formato CSV")}
                className="flex items-center gap-2 bg-black/40 hover:bg-black/60 border border-white/5 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4 text-emerald-400" />
                <span>Exportar CSV</span>
              </a>

              <a
                href={getPDFReportUrl()}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => logApiAction("Exportado reporte en formato PDF/HTML")}
                className="flex items-center gap-2 bg-black/40 hover:bg-black/60 border border-white/5 py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-300 hover:text-white transition-all cursor-pointer"
              >
                <FileText className="w-4 h-4 text-rose-400" />
                <span>Exportar PDF</span>
              </a>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            
            {/* Column 1: Weekly custom SVG Chart */}
            <div className="md:col-span-2 space-y-4">
              <span className={`text-[10px] ${bgStyle.mutedText} font-bold block uppercase tracking-widest`}>Minutos de Enfoque Semanal</span>
              
              {/* Graphic bars container */}
              <div className="bg-black/30 border border-white/5 rounded-3xl p-6 shadow-inner">
                <div className="flex items-end justify-between h-48 gap-3 sm:gap-6 pt-4">
                  {weeklyStats.map((stat, idx) => {
                    const pct = (stat.minutes / maxMins) * 100;
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-2 group h-full justify-end">
                        <div className={`text-[9px] font-mono font-bold ${accentStyle.text} opacity-0 group-hover:opacity-100 transition-opacity`}>
                          {stat.minutes}m
                        </div>
                        {/* Interactive Bar */}
                        <div className="w-full bg-black/40 rounded-lg overflow-hidden h-full flex flex-col justify-end border border-white/5">
                          <motion.div
                            initial={{ height: 0 }}
                            animate={{ height: `${pct}%` }}
                            transition={{ duration: 0.6, ease: "easeOut" }}
                            className={`w-full rounded-md transition-all ${
                              pct > 75 ? `${accentStyle.bg} ${accentStyle.glow}` :
                              pct > 40 ? `${accentStyle.bg} opacity-70` :
                              stat.minutes > 0 ? "bg-slate-600" : "bg-transparent"
                            }`}
                          />
                        </div>
                        <span className="text-[10px] font-mono font-bold text-slate-500">{stat.day}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Column 2: Total historic statistics summary list */}
            <div className="space-y-4">
              <span className={`text-[10px] ${bgStyle.mutedText} font-bold block uppercase tracking-widest`}>Métricas Acumuladas</span>
              
              <div className="space-y-2.5">
                <div className="p-4 bg-black/30 border border-white/5 rounded-2xl flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-500 font-bold uppercase tracking-widest block text-[9px] mb-0.5">Total Sesiones</span>
                    <span className="text-base font-extrabold text-white">
                      {state.sessions.filter(s => s.type === "study").length} sesiones
                    </span>
                  </div>
                  <span className="text-xl bg-black/40 p-2 rounded-xl border border-white/5">🏆</span>
                </div>

                <div className="p-4 bg-black/30 border border-white/5 rounded-2xl flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-500 font-bold uppercase tracking-widest block text-[9px] mb-0.5">Minutos Totales</span>
                    <span className="text-base font-extrabold text-white">
                      {state.sessions
                        .filter(s => s.type === "study")
                        .reduce((sum, s) => sum + s.durationMinutes, 0)} min
                    </span>
                  </div>
                  <span className="text-xl bg-black/40 p-2 rounded-xl border border-white/5">🔥</span>
                </div>

                <div className="p-4 bg-black/30 border border-white/5 rounded-2xl flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-500 font-bold uppercase tracking-widest block text-[9px] mb-0.5">Racha Actual</span>
                    <span className="text-base font-extrabold text-white">
                      {getStreakDays()} {getStreakDays() === 1 ? "Día" : "Días"} Seguidos
                    </span>
                  </div>
                  <span className="text-xl bg-black/40 p-2 rounded-xl border border-white/5">⚡</span>
                </div>

                <div className="p-4 bg-black/30 border border-white/5 rounded-2xl flex items-center justify-between text-xs">
                  <div>
                    <span className="text-slate-500 font-bold uppercase tracking-widest block text-[9px] mb-0.5">Categoría Favorita</span>
                    <span className="text-base font-extrabold text-white">
                      {getFavoriteCategory()}
                    </span>
                  </div>
                  <span className="text-xl bg-black/40 p-2 rounded-xl border border-white/5">🎯</span>
                </div>
              </div>
            </div>

          </div>

          {/* Activity Log Table */}
          <div className="mt-8 pt-6 border-t border-white/5">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4">
              <span className="text-[10px] text-slate-500 font-bold block uppercase tracking-widest">
                {historySearch || historyCategoryFilter !== "all" 
                  ? `Registro de Historial Filtrado (${state.sessions.filter(s => {
                      if (historyCategoryFilter !== "all" && s.category !== historyCategoryFilter) return false;
                      if (historySearch.trim()) {
                        const q = historySearch.toLowerCase();
                        return (s.blockName?.toLowerCase().includes(q) || s.notes?.toLowerCase().includes(q) || s.category?.toLowerCase().includes(q));
                      }
                      return true;
                    }).length} Encontradas)` 
                  : "Registro de Historial Reciente (Últimas 10)"}
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    playAlarmSound("click");
                    setShowManualLog(!showManualLog);
                  }}
                  className={`flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider py-1.5 px-3.5 rounded-lg border transition-all cursor-pointer ${
                    showManualLog 
                      ? `bg-black ${accentStyle.text} ${accentStyle.border}` 
                      : "bg-black/30 text-slate-400 border-white/5 hover:border-white/10"
                  }`}
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Registrar Manual</span>
                </button>
                {state.sessions.length > 0 && (
                  <button
                    onClick={() => {
                      if (window.confirm("¿Estás seguro de que quieres borrar TODO el historial de sesiones? Esta acción es irreversible.")) {
                        setState(prev => ({ ...prev, sessions: [] }));
                        playAlarmSound("beep");
                        speakMessage("Historial de sesiones vaciado.");
                        logApiAction("Historial de sesiones vaciado por el usuario.");
                      }
                    }}
                    className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider py-1.5 px-3.5 rounded-lg border border-red-500/10 bg-red-500/10 text-red-400 hover:bg-red-500/25 transition-all cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Vaciar Historial</span>
                  </button>
                )}
              </div>
            </div>

            {/* Manual Session Log Expandable Form */}
            <AnimatePresence>
              {showManualLog && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="bg-black/40 border border-white/5 rounded-2xl p-5 mb-5 space-y-4 overflow-hidden"
                >
                  <div className="flex items-center justify-between border-b border-white/5 pb-2">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                      <Sparkles className={`w-3.5 h-3.5 ${accentStyle.text}`} />
                      <span>Registrar Sesión de Enfoque Manual</span>
                    </h3>
                    <button 
                      onClick={() => setShowManualLog(false)}
                      className="text-slate-500 hover:text-slate-300 text-xs font-bold cursor-pointer"
                    >
                      Cancelar
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {/* Block Name */}
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Nombre del Bloque</label>
                      <input
                        type="text"
                        placeholder="Ej: Análisis de Métricas, Refactor..."
                        className="w-full bg-black/50 border border-white/5 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                        value={manualBlockName}
                        onChange={e => setManualBlockName(e.target.value)}
                      />
                    </div>

                    {/* Category */}
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Categoría</label>
                      <select
                        className="w-full bg-black/50 border border-white/5 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-indigo-500 cursor-pointer"
                        value={manualCategory}
                        onChange={e => setManualCategory(e.target.value)}
                      >
                        {["Programación", "Estudio", "Diseño", "Escritura"].map(cat => (
                          <option key={cat} value={cat} className="bg-[#141521] text-white">{cat}</option>
                        ))}
                      </select>
                    </div>

                    {/* Duration */}
                    <div className="space-y-1">
                      <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Duración (Minutos)</label>
                      <input
                        type="number"
                        min="1"
                        max="180"
                        className="w-full bg-black/50 border border-white/5 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                        value={manualDuration}
                        onChange={e => setManualDuration(Math.max(1, parseInt(e.target.value) || 0))}
                      />
                    </div>
                  </div>

                  {/* Notes */}
                  <div className="space-y-1">
                    <label className="text-[10px] text-slate-400 font-bold block uppercase tracking-wider">Notas (Opcional)</label>
                    <input
                      type="text"
                      placeholder="Notas descriptivas sobre el bloque completado..."
                      className="w-full bg-black/50 border border-white/5 rounded-xl py-2 px-3 text-xs text-white focus:outline-none focus:border-indigo-500"
                      value={manualNotes}
                      onChange={e => setManualNotes(e.target.value)}
                    />
                  </div>

                  <div className="flex justify-end">
                    <button
                      onClick={handleSaveManualSession}
                      className={`flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider py-2 px-5 rounded-xl ${accentStyle.bg} text-white ${accentStyle.glow} hover:opacity-90 transition-all cursor-pointer`}
                    >
                      <Check className="w-3.5 h-3.5" />
                      <span>Guardar Sesión</span>
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Advanced Filters & Search Bar */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-5 bg-black/20 p-4 rounded-2xl border border-white/5 z-10">
              {/* Search text input */}
              <div className="relative w-full sm:w-80">
                <input
                  type="text"
                  placeholder="Buscar bloque o notas..."
                  value={historySearch}
                  onChange={e => setHistorySearch(e.target.value)}
                  className="w-full bg-black/40 border border-white/5 rounded-xl py-2 pl-3 pr-8 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                {historySearch && (
                  <button 
                    onClick={() => setHistorySearch("")}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs font-bold font-mono cursor-pointer"
                  >
                    ×
                  </button>
                )}
              </div>

              {/* Category Filter selector */}
              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <span className="text-[10px] font-mono font-bold text-slate-500 uppercase tracking-wider">Filtrar por:</span>
                <select
                  value={historyCategoryFilter}
                  onChange={e => setHistoryCategoryFilter(e.target.value)}
                  className="bg-black/40 border border-white/5 rounded-xl py-2 px-3 text-xs text-slate-300 cursor-pointer focus:outline-none focus:border-indigo-500"
                >
                  <option value="all" className="bg-[#141521]">Todas las Categorías</option>
                  <option value="Programación" className="bg-[#141521]">Programación</option>
                  <option value="Estudio" className="bg-[#141521]">Estudio</option>
                  <option value="Diseño" className="bg-[#141521]">Diseño</option>
                  <option value="Escritura" className="bg-[#141521]">Escritura</option>
                </select>
              </div>
            </div>

            <div className="bg-black/30 rounded-2xl border border-white/5 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-black/70 border-b border-white/5">
                      <th className="p-4 text-slate-400 font-bold uppercase tracking-wider text-[10px]">Bloque</th>
                      <th className="p-4 text-slate-400 font-bold uppercase tracking-wider text-[10px]">Categoría</th>
                      <th className="p-4 text-slate-400 font-bold uppercase tracking-wider text-[10px]">Duración</th>
                      <th className="p-4 text-slate-400 font-bold uppercase tracking-wider text-[10px]">Fecha de Finalización</th>
                      <th className="p-4 text-slate-400 font-bold uppercase tracking-wider text-[10px] text-right">Acciones</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {state.sessions.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-slate-600 italic">No hay sesiones registradas aún. ¡Completa tu primer bloque!</td>
                      </tr>
                    ) : (() => {
                      const filtered = state.sessions.filter(session => {
                        if (historyCategoryFilter !== "all" && session.category !== historyCategoryFilter) {
                          return false;
                        }
                        if (historySearch.trim()) {
                          const q = historySearch.toLowerCase();
                          const matchName = session.blockName?.toLowerCase().includes(q) || false;
                          const matchNotes = session.notes?.toLowerCase().includes(q) || false;
                          const matchCategory = session.category?.toLowerCase().includes(q) || false;
                          return matchName || matchNotes || matchCategory;
                        }
                        return true;
                      });

                      if (filtered.length === 0) {
                        return (
                          <tr>
                            <td colSpan={5} className="p-8 text-center text-slate-500 italic">Ninguna sesión coincide con la búsqueda o filtro aplicado.</td>
                          </tr>
                        );
                      }

                      // Show last 10 sessions or up to 20 if actively searching/filtering
                      const displayLimit = (historySearch || historyCategoryFilter !== "all") ? 20 : 10;
                      return filtered.slice(-displayLimit).reverse().map((session) => (
                        <tr key={session.id} className="hover:bg-white/5 transition-colors group">
                          <td className="p-4 font-bold text-white">
                            <div>
                              <span>{session.blockName}</span>
                              {session.notes && (
                                <span className="block text-[10px] font-normal text-slate-500 italic mt-0.5 max-w-xs sm:max-w-md truncate" title={session.notes}>
                                  {session.notes}
                                </span>
                              )}
                            </div>
                          </td>
                          <td className="p-4">
                            <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-white/5 text-slate-300 border border-white/5">
                              {session.category || "General"}
                            </span>
                          </td>
                          <td className={`p-4 ${accentStyle.text} font-mono font-bold shadow-indigo-950/20`}>{session.durationMinutes} min</td>
                          <td className="p-4 text-slate-500">
                            {new Date(session.completedAt).toLocaleString("es-ES", {
                              hour: "2-digit",
                              minute: "2-digit",
                              day: "2-digit",
                              month: "2-digit",
                              year: "numeric"
                            })}
                          </td>
                          <td className="p-4 text-right">
                            <button
                              onClick={() => handleDeleteSession(session.id)}
                              title="Eliminar sesión"
                              className="text-slate-500 hover:text-red-400 p-1.5 rounded-lg hover:bg-red-500/10 transition-colors cursor-pointer"
                            >
                              <Trash className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      ));
                    })()}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* BOTTOM STATUS BAR: Pro theme footer alignment */}
        <footer className="mt-12 h-10 bg-indigo-600 px-6 flex items-center justify-between rounded-xl shadow-lg shadow-indigo-500/20">
          <div className="flex items-center gap-4 text-[10px] font-bold text-indigo-100 tracking-wider uppercase">
            <span>Sincronización Local: Activa</span>
            <div className="w-px h-3 bg-white/20"></div>
            <span>CIFRADO: AES-GCM (256-BIT)</span>
            <div className="w-px h-3 bg-white/20"></div>
            <span>HISTORIAL: {state.sessions.length} SESIONES</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-white animate-pulse"></div>
            <span className="text-[10px] font-bold text-indigo-100 tracking-widest uppercase">RESPALDO TOTAL EN VIVO</span>
          </div>
        </footer>

      </main>

    </div>
  );
}
