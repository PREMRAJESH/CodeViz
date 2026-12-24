export interface SpeechOptions {
  rate?: number;
  voiceURI?: string;
  onStart?: () => void;
  onEnd?: () => void;
  onError?: (reason: string) => void;
}

// Monotonic token guarantees stale callbacks/timers from prior utterances can never interfere.
let activeRunId = 0;
let activeUtterance: SpeechSynthesisUtterance | null = null;
let startTimer: ReturnType<typeof setTimeout> | null = null;
let chunkGapTimer: ReturnType<typeof setTimeout> | null = null;
let keepAliveTimer: ReturnType<typeof setInterval> | null = null;
let watchdogTimer: ReturnType<typeof setTimeout> | null = null;

function clearTimers(): void {
  if (startTimer) {
    clearTimeout(startTimer);
    startTimer = null;
  }
  if (chunkGapTimer) {
    clearTimeout(chunkGapTimer);
    chunkGapTimer = null;
  }
  if (keepAliveTimer) {
    clearInterval(keepAliveTimer);
    keepAliveTimer = null;
  }
  if (watchdogTimer) {
    clearTimeout(watchdogTimer);
    watchdogTimer = null;
  }
}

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
 * Cleans symbols that sound awkward when read verbatim and splits long captions into
 * natural sentence/clause chunks so Chromium's ~15s utterance bug never cuts off speech.
 */
export function splitSpeechChunks(rawText: string, maxLen = 140): string[] {
  const normalized = rawText
    .replace(/\s*→\s*/g, " to ")
    .replace(/\s*⇄\s*/g, " swaps with ")
    .replace(/\s*·\s*/g, ". ")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) return [];
  if (normalized.length <= maxLen) return [normalized];

  // Split on sentence boundaries first.
  const sentences = normalized.match(/[^.!?;]+(?:[.!?;]+|$)/g) ?? [normalized];
  const chunks: string[] = [];

  for (const rawSentence of sentences) {
    const sentence = rawSentence.trim();
    if (!sentence) continue;
    if (sentence.length <= maxLen) {
      chunks.push(sentence);
      continue;
    }

    // Sub-split overly long sentences on commas / em-dashes / colons.
    const clauses = sentence.split(/(?<=[,—:])\s+/);
    let current = "";
    for (const clause of clauses) {
      const part = clause.trim();
      if (!part) continue;
      if (!current) {
        current = part;
      } else if (current.length + 1 + part.length <= maxLen) {
        current = `${current} ${part}`;
      } else {
        chunks.push(current);
        current = part;
      }
    }
    if (current) {
      if (current.length <= maxLen) {
        chunks.push(current);
      } else {
        // Last-resort word wrap for very long unbroken clauses.
        const words = current.split(" ");
        let line = "";
        for (const word of words) {
          if (!line) {
            line = word;
          } else if (line.length + 1 + word.length <= maxLen) {
            line = `${line} ${word}`;
          } else {
            chunks.push(line);
            line = word;
          }
        }
        if (line) chunks.push(line);
      }
    }
  }

  return chunks.length > 0 ? chunks : [normalized];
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
 * Stops any ongoing narration immediately and invalidates pending chunks/callbacks.
 */
export function cancelSpeech(): void {
  activeRunId += 1;
  clearTimers();
  activeUtterance = null;
  if (!isSpeechSupported()) return;
  try {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Ignore browser speech errors silently when unavailable or restricted.
  }
}

/**
 * Speaks the exact caption text shown on screen using a chunked, race-free queue.
 * Fixes Chromium cancel-then-speak drops, 15-second mid-sentence cutoffs, stuck `paused`
 * state, GC drops, and aggressive watchdog termination.
 */
