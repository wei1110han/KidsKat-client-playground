import { familyActions, familySelectors } from '@/bus/family';
import { subscriptionActions } from '@/bus/subscription';
import { useAppDispatch, useSubscription } from '@/hooks';
import moment from 'moment-timezone';

import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const [isOpened, setIsOpened] = useState(false);

  const family = useSelector(familySelectors.getMyDetail);

  const { endTrialDateFormatted, isSubscribed, onSubscribe, subscription } =
    useSubscription();

  useEffect(() => {
    if (!family) {
      return;
    }

    if (
      moment(family?.subscription?.nextTrialReminderDate).isBefore() &&
      !isSubscribed
    ) {
      dispatch(subscriptionActions.updateTrialAsync());
      setIsOpened(true);
    }
  }, [family]);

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
