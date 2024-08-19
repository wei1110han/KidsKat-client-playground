import { familyActions, familySelectors } from '@/bus/family';
import { refreshSelectors } from '@/bus/refresh';
import { subscriptionActions } from '@/bus/subscription';
import { useAppDispatch, useSubscription } from '@/hooks';
import moment from 'moment-timezone';

import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const [isOpened, setIsOpened] = useState(false);
  const today = useSelector(refreshSelectors.getDate);

  const family = useSelector(familySelectors.getMyDetail);

  const { endTrialDateFormatted, isSubscribed, onSubscribe, subscription } =
    useSubscription();

  const trialDateRef = useRef(family?.subscription?.nextTrialReminderDate);

  trialDateRef.current = family?.subscription?.nextTrialReminderDate;

  useEffect(() => {
    if (!family) {
      return;
    }

    if (moment(family?.subscription.trialEndDate).isBefore()) {
      return;
    }

    if (moment(trialDateRef.current).isBefore() && !isSubscribed) {
      dispatch(subscriptionActions.updateTrialAsync());
      setIsOpened(true);
    }

    if (!moment(trialDateRef.current).isBefore() && !isSubscribed) {
      const interval = setInterval(() => {
        if (moment(family?.subscription.trialEndDate).isBefore()) {
          return clearInterval(interval);
        }

        if (moment(trialDateRef.current).isBefore() && !isSubscribed) {
          dispatch(subscriptionActions.updateTrialAsync());
          setIsOpened(true);
        }
      }, 1000);

      return () => {
        clearInterval(interval);
      };
    }
  }, [family, today]);

  const onClose = () => {
    setIsOpened(false);

    dispatch(familyActions.fetchDetailAsync({ withoutLoading: true }));
  };

  const _onSubscribe = async () => {
    if (await onSubscribe()) {
      onClose();
    }
  };

  return {
    isOpened,
    subscription,
    onSubscribe: _onSubscribe,
    onClose,
    endTrialDateFormatted,
  };
};
