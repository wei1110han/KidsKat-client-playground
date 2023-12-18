import { subscriptionActions, subscriptionSelectors } from '@/bus/subscription';
import { userActions, userSelectors } from '@/bus/user';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import { isPast } from 'date-fns';
import { useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import { SubscriptionAndroid, SubscriptionIOS } from 'react-native-iap';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const [isOpened, setIsOpened] = useState(false);

  const subscriptions = useSelector(subscriptionSelectors.getItems);
  const user = useSelector(userSelectors.getMe);
  const isBought = useSelector(subscriptionSelectors.getIsBought);

  useEffect(() => {
    if (!user) {
      return;
    }

    if (
      isPast(new Date(user.family.subscription?.nextTrialReminder)) &&
      !isBought
    ) {
      dispatch(subscriptionActions.updateTrialAsync());
      setIsOpened(true);
    }
  }, [user]);

  const onSubscribe = async () => {
    const response = await dispatch(
      subscriptionActions.createItemAsync({}),
    ).unwrap();

    if (isApiError(response)) {
      return showToast({
        title: response.error.message,
        type: 'error',
        position: 'bottom',
      });
    }
  };

  const subscription = useMemo(() => {
    const [subscription] = subscriptions;

    if (Platform.OS === 'ios') {
      const _subscription = subscription as SubscriptionIOS;

      return { price: `${_subscription?.price || 0}` };
    }
    const _subscription = subscription as SubscriptionAndroid;

    return {
      price:
        _subscription?.subscriptionOfferDetails[0].pricingPhases
          .pricingPhaseList[0].formattedPrice || 0,
    };
  }, [subscriptions]);

  const onClose = () => {
    setIsOpened(false);

    dispatch(userActions.fetchMeAsync());
  };

  return {
    user,
    isOpened,

    subscription,
    onSubscribe,
    onClose,
  };
};
