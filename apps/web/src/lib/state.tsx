import type { Lang } from '@claro/shared';
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';

export type TextSize = 'standard' | 'large';
export type PatientScreen = 'language' | 'summary' | 'teach-back' | 'results' | 'reminders';

interface FlagBase {
  id: string;
  caseId: string;
  lang: Lang;
  createdAt: string;
}
export type Flag =
  | (FlagBase & { kind: 'teach-back'; questionId: string; chosenOptionId: string })
  | (FlagBase & { kind: 'question'; text: string; screen: PatientScreen; questionId?: string });

export type NewFlag =
  | { kind: 'teach-back'; caseId: string; questionId: string; chosenOptionId: string }
  | { kind: 'question'; caseId: string; text: string; screen: PatientScreen; questionId?: string };

export interface CaseProgress {
  answers: Record<string, string>;
  done: Record<string, boolean>;
}

export const KEYS = {
  lang: 'claro.lang',
  textSize: 'claro.textSize',
  progress: 'claro.progress',
  flags: 'claro.flags',
} as const;

function read<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw == null ? fallback : (JSON.parse(raw) as T);
  } catch {
    return fallback;
  }
}

function usePersistent<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => read(key, fallback));
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage can be unavailable (private mode); the session still works in memory.
    }
  }, [key, value]);
  useEffect(() => {
    // Keep the clinic view and other tabs in sync with patient actions.
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) setValue(read(key, fallback));
    };
    window.addEventListener('storage', onStorage);
    return () => window.removeEventListener('storage', onStorage);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return [value, setValue] as const;
}

interface AppState {
  lang: Lang;
  setLang: (l: Lang) => void;
  textSize: TextSize;
  setTextSize: (s: TextSize) => void;
  progress: (caseId: string) => CaseProgress;
  answer: (caseId: string, questionId: string, optionId: string) => void;
  setDone: (caseId: string, itemId: string, done: boolean) => void;
  flags: Flag[];
  addFlag: (f: NewFlag) => void;
}

const Ctx = createContext<AppState | null>(null);
const EMPTY: CaseProgress = { answers: {}, done: {} };

export function AppStateProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = usePersistent<Lang>(KEYS.lang, 'en');
  const [textSize, setTextSize] = usePersistent<TextSize>(KEYS.textSize, 'standard');
  const [allProgress, setAllProgress] = usePersistent<Record<string, CaseProgress>>(KEYS.progress, {});
  const [flags, setFlags] = usePersistent<Flag[]>(KEYS.flags, []);

  const updateCase = useCallback(
    (caseId: string, fn: (p: CaseProgress) => CaseProgress) =>
      setAllProgress((all) => ({ ...all, [caseId]: fn({ ...EMPTY, ...all[caseId] }) })),
    [setAllProgress],
  );

  const value = useMemo<AppState>(
    () => ({
      lang,
      setLang,
      textSize,
      setTextSize,
      progress: (caseId) => ({ ...EMPTY, ...allProgress[caseId] }),
      answer: (caseId, questionId, optionId) =>
        updateCase(caseId, (p) => ({ ...p, answers: { ...p.answers, [questionId]: optionId } })),
      setDone: (caseId, itemId, done) =>
        updateCase(caseId, (p) => ({ ...p, done: { ...p.done, [itemId]: done } })),
      flags,
      addFlag: (f) =>
        setFlags((all) => [
          ...all,
          { ...f, id: `${Date.now()}-${all.length}`, lang, createdAt: new Date().toISOString() } as Flag,
        ]),
    }),
    [lang, setLang, textSize, setTextSize, allProgress, updateCase, flags, setFlags],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppState(): AppState {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAppState outside AppStateProvider');
  return v;
}
