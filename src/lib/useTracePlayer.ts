"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import {
  cancelSpeech,
  isSpeechSupported,
  speakText,
  subscribeVoicesChanged,
} from "@/engine/speech";
import type { PlaybackSpeed } from "@/lib/store";

export const SPEED_OPTIONS: readonly PlaybackSpeed[] = [0.5, 1, 1.5, 2, 3, 4];

interface UseTracePlayerOptions {
  totalSteps: number;
  getCaptionText: (index: number) => string;
  captionKey?: string;
  active: boolean;
  initialSpeed?: PlaybackSpeed;
  initialMuted?: boolean;
  voiceURI?: string;
}

export function useTracePlayer({
  totalSteps,
  getCaptionText,
  captionKey = "default",
  active,
  initialSpeed = 1,
  initialMuted = true,
  voiceURI = "",
}: UseTracePlayerOptions) {
  const [stepIndex, setStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState<PlaybackSpeed>(initialSpeed);
  const [muted, setMuted] = useState(initialMuted);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speechAvailable, setSpeechAvailable] = useState(true);
  const [voiceNotice, setVoiceNotice] = useState<string | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  const cancelSpeechRef = useRef<(() => void) | null>(null);
  const getCaptionRef = useRef(getCaptionText);
  useEffect(() => {
    getCaptionRef.current = getCaptionText;
  }, [getCaptionText]);

  const safeIndex = Math.min(stepIndex, Math.max(0, totalSteps - 1));

  useEffect(() => {
    const initTimer = setTimeout(() => {
      const supported = isSpeechSupported();
      setSpeechAvailable(supported);
      if (!supported) {
        setVoiceNotice("Browser voice synthesis is unavailable here; captions remain live.");
      }
    }, 0);
    const unsub = subscribeVoicesChanged((list) => {
      setVoices(list);
      if (list.length > 0) setVoiceNotice(null);
    });
    return () => {
      clearTimeout(initTimer);
      unsub();
      cancelSpeechRef.current?.();
      cancelSpeechRef.current = null;
      cancelSpeech();
    };
  }, []);

  const stopSpeech = useCallback(() => {
    cancelSpeechRef.current?.();
    cancelSpeechRef.current = null;
    cancelSpeech();
    setIsSpeaking(false);
  }, []);

  const speakNow = useCallback(
    (overrideText?: string) => {
      const text = (overrideText ?? getCaptionRef.current(safeIndex)).trim();
      if (!text) return;
      if (!isSpeechSupported()) {
        setSpeechAvailable(false);
        setVoiceNotice("Browser voice synthesis is unavailable here; captions remain live.");
        return;
      }
      setVoiceNotice(null);
      cancelSpeechRef.current?.();
      cancelSpeechRef.current = speakText(text, {
        rate: speed,
        voiceURI,
        onStart: () => setIsSpeaking(true),
        onEnd: () => setIsSpeaking(false),
        onError: (msg) => setVoiceNotice(msg),
      });
    },
    [safeIndex, speed, voiceURI]
  );

  const goToStep = useCallback(
    (next: number) => {
      setIsPlaying(false);
      stopSpeech();
      const clamped = Math.max(0, Math.min(Math.max(0, totalSteps - 1), next));
      setStepIndex(clamped);
    },
    [totalSteps, stopSpeech]
  );

  const togglePlay = useCallback(() => {
    if (!isPlaying && safeIndex >= totalSteps - 1) {
      setStepIndex(0);
      setIsPlaying(true);
      return;
    }
    if (isPlaying) {
      stopSpeech();
      setIsPlaying(false);
      return;
    }
    setIsPlaying(true);
  }, [isPlaying, safeIndex, totalSteps, stopSpeech]);

  const toggleMute = useCallback(() => {
    const nextMuted = !muted;
    setMuted(nextMuted);
    if (nextMuted) {
      stopSpeech();
      setVoiceNotice(null);
    } else if (!isPlaying) {
      // Unlock browser audio policy on click gesture when paused.
      // When playing, the playback effect below starts speech cleanly once (no double-fire cutoff).
      speakNow();
    }
  }, [muted, isPlaying, stopSpeech, speakNow]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    stopSpeech();
  }, [stopSpeech]);

  const resetTo = useCallback(
    (idx = 0) => {
      setIsPlaying(false);
      stopSpeech();
      setStepIndex(idx);
    },
    [stopSpeech]
  );

  // Coordinated playback loop: reads exact caption synchronously for safeIndex so voice
  // never starts with a stale step caption and gets cancelled mid-syllable.
  useEffect(() => {
    if (!isPlaying || !active || totalSteps === 0) return;

    const caption = getCaptionRef.current(safeIndex).trim();
    const isLast = safeIndex >= totalSteps - 1;
    const advance = () => {
      setStepIndex((prev) => (prev < totalSteps - 1 ? prev + 1 : prev));
    };

    if (!muted && isSpeechSupported() && caption) {
      let gapTimer: ReturnType<typeof setTimeout> | null = null;
      const pauseAfterMs = Math.max(180, Math.round(320 / Math.min(speed, 2)));

      cancelSpeechRef.current = speakText(caption, {
        rate: speed,
        voiceURI,
        onStart: () => setIsSpeaking(true),
        onEnd: () => {
          setIsSpeaking(false);
          if (isLast) {
            setIsPlaying(false);
            return;
          }
          gapTimer = setTimeout(advance, pauseAfterMs);
        },
        onError: (msg) => setVoiceNotice(msg),
      });

      return () => {
        if (gapTimer) clearTimeout(gapTimer);
        cancelSpeechRef.current?.();
        cancelSpeechRef.current = null;
        setIsSpeaking(false);
      };
    }

    if (isLast) {
      const stopTimer = setTimeout(() => setIsPlaying(false), 0);
      return () => clearTimeout(stopTimer);
    }

    const intervalMs = Math.max(240, Math.round(1150 / speed));
    const timer = setTimeout(advance, intervalMs);
    return () => clearTimeout(timer);
  }, [isPlaying, active, safeIndex, totalSteps, muted, speed, voiceURI, captionKey]);

  return {
    stepIndex: safeIndex,
    isPlaying,
    speed,
    setSpeed,
    muted,
    toggleMute,
    isSpeaking,
    speechAvailable,
    voiceNotice,
    voices,
    speakNow,
    goToStep,
    togglePlay,
    pause,
    resetTo,
  };
}
