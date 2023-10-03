import { appActions, appSelectors } from '@/bus/app';
import { useAppDispatch } from '@/store';
import { useEffect, useRef, useState } from 'react';

import SplashScreen from 'react-native-splash-screen';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();
  const initialized = useSelector(appSelectors.getInitialized);

  const [internalInitialized, setInternalInitialized] = useState(false);

  useEffect(() => {
    if (initialized && internalInitialized) {
      return SplashScreen.hide();
    }

    dispatch(appActions.bootstrapAsync());
    setInternalInitialized(true);
  }, [dispatch, internalInitialized]);

  return {
    initialized: initialized && internalInitialized,
  };
};
