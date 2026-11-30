import AsyncStorage from '@react-native-async-storage/async-storage';
import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';

// Estado do app salvo no aparelho: onboarding, equipes seguidas e notícias salvas.

interface Persisted {
  onboarded: boolean;
  follows: string[];
  saved: string[];
}

interface AppState extends Persisted {
  ready: boolean;
  setOnboarded: (v: boolean) => void;
  setFollows: (ids: string[]) => void;
  toggleFollow: (id: string) => void;
  toggleSaved: (articleId: string) => void;
  resetIntro: () => void;
}

const KEY = 'undercut:state:v1';
const initial: Persisted = { onboarded: false, follows: [], saved: [] };
const Ctx = createContext<AppState | null>(null);

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<Persisted>(initial);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(KEY)
      .then((raw) => { if (raw) setData({ ...initial, ...JSON.parse(raw) }); })
      .catch(() => {})
      .finally(() => setReady(true));
  }, []);

  const update = useCallback((fn: (d: Persisted) => Persisted) => {
    setData((prev) => {
      const next = fn(prev);
      AsyncStorage.setItem(KEY, JSON.stringify(next)).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<AppState>(() => ({
    ...data,
    ready,
    setOnboarded: (v) => update((d) => ({ ...d, onboarded: v })),
    setFollows: (ids) => update((d) => ({ ...d, follows: ids })),
    toggleFollow: (id) => update((d) => ({ ...d, follows: d.follows.includes(id) ? d.follows.filter((x) => x !== id) : [...d.follows, id] })),
    toggleSaved: (id) => update((d) => ({ ...d, saved: d.saved.includes(id) ? d.saved.filter((x) => x !== id) : [...d.saved, id] })),
    resetIntro: () => update((d) => ({ ...d, onboarded: false })),
  }), [data, ready, update]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useAppState() {
  const v = useContext(Ctx);
  if (!v) throw new Error('useAppState precisa estar dentro de AppStateProvider');
  return v;
}
