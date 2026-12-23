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
  captionText: string;
  active: boolean;
  initialSpeed?: PlaybackSpeed;
  initialMuted?: boolean;
  voiceURI?: string;
  onStepChange?: (index: number) => void;
}

export function useTracePlayer({
  totalSteps,
  captionText,
  active,
  initialSpeed = 1,
  initialMuted = true,
  voiceURI = "",
  onStepChange,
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
      const text = (overrideText ?? captionText).trim();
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
    [captionText, speed, voiceURI]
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
    setIsPlaying((prev) => {
      if (prev) stopSpeech();
      return !prev;
    });
  }, [isPlaying, safeIndex, totalSteps, stopSpeech]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const nextMuted = !prev;
      if (nextMuted) {
        stopSpeech();
        setVoiceNotice(null);
      } else {
        // Trigger speech immediately on the user click gesture to unlock browser audio policies.
        speakNow();
      }
      return nextMuted;
    });
  }, [stopSpeech, speakNow]);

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

  const onStepChangeRef = useRef(onStepChange);
  useEffect(() => {
    onStepChangeRef.current = onStepChange;
  }, [onStepChange]);

  useEffect(() => {
    onStepChangeRef.current?.(safeIndex);
  }, [safeIndex]);

  useEffect(() => {
    if (!isPlaying || !active || totalSteps === 0) return;

    const advance = () => {
      setStepIndex((prev) => (prev < totalSteps - 1 ? prev + 1 : prev));
    };

    if (safeIndex >= totalSteps - 1) {
      if (!muted && isSpeechSupported() && captionText.trim()) {
        cancelSpeechRef.current = speakText(captionText, {
          rate: speed,
          voiceURI,
          onStart: () => setIsSpeaking(true),
          onEnd: () => {
            setIsSpeaking(false);
            setIsPlaying(false);
          },
          onError: (msg) => setVoiceNotice(msg),
        });
        return () => {
          cancelSpeechRef.current?.();
          cancelSpeechRef.current = null;
          setIsSpeaking(false);
        };
      }
      const stopTimer = setTimeout(() => setIsPlaying(false), 0);
      return () => clearTimeout(stopTimer);
    }

    if (!muted && isSpeechSupported() && captionText.trim()) {
      let gapTimer: ReturnType<typeof setTimeout> | null = null;
      cancelSpeechRef.current = speakText(captionText, {
        rate: speed,
        voiceURI,
        onStart: () => setIsSpeaking(true),
        onEnd: () => {
          setIsSpeaking(false);
          gapTimer = setTimeout(advance, Math.max(120, Math.round(280 / Math.min(speed, 2))));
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

    const intervalMs = Math.max(180, Math.round(1050 / speed));
    const timer = setTimeout(advance, intervalMs);
    return () => clearTimeout(timer);
  }, [isPlaying, active, safeIndex, totalSteps, muted, speed, voiceURI, captionText]);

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
