import {useEffect} from 'react';

import SplashScreen from 'react-native-splash-screen';
import {useDispatch} from 'react-redux';

export const useData = () => {
  const dispatch = useDispatch();

  useEffect(() => {
    // if (!initialized) {
    //do init actions
    // } else {

    SplashScreen.hide();
    // }
  }, [dispatch]);

  return {
    initialized: true,
  };
};
