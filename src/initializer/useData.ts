import { appActions, appSelectors } from '@/bus/app';
import { useAppDispatch } from '@/hooks';
import { useEffect } from 'react';
import { useIAP } from 'react-native-iap';

import SplashScreen from 'react-native-splash-screen';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();
  const initialized = useSelector(appSelectors.getInitialized);

  useEffect(() => {
    if (initialized) {
      SplashScreen.hide();
    } else {
      dispatch(appActions.toggleInitialize(true));
      dispatch(appActions.bootstrapAsync());
    }
  }, [initialized]);

  return {
    initialized,
  };
};
