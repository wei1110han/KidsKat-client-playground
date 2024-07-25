import { subscriptionActions, subscriptionSelectors } from '@/bus/subscription';
import { userActions, userSelectors } from '@/bus/user';
import { isApiError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import moment from 'moment-timezone';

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
      moment(
        new Date(user.family.subscription?.nextTrialReminder),
      ).isBefore() &&
      !isBought
    ) {
      dispatch(subscriptionActions.updateTrialAsync());
      setIsOpened(true);
    }
  }, [user]);

  const subscription = useMemo(() => {
    if (!subscriptions.length) {
      return {
        price: 0,
        offer: {
          token: '',
        },
      };
    }

    const [subscription] = subscriptions;

    if (Platform.OS === 'ios') {
      const _subscription = subscription as SubscriptionIOS;

      return { price: `${_subscription?.price || 0}` };
    }
    const { subscriptionOfferDetails } = subscription as SubscriptionAndroid;

    return {
      price:
        (subscriptionOfferDetails[1] || subscriptionOfferDetails[0])
          .pricingPhases.pricingPhaseList[0].formattedPrice || 0,
      offer: {
        token: (subscriptionOfferDetails[1] || subscriptionOfferDetails[0])
          .offerToken,
      },
    };
  }, [subscriptions]);

  const onClose = () => {
    setIsOpened(false);

    dispatch(userActions.fetchMeAsync());
  };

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

    onClose();
  };

  return {
    user,
    isOpened,

    subscription,
    onSubscribe,
    onClose,
  };
};
