import React, { createContext, useContext, useState, useEffect, useRef, ReactNode } from 'react';
import { ScreenType, RouteId, LanguageCode } from '../types';
import { TRANSLATIONS } from '../data/museumData';
import {
  getOrCreateVisitorSessionId,
  fetchSupabaseSession,
  upsertSupabaseSession
} from '../lib/supabaseSession';

const STORAGE_KEY = 'museoflow_conflicto_progress_v1';

interface PersistedConflictoState {
  unlockedStops: number[];
  completedStops: number[];
  submittedStops: number[];
  stopAnswers: Record<number, 'A' | 'B' | 'C'>;
}

const DEFAULT_PERSISTED_STATE: PersistedConflictoState = {
  unlockedStops: [1],
  completedStops: [],
  submittedStops: [],
  stopAnswers: {}
};

function loadPersistedState(): PersistedConflictoState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedConflictoState>;
    const unlockedStops =
      Array.isArray(parsed.unlockedStops) && parsed.unlockedStops.length > 0
        ? Array.from(new Set([1, ...parsed.unlockedStops])).filter((n) => n >= 1 && n <= 10)
        : [1];
    const completedStops = Array.isArray(parsed.completedStops)
      ? Array.from(new Set(parsed.completedStops)).filter((n) => n >= 1 && n <= 10)
      : [];
    const submittedStops = Array.isArray(parsed.submittedStops)
      ? Array.from(new Set(parsed.submittedStops)).filter((n) => n >= 1 && n <= 10)
      : completedStops;
    const stopAnswers =
      parsed.stopAnswers && typeof parsed.stopAnswers === 'object' ? parsed.stopAnswers : {};

    return {
      unlockedStops,
      completedStops,
      submittedStops,
      stopAnswers
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

function parseRemoteAnswers(raw: Record<string, string> | undefined): Record<number, 'A' | 'B' | 'C'> {
  const result: Record<number, 'A' | 'B' | 'C'> = {};
  if (!raw || typeof raw !== 'object') return result;
  for (const [k, v] of Object.entries(raw)) {
    const num = Number(k);
    if (Number.isInteger(num) && num >= 1 && num <= 10 && (v === 'A' || v === 'B' || v === 'C')) {
      result[num] = v;
    }
  }
  return result;
}

function serializeAnswers(answers: Record<number, 'A' | 'B' | 'C'>): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(answers)) {
    if (v === 'A' || v === 'B' || v === 'C') {
      out[String(k)] = v;
    }
  }
  return out;
}

export function getScreenForStop(stopNumber: number, completedStops: number[]): ScreenType {
  if (stopNumber === 1) {
    return completedStops.includes(1) ? 'stop-01-explanation' : 'stop-01-question';
  }
  if (stopNumber === 2) {
    return 'stop-02-scan';
  }
  const map: Record<number, ScreenType> = {
    3: 'stop-03',
    4: 'stop-04',
    5: 'stop-05',
    6: 'stop-06',
    7: 'stop-07',
    8: 'stop-08',
    9: 'stop-09',
    10: 'stop-10'
  };
  return map[stopNumber] || 'route-map';
}

interface MuseumContextType {
  currentScreen: ScreenType;
  selectedRoute: RouteId;
  language: LanguageCode;
  unlockedStops: number[];
  completedStops: number[];
  submittedStops: number[];
  stopAnswers: Record<number, 'A' | 'B' | 'C'>;
  stop01Answer: 'A' | 'B' | 'C' | null;
  stop02Answer: 'A' | 'B' | 'C' | null;
  isArchiveUnlocked: boolean;
  isPotemkinModalOpen: boolean;
  isStop02ReflectionOpen: boolean;
  isQuickMapOpen: boolean;
  goToScreen: (screen: ScreenType) => void;
  goBack: () => void;
  selectRoute: (routeId: RouteId) => void;
  setLanguage: (lang: LanguageCode) => void;
  selectStop01Answer: (answer: 'A' | 'B' | 'C') => void;
  submitStop01: () => void;
  selectStop02Answer: (answer: 'A' | 'B' | 'C') => void;
  submitStop02: () => void;
  selectStopAnswer: (stopNumber: number, answer: 'A' | 'B' | 'C') => void;
  submitStopAnswer: (stopNumber: number) => void;
  reviewStopAnswer: (stopNumber: number) => void;
  navigateToStop: (stopNumber: number) => void;
  exploreOtherRoute: () => void;
  openPotemkinModal: () => void;
  closePotemkinModal: () => void;
  openStop02Reflection: () => void;
  closeStop02Reflection: () => void;
  toggleQuickMap: () => void;
  t: (key: string) => string;
}

