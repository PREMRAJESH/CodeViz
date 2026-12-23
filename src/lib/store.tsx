"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { MotionConfig } from "framer-motion";

export type ThemeMode = "dark" | "light";
export type CodeLanguage = "cpp" | "java" | "python";
export type PlaybackSpeed = 0.5 | 1 | 1.5 | 2 | 3 | 4;
export type NarrationDetail = "short" | "detailed";

export interface AppSettings {
  theme: ThemeMode;
  defaultLanguage: CodeLanguage;
  defaultSpeed: PlaybackSpeed;
  reducedMotion: boolean;
  voiceEnabled: boolean;
  voiceURI: string;
  narrationDetail: NarrationDetail;
}

export interface ProgressState {
  completedIds: string[];
  revisionDueIds: string[];
  lastLessonId: string | null;
  lastLessonStep: number;
  streakDays: number;
  lastActiveDate: string | null;
}

interface PersistedState {
  settings: AppSettings;
  progress: ProgressState;
}

const STORAGE_KEY = "codeviz:state:v1";

const DEFAULT_SETTINGS: AppSettings = {
  theme: "dark",
  defaultLanguage: "cpp",
  defaultSpeed: 1,
  reducedMotion: false,
  voiceEnabled: false,
  voiceURI: "",
  narrationDetail: "short",
};

const DEFAULT_PROGRESS: ProgressState = {
  completedIds: [],
  revisionDueIds: [],
  lastLessonId: null,
  lastLessonStep: 0,
  streakDays: 0,
  lastActiveDate: null,
};

function todayIso(): string {
  return new Date().toISOString().slice(0, 10);
}

function daysBetween(prevIso: string, currIso: string): number {
  const prev = new Date(`${prevIso}T00:00:00Z`).getTime();
  const curr = new Date(`${currIso}T00:00:00Z`).getTime();
  return Math.round((curr - prev) / 86_400_000);
}

function loadState(): PersistedState {
  if (typeof window === "undefined") {
    return { settings: DEFAULT_SETTINGS, progress: DEFAULT_PROGRESS };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { settings: DEFAULT_SETTINGS, progress: DEFAULT_PROGRESS };
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      settings: { ...DEFAULT_SETTINGS, ...(parsed.settings ?? {}) },
      progress: { ...DEFAULT_PROGRESS, ...(parsed.progress ?? {}) },
    };
  } catch {
    return { settings: DEFAULT_SETTINGS, progress: DEFAULT_PROGRESS };
  }
}

interface AppStoreContextValue {
  hydrated: boolean;
  settings: AppSettings;
  progress: ProgressState;
  updateSettings: (patch: Partial<AppSettings>) => void;
  toggleTheme: () => void;
  recordLessonVisit: (lessonId: string, stepIndex?: number) => void;
  toggleCompleted: (id: string) => void;
  toggleRevisionDue: (id: string) => void;
  resetProgress: () => void;
}

const AppStoreContext = createContext<AppStoreContextValue | null>(null);

export function AppStoreProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersistedState>({
    settings: DEFAULT_SETTINGS,
    progress: DEFAULT_PROGRESS,
  });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setState(loadState());
      setHydrated(true);
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  // Apply .dark class and persist whenever settings/progress change after hydration.
  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.classList.toggle("dark", state.settings.theme === "dark");
    }
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Storage quota or privacy mode; keep working in memory.
    }
  }, [state, hydrated]);

  const updateSettings = useCallback((patch: Partial<AppSettings>) => {
    setState((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  }, []);

  const toggleTheme = useCallback(() => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        theme: prev.settings.theme === "dark" ? "light" : "dark",
      },
    }));
  }, []);

  const recordLessonVisit = useCallback((lessonId: string, stepIndex = 0) => {
    setState((prev) => {
      const today = todayIso();
      let streakDays = prev.progress.streakDays;
      const lastDate = prev.progress.lastActiveDate;
      if (!lastDate) {
        streakDays = 1;
      } else if (lastDate !== today) {
        const diff = daysBetween(lastDate, today);
        streakDays = diff === 1 ? streakDays + 1 : 1;
      }
      return {
        ...prev,
        progress: {
          ...prev.progress,
          lastLessonId: lessonId,
          lastLessonStep: stepIndex,
          streakDays,
          lastActiveDate: today,
        },
      };
    });
  }, []);

  const toggleCompleted = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.progress.completedIds.includes(id);
      const completedIds = exists
        ? prev.progress.completedIds.filter((item) => item !== id)
        : [...prev.progress.completedIds, id];
      const today = todayIso();
      let streakDays = prev.progress.streakDays;
      const lastDate = prev.progress.lastActiveDate;
      if (!exists) {
        if (!lastDate) streakDays = 1;
        else if (lastDate !== today) {
          streakDays = daysBetween(lastDate, today) === 1 ? streakDays + 1 : 1;
        }
      }
      return {
        ...prev,
        progress: {
          ...prev.progress,
          completedIds,
          streakDays,
          lastActiveDate: !exists ? today : lastDate,
        },
      };
    });
  }, []);

  const toggleRevisionDue = useCallback((id: string) => {
    setState((prev) => {
      const exists = prev.progress.revisionDueIds.includes(id);
      const revisionDueIds = exists
        ? prev.progress.revisionDueIds.filter((item) => item !== id)
        : [...prev.progress.revisionDueIds, id];
      return {
        ...prev,
        progress: {
          ...prev.progress,
          revisionDueIds,
        },
      };
    });
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      ...prev,
      progress: DEFAULT_PROGRESS,
    }));
  }, []);

  const value = useMemo<AppStoreContextValue>(
    () => ({
      hydrated,
      settings: state.settings,
      progress: state.progress,
      updateSettings,
      toggleTheme,
      recordLessonVisit,
      toggleCompleted,
      toggleRevisionDue,
      resetProgress,
    }),
    [
      hydrated,
      state.settings,
      state.progress,
      updateSettings,
      toggleTheme,
      recordLessonVisit,
      toggleCompleted,
      toggleRevisionDue,
      resetProgress,
    ]
  );

  return (
    <AppStoreContext.Provider value={value}>
      <MotionConfig reducedMotion={state.settings.reducedMotion ? "always" : "user"}>
        {children}
      </MotionConfig>
    </AppStoreContext.Provider>
  );
}

export function useAppStore(): AppStoreContextValue {
  const ctx = useContext(AppStoreContext);
  if (!ctx) {
    throw new Error("useAppStore must be used inside AppStoreProvider");
  }
  return ctx;
}
