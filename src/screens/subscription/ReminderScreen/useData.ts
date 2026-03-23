import { familyActions, familySelectors } from '@/bus/family';
import { refreshSelectors } from '@/bus/refresh';
import { subscriptionActions } from '@/bus/subscription';
import { useAppDispatch, useModalState, useSubscription } from '@/hooks';
import moment from 'moment-timezone';

import { useEffect, useRef } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const [isOpened, setIsOpened] = useModalState({
    defaultValue: false,
    close: () => false,
  });
  const today = useSelector(refreshSelectors.getDate);

  const family = useSelector(familySelectors.getMyDetail);

  const { endTrialDateFormatted, isSubscribed, onSubscribe, subscription } =
    useSubscription();

  const trialDateRef = useRef(family?.subscription?.nextTrialReminderDate);
  trialDateRef.current = family?.subscription?.nextTrialReminderDate;
  const reminderAlreadyShownRef = useRef(false);

  useEffect(() => {
    if (!family) {
      return;
    }

    const open = async (stop: () => void = () => {}) => {
      if (!trialDateRef.current || reminderAlreadyShownRef.current) {
        return stop();
      }

      if (moment(trialDateRef.current).isBefore() && !isSubscribed) {
        reminderAlreadyShownRef.current = true;
        stop();
        await dispatch(subscriptionActions.updateTrialAsync());
        await dispatch(
          familyActions.fetchDetailAsync({ withoutLoading: true }),
        );
        setIsOpened(true);
      }
    };

    open();

    if (
      trialDateRef.current &&
      !moment(trialDateRef.current).isBefore() &&
      !isSubscribed
    ) {
      const interval = setInterval(() => {
        open(() => clearInterval(interval));
      }, 1000);

      return () => {
        clearInterval(interval);
      };
    }
  }, [family, today, isSubscribed]);

  const onClose = () => {
    setIsOpened(false);
  };

  const _onSubscribe = async () => {
    if (await onSubscribe()) {
      onClose();
    }
  };

  const isTrialEnded =
    !!family &&
    moment(family.subscription.trialEndDate).add(-30, 'seconds').isBefore();

  return {
    isOpened,
    subscription,
    onSubscribe: _onSubscribe,
    onClose,
    endTrialDateFormatted,
    isTrialEnded,
  };
};
