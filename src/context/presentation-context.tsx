import { type PropsWithChildren, createContext, useContext, useSyncExternalStore } from 'react';
import { Platform, useWindowDimensions } from 'react-native';

import { Layout } from '@/constants/theme';

const PresentationModeContext = createContext(false);
const subscribeToClient = () => () => undefined;

export function PresentationModeProvider({ children }: PropsWithChildren) {
  const { width } = useWindowDimensions();
  const isClient = useSyncExternalStore(
    subscribeToClient,
    () => true,
    () => Platform.OS !== 'web',
  );
  const isPresentation =
    isClient && Platform.OS === 'web' && width >= Layout.presentationBreakpoint;

  return (
    <PresentationModeContext.Provider value={isPresentation}>
      {children}
    </PresentationModeContext.Provider>
  );
}

export function usePresentationMode() {
  return useContext(PresentationModeContext);
}
