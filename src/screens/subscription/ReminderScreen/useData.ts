import { subscriptionActions } from '@/bus/subscription';
import { userActions, userSelectors } from '@/bus/user';
import { useAppDispatch, useSubscription } from '@/hooks';
import moment from 'moment-timezone';

import { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const [isOpened, setIsOpened] = useState(false);

  const user = useSelector(userSelectors.getMe);

  const { endTrialDateFormatted, isSubscribed, onSubscribe, subscription } =
    useSubscription();

  useEffect(() => {
    if (!user) {
      return;
    }

    if (
      moment(
        new Date(user.family.subscription?.nextTrialReminder),
      ).isBefore() &&
      !isSubscribed
    ) {
      dispatch(subscriptionActions.updateTrialAsync());
      setIsOpened(true);
    }
  }, [user]);

  const onClose = () => {
    setIsOpened(false);

    dispatch(userActions.fetchMeAsync());
  };

  const _onSubscribe = async () => {
    if (await onSubscribe()) {
      onClose();
    }
  };

  return {
    user,
    isOpened,
    subscription,
    onSubscribe: _onSubscribe,
    onClose,
    endTrialDateFormatted,
  };
};
