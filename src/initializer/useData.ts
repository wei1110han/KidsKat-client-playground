import { appActions, appSelectors } from '@/bus/app';
import { refreshActions, refreshSelectors } from '@/bus/refresh';
import { useAppDispatch } from '@/hooks';
import { dateHandler } from '@/lib';
import moment from 'moment-timezone';
import { useEffect, useLayoutEffect, useRef } from 'react';

import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();
  const initialized = useSelector(appSelectors.getInitialized);
  const dateRef = useRef('');
  const date = useSelector(refreshSelectors.getDate);

  useLayoutEffect(() => {
    dateRef.current = date;
  }, [date]);

  useEffect(() => {
    dispatch(appActions.toggleInitialize(true));
    dispatch(appActions.bootstrapAsync());
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      const newDate = dateHandler.getLocalDate();

      if (newDate !== dateRef.current) {
        dispatch(refreshActions.saveDate(newDate));
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return {
    initialized,
  };
};