const MuseumContext = createContext<MuseumContextType | undefined>(undefined);

export const MuseumProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [persistedInit] = useState<PersistedConflictoState>(() => loadPersistedState());
  const sessionIdRef = useRef<string>(getOrCreateVisitorSessionId());
  const hasHydratedRemoteRef = useRef(false);

  const [currentScreen, setCurrentScreen] = useState<ScreenType>('welcome');
  const [, setScreenHistory] = useState<ScreenType[]>(['welcome']);
  const [selectedRoute, setSelectedRoute] = useState<RouteId>('conflicto');
  const [language, setLanguageState] = useState<LanguageCode>('ES');
  const [unlockedStops, setUnlockedStops] = useState<number[]>(persistedInit.unlockedStops);
  const [completedStops, setCompletedStops] = useState<number[]>(persistedInit.completedStops);
  const [submittedStops, setSubmittedStops] = useState<number[]>(persistedInit.submittedStops);
  const [stopAnswers, setStopAnswers] = useState<Record<number, 'A' | 'B' | 'C'>>(
    persistedInit.stopAnswers
  );

  const [isPotemkinModalOpen, setIsPotemkinModalOpen] = useState(false);
  const [isStop02ReflectionOpen, setIsStop02ReflectionOpen] = useState(false);
  const [isQuickMapOpen, setIsQuickMapOpen] = useState(false);

  const stop01Answer = stopAnswers[1] ?? null;
  const stop02Answer = stopAnswers[2] ?? null;

  const isArchiveUnlocked = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10].every((n) =>
    completedStops.includes(n)
  );

  useEffect(() => {
    let active = true;
    const hydrateFromSupabase = async () => {
      const remote = await fetchSupabaseSession(sessionIdRef.current);
      if (!active) return;

      if (remote) {
        const remoteUnlocked = Array.isArray(remote.paradas_desbloqueadas)
          ? remote.paradas_desbloqueadas.filter((n) => n >= 1 && n <= 10)
          : [];
        const remoteCompleted = Array.isArray(remote.paradas_completadas)
          ? remote.paradas_completadas.filter((n) => n >= 1 && n <= 10)
          : [];
        const remoteAnswers = parseRemoteAnswers(remote.respuestas);

        setUnlockedStops((prev) =>
          Array.from(new Set([1, ...prev, ...remoteUnlocked])).sort((a, b) => a - b)
        );
        setCompletedStops((prev) =>
          Array.from(new Set([...prev, ...remoteCompleted])).sort((a, b) => a - b)
        );
        setSubmittedStops((prev) =>
          Array.from(new Set([...prev, ...remoteCompleted])).sort((a, b) => a - b)
        );
        setStopAnswers((prev) => ({
          ...remoteAnswers,
          ...prev
        }));
      } else {
        await upsertSupabaseSession({
          session_id: sessionIdRef.current,
          idioma: 'ES',
          recorrido_id: selectedRoute,
          parada_actual: Math.max(...persistedInit.unlockedStops, 1),
          paradas_desbloqueadas: persistedInit.unlockedStops,
          paradas_completadas: persistedInit.completedStops,
          respuestas: serializeAnswers(persistedInit.stopAnswers)
        });
      }
      hasHydratedRemoteRef.current = true;
    };

    hydrateFromSupabase();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      const payload: PersistedConflictoState = {
        unlockedStops,
        completedStops,
        submittedStops,
        stopAnswers
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or private mode restrictions
    }

    if (!hasHydratedRemoteRef.current) return;

    upsertSupabaseSession({
      session_id: sessionIdRef.current,
      idioma: 'ES',
      recorrido_id: selectedRoute,
      parada_actual: Math.max(...unlockedStops, 1),
      paradas_desbloqueadas: unlockedStops,
      paradas_completadas: completedStops,
      respuestas: serializeAnswers(stopAnswers)
    });
  }, [unlockedStops, completedStops, submittedStops, stopAnswers, selectedRoute]);

  const goToScreen = (screen: ScreenType) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setScreenHistory((prev) => [...prev, screen]);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setScreenHistory((prev) => {
      if (prev.length <= 1) {
        setCurrentScreen('welcome');
        return ['welcome'];
      }
      const nextHistory = prev.slice(0, -1);
      const prevScreen = nextHistory[nextHistory.length - 1];
      setCurrentScreen(prevScreen);
      return nextHistory;
    });
  };

  const selectRoute = (routeId: RouteId) => {
    setSelectedRoute(routeId);
    goToScreen('route-map');
  };

  const setLanguage = (lang: LanguageCode) => {
    setLanguageState(lang);
  };

  const selectStopAnswer = (stopNumber: number, ans: 'A' | 'B' | 'C') => {
    setStopAnswers((prev) => ({
      ...prev,
      [stopNumber]: ans
    }));
  };

  const submitStopAnswer = (stopNumber: number) => {
    setCompletedStops((prev) => (prev.includes(stopNumber) ? prev : [...prev, stopNumber]));
    setSubmittedStops((prev) => (prev.includes(stopNumber) ? prev : [...prev, stopNumber]));
    if (stopNumber < 10) {
      const nextStop = stopNumber + 1;
      setUnlockedStops((prev) => (prev.includes(nextStop) ? prev : [...prev, nextStop]));
    }
  };

  const reviewStopAnswer = (stopNumber: number) => {
    setSubmittedStops((prev) => prev.filter((n) => n !== stopNumber));
  };

  const selectStop01Answer = (ans: 'A' | 'B' | 'C') => {
    selectStopAnswer(1, ans);
  };

  const submitStop01 = () => {
    submitStopAnswer(1);
    goToScreen('stop-01-explanation');
  };

  const selectStop02Answer = (ans: 'A' | 'B' | 'C') => {
    selectStopAnswer(2, ans);
  };

  const submitStop02 = () => {
    submitStopAnswer(2);
    setIsStop02ReflectionOpen(true);
  };

  const navigateToStop = (stopNumber: number) => {
    goToScreen(getScreenForStop(stopNumber, completedStops));
  };

  const exploreOtherRoute = () => {
    setScreenHistory(['welcome']);
    setCurrentScreen('welcome');
    window.setTimeout(() => {
      const el = document.getElementById('route-cards-section');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 80);
  };

  const openPotemkinModal = () => setIsPotemkinModalOpen(true);
  const closePotemkinModal = () => setIsPotemkinModalOpen(false);

  const openStop02Reflection = () => setIsStop02ReflectionOpen(true);
  const closeStop02Reflection = () => setIsStop02ReflectionOpen(false);

  const toggleQuickMap = () => setIsQuickMapOpen((prev) => !prev);

  const t = (key: string): string => {
    const langDict = TRANSLATIONS[language] || TRANSLATIONS.ES;
    return langDict[key] || TRANSLATIONS.ES[key] || key;
  };

  return (
    <MuseumContext.Provider
      value={{
        currentScreen,
        selectedRoute,
        language,
        unlockedStops,
        completedStops,
        submittedStops,
        stopAnswers,
        stop01Answer,
        stop02Answer,
        isArchiveUnlocked,
        isPotemkinModalOpen,
        isStop02ReflectionOpen,
        isQuickMapOpen,
        goToScreen,
        goBack,
        selectRoute,
        setLanguage,
        selectStop01Answer,
        submitStop01,
        selectStop02Answer,
        submitStop02,
        selectStopAnswer,
        submitStopAnswer,
        reviewStopAnswer,
        navigateToStop,
        exploreOtherRoute,
        openPotemkinModal,
        closePotemkinModal,
        openStop02Reflection,
        closeStop02Reflection,
        toggleQuickMap,
        t
      }}
    >
      {children}
    </MuseumContext.Provider>
  );
};

export const useMuseum = () => {
  const context = useContext(MuseumContext);
  if (!context) {
    throw new Error('useMuseum must be used within a MuseumProvider');
  }
  return context;
};
