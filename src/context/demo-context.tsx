import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  type Dispatch,
  type PropsWithChildren,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState,
} from 'react';

import {
  createInitialDemoState,
  demoReducer,
  type DemoAction,
  restoreDemoState,
} from '@/domain/demo-reducer';
import type { DemoState, PersistedDemoState } from '@/domain/types';

const STORAGE_KEY = 'ayniestudio.demo.v1';

interface DemoContextValue {
  state: DemoState;
  dispatch: Dispatch<DemoAction>;
  isHydrated: boolean;
  storageWarning: string | null;
  clearStorageWarning: () => void;
  resetDemo: () => Promise<void>;
}

const DemoContext = createContext<DemoContextValue | null>(null);

export function DemoProvider({ children }: PropsWithChildren) {
  const [state, dispatch] = useReducer(demoReducer, undefined, createInitialDemoState);
  const [isHydrated, setIsHydrated] = useState(false);
  const [storageWarning, setStorageWarning] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function hydrate() {
      try {
        const raw = await AsyncStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw) as Partial<PersistedDemoState>;
          if (parsed.version === 1) {
            dispatch({ type: 'HYDRATE', state: restoreDemoState(parsed.state) });
          }
        }
      } catch {
        if (!cancelled) {
          setStorageWarning(
            'No se pudo recuperar la demo guardada. Puedes continuar con los datos iniciales.',
          );
        }
      } finally {
        if (!cancelled) setIsHydrated(true);
      }
    }

    void hydrate();
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    if (!isHydrated) return;

    const payload: PersistedDemoState = { version: 1, state };
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(payload)).catch(() => {
      setStorageWarning('La demo funciona, pero no pudo guardarse en este dispositivo.');
    });
  }, [isHydrated, state]);

  const value = useMemo<DemoContextValue>(
    () => ({
      state,
      dispatch,
      isHydrated,
      storageWarning,
      clearStorageWarning: () => setStorageWarning(null),
      resetDemo: async () => {
        dispatch({ type: 'RESET_DEMO' });
        try {
          await AsyncStorage.removeItem(STORAGE_KEY);
        } catch {
          setStorageWarning('La demo se reinició, pero no se pudo limpiar el guardado local.');
        }
      },
    }),
    [isHydrated, state, storageWarning],
  );

  return <DemoContext.Provider value={value}>{children}</DemoContext.Provider>;
}

export function useDemo(): DemoContextValue {
  const context = useContext(DemoContext);
  if (!context) throw new Error('useDemo debe usarse dentro de DemoProvider');
  return context;
}
