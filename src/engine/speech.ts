export interface SpeechOptions {
  rate?: number;
  voiceURI?: string;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (reason: string) => void;
}

// Keep a module-level reference so Chromium's garbage collector cannot drop active utterances.
let activeUtterance: SpeechSynthesisUtterance | null = null;
let startTimer: ReturnType<typeof setTimeout> | null = null;

/**
 * Checks whether browser SpeechSynthesis is available.
 */
export function isSpeechSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined"
  );
}

/**
 * Lists installed browser voices sorted with English voices first and duplicates removed.
 */
export function getAvailableVoices(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  try {
    const raw = window.speechSynthesis.getVoices();
    const seen = new Set<string>();
    const unique: SpeechSynthesisVoice[] = [];
    for (const voice of raw) {
      const id = voice.voiceURI || `${voice.name}|${voice.lang}`;
      if (seen.has(id)) continue;
      seen.add(id);
      unique.push(voice);
    }
    return unique.sort((a, b) => {
      const aEn = a.lang.toLowerCase().startsWith("en") ? 0 : 1;
      const bEn = b.lang.toLowerCase().startsWith("en") ? 0 : 1;
      if (aEn !== bEn) return aEn - bEn;
      return a.name.localeCompare(b.name);
    });
  } catch {
    return [];
  }
}

/**
 * Chooses the user-selected voice, or a sensible default English voice when installed.
 */
export function pickVoice(voiceURI?: string): SpeechSynthesisVoice | null {
  const voices = getAvailableVoices();
  if (voices.length === 0) return null;
  if (voiceURI) {
    const exact = voices.find((v) => v.voiceURI === voiceURI);
    if (exact) return exact;
  }
  return (
    voices.find((v) => v.lang.toLowerCase() === "en-us" && v.localService) ??
    voices.find((v) => v.lang.toLowerCase().startsWith("en-us")) ??
    voices.find((v) => v.lang.toLowerCase().startsWith("en")) ??
    voices[0] ??
    null
  );
}

/**
 * Subscribes to async browser voice loading (`voiceschanged`) with a short
 * polling fallback for browsers that populate voices lazily without firing the event.
 */
export function subscribeVoicesChanged(cb: (voices: SpeechSynthesisVoice[]) => void): () => void {
  if (!isSpeechSupported()) return () => undefined;

  const emit = () => cb(getAvailableVoices());
  emit();

  const handler = () => emit();
  try {
    window.speechSynthesis.addEventListener?.("voiceschanged", handler);
  } catch {
    // Ignore listener errors in restricted iframes.
  }

  // Poll up to ~3s in case voices load asynchronously without firing voiceschanged.
  let attempts = 0;
  const poll = setInterval(() => {
    attempts++;
    const list = getAvailableVoices();
    if (list.length > 0 || attempts >= 10) {
      if (list.length > 0) cb(list);
      clearInterval(poll);
    }
  }, 300);

  return () => {
    clearInterval(poll);
    try {
      window.speechSynthesis.removeEventListener?.("voiceschanged", handler);
    } catch {
      // Ignore cleanup errors.
    }
  };
}

/**
 * Stops any ongoing narration immediately.
 */
export function cancelSpeech(): void {
  if (startTimer) {
    clearTimeout(startTimer);
    startTimer = null;
  }
  if (activeUtterance) {
    activeUtterance = null;
  }
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore browser speech errors silently when unavailable or restricted.
  }
}

/**
 * Speaks the exact caption text shown on screen and invokes onEnd when finished.
 * Handles Chromium cancel-then-speak drops, stuck `paused` state, GC drops,
 * and silent `onend` omissions with a watchdog timer.
 */
export function speakText(text: string, options: SpeechOptions = {}): () => void {
  const { rate = 1, voiceURI, onStart, onEnd, onError } = options;
  if (!isSpeechSupported()) {
    onError?.("Voice narration is not supported in this browser.");
    onEnd?.();
    return () => undefined;
  }
  if (!text.trim()) {
    onEnd?.();
    return () => undefined;
  }

  const wasSpeaking = (() => {
    try {
      return window.speechSynthesis.speaking || window.speechSynthesis.pending;
    } catch {
      return false;
    }
  })();

  cancelSpeech();

  let settled = false;
  let watchdog: ReturnType<typeof setTimeout> | null = null;

  const clearWatchdog = () => {
    if (watchdog) {
      clearTimeout(watchdog);
      watchdog = null;
    }
  };

  const finish = () => {
    if (settled) return;
    settled = true;
    clearWatchdog();
    activeUtterance = null;
    onEnd?.();
  };

  const clampedRate = Math.min(3, Math.max(0.5, rate));
  const wordCount = Math.max(1, text.trim().split(/\s+/).length);
  const estimatedMs = Math.round(((wordCount / 2.2) * 1000) / clampedRate) + 3000;
  watchdog = setTimeout(finish, Math.min(20_000, Math.max(2500, estimatedMs)));

  const dispatch = () => {
    if (settled) return;
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = clampedRate;
      utterance.volume = 1;
      utterance.lang = "en-US";
      const chosen = pickVoice(voiceURI);
      if (chosen) {
        utterance.voice = chosen;
        utterance.lang = chosen.lang || "en-US";
      }
      activeUtterance = utterance;

      utterance.onstart = () => {
        if (!settled) onStart?.();
      };
      utterance.onend = finish;
      utterance.onerror = (evt) => {
        const errCode = (evt as SpeechSynthesisErrorEvent)?.error;
        if (errCode && errCode !== "canceled" && errCode !== "interrupted") {
          onError?.(`Voice playback blocked or unavailable (${errCode}).`);
        }
        finish();
      };

      window.speechSynthesis.speak(utterance);
      // Double-check Chromium unpause bug immediately after queueing.
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {
      onError?.("Could not start browser voice synthesis.");
      finish();
    }
  };

  // Chromium silently drops `speak()` if invoked on the exact same tick as `cancel()`.
  if (wasSpeaking) {
    startTimer = setTimeout(dispatch, 50);
  } else {
    dispatch();
  }

  return () => {
    settled = true;
    clearWatchdog();
    cancelSpeech();
  };
}
