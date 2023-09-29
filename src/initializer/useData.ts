import { appActions, appSelectors } from '@/bus/app';
import { useAppDispatch } from '@/store';
import { useEffect } from 'react';

import SplashScreen from 'react-native-splash-screen';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();
  const initialized = useSelector(appSelectors.getInitialized);

  useEffect(() => {
    if (!initialized) {
      dispatch(appActions.bootstrapAsync());
    } else {
      SplashScreen.hide();
    }
  }, [dispatch]);

  return {
    initialized,
  };
};