export function speakText(text: string, options: SpeechOptions = {}): () => void {
  const { rate = 1, voiceURI, onStart, onEnd, onError } = options;
  if (!isSpeechSupported()) {
    onError?.("Voice narration is not supported in this browser.");
    onEnd?.();
    return () => undefined;
  }

  const chunks = splitSpeechChunks(text);
  if (chunks.length === 0) {
    onEnd?.();
    return () => undefined;
  }

  const wasBusy = (() => {
    try {
      return window.speechSynthesis.speaking || window.speechSynthesis.pending;
    } catch {
      return false;
    }
  })();

  // Cancel any prior run and claim a fresh monotonic run ID.
  cancelSpeech();
  const runId = activeRunId;
  let settled = false;
  let startedEmitted = false;
  let chunkIdx = 0;

  // Keep neural/cloud voices reliable: clamp TTS rate to [0.5, 2.2].
  const clampedRate = Math.min(2.2, Math.max(0.5, rate));

  const isAlive = () => !settled && runId === activeRunId;

  const armWatchdog = (chunk: string) => {
    if (watchdogTimer) clearTimeout(watchdogTimer);
    const words = Math.max(1, chunk.split(/\s+/).length);
    // Generous estimate (~1.6 words/sec + 4.5s slack) so slow voices never get chopped.
    const ms = Math.round(((words / 1.6) * 1000) / clampedRate) + 4500;
    watchdogTimer = setTimeout(
      () => {
        if (!isAlive()) return;
        // If Chromium is still genuinely speaking this chunk, keep waiting instead of cutting it!
        try {
          if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
            armWatchdog(chunk);
            return;
          }
        } catch {
          // Proceed to finish if browser throws.
        }
        nextChunk();
      },
      Math.min(24_000, Math.max(4500, ms))
    );
  };

  const finishAll = () => {
    if (!isAlive()) return;
    settled = true;
    clearTimers();
    activeUtterance = null;
    onEnd?.();
  };

  const nextChunk = () => {
    if (!isAlive()) return;
    chunkIdx += 1;
    if (chunkIdx >= chunks.length) {
      finishAll();
      return;
    }
    // Brief natural breath between sentences keeps cloud voices from clipping.
    chunkGapTimer = setTimeout(() => {
      if (isAlive()) speakChunk(chunkIdx);
    }, 65);
  };

  const speakChunk = (idx: number) => {
    if (!isAlive()) return;
    const chunk = chunks[idx];
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
      const utterance = new SpeechSynthesisUtterance(chunk);
      utterance.rate = clampedRate;
      utterance.pitch = 1;
      utterance.volume = 1;
      utterance.lang = "en-US";

      const chosen = pickVoice(voiceURI);
      if (chosen) {
        utterance.voice = chosen;
        utterance.lang = chosen.lang || "en-US";
      }

      activeUtterance = utterance;
      armWatchdog(chunk);

      utterance.onstart = () => {
        if (!isAlive()) return;
        armWatchdog(chunk);
        if (!startedEmitted) {
          startedEmitted = true;
          onStart?.();
        }
      };

      // Every spoken word refreshes the watchdog so live speech is never cut off.
      utterance.onboundary = () => {
        if (!isAlive()) return;
        armWatchdog(chunk);
      };

      utterance.onend = () => {
        if (!isAlive()) return;
        if (watchdogTimer) {
          clearTimeout(watchdogTimer);
          watchdogTimer = null;
        }
        nextChunk();
      };

      utterance.onerror = (evt) => {
        if (!isAlive()) return;
        const errCode = (evt as SpeechSynthesisErrorEvent)?.error;
        if (errCode === "canceled" || errCode === "interrupted") {
          return;
        }
        if (errCode) {
          onError?.(`Voice playback blocked or unavailable (${errCode}).`);
        }
        finishAll();
      };

      window.speechSynthesis.speak(utterance);
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {
      onError?.("Could not start browser voice synthesis.");
      finishAll();
    }
  };

  // Gentle Chromium keep-alive prevents silent stall on cloud voices after ~12-15s.
  keepAliveTimer = setInterval(() => {
    if (!isAlive() || !activeUtterance) return;
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    } catch {
      // Ignore keep-alive failures.
    }
  }, 9000);

  // Chromium silently drops or clips the first syllable if speak() fires immediately after cancel().
  if (wasBusy) {
    startTimer = setTimeout(() => {
      if (isAlive()) speakChunk(0);
    }, 90);
  } else {
    speakChunk(0);
  }

  return () => {
    if (runId === activeRunId) {
      settled = true;
      cancelSpeech();
    } else {
      settled = true;
    }
  };
}
