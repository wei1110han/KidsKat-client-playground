import { useEffect, useRef } from 'react';
import { AppState, AppStateStatus } from 'react-native';

export const useAppStateListener = (onReturn: () => void) => {
  const appState = useRef<AppStateStatus>(AppState.currentState);

  useEffect(() => {
    const handleChange = (nextAppState: AppStateStatus) => {
      if (
        appState.current.match(/inactive|background/) &&
        nextAppState === 'active'
      ) {
        onReturn();
      }

      appState.current = nextAppState;
    };

    const subscription = AppState.addEventListener('change', handleChange);

    return () => {
      subscription.remove();
    };
  }, [onReturn]);
};
