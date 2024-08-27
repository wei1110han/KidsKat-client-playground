import { useSelector } from 'react-redux';
import { useAppDispatch } from './useAppDispatch';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { subscriptionActions, subscriptionSelectors } from '@/bus/subscription';
import { Platform } from 'react-native';
import { SubscriptionAndroid, SubscriptionIOS } from 'react-native-iap';
import { isApiError, isIAPError } from '@/guards';
import { showToast } from '@/helpers';
import moment from 'moment-timezone';
import { familySelectors } from '@/bus/family';
import { userSelectors } from '@/bus/user';
import { useActionMiddleware } from './useActionMiddleware';
import { useIsFocused } from '@react-navigation/native';

export const useSubscription = () => {
  const dispatch = useAppDispatch();

  const user = useSelector(userSelectors.getMe);
  const family = useSelector(familySelectors.getMyDetail);
  const subscriptions = useSelector(subscriptionSelectors.getItems);

  const isSubscribed = useSelector(subscriptionSelectors.getIsBought);

  const [timer, setTimer] = useState(0);

  const isFocused = useIsFocused();

  useEffect(() => {
    if (isFocused) {
      const interval = setInterval(() => {
        setTimer(timer => timer + 1);
      }, 1000);

      return () => {
        clearInterval(interval);
      };
    }
  }, [isFocused]);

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

      return { price: `${_subscription?.localizedPrice || 0}` };
    }

    if (!subscription) {
      return { price: 'unknown', offer: { token: '' } };
    }

    const { subscriptionOfferDetails } = subscription as SubscriptionAndroid;

    return {
      price: (subscriptionOfferDetails[1] || subscriptionOfferDetails[0])
        .pricingPhases.pricingPhaseList[0].formattedPrice,
      offer: {
        token: (subscriptionOfferDetails[1] || subscriptionOfferDetails[0])
          .offerToken,
      },
    };
  }, [subscriptions]);

  const isCanceled = useMemo(
    () => family?.subscription?.status === 'CANCELED',
    [family],
  );

  const onSubscribe = useActionMiddleware(async () => {
    const response = await dispatch(
      subscriptionActions.createItemAsync({
        offer: subscription?.offer,
      }),
    ).unwrap();

    if (isApiError(response)) {
      showToast({
        title: response.error.message,
        type: 'error',
        position: 'bottom',

        props: {
          icon: response.error.isInternalError ? 'dog' : 'excited_face',
        },
      });

      return false;
    }

    const isError = [
      'E_ALREADY_OWNED',
      'E_USER_CANCELLED',
      'E_SERVICE_ERROR',
    ].includes(response.code);

    if (isIAPError(response) || isError) {
      const isShowError = ['E_SERVICE_ERROR'].includes(response.code);

      if (isShowError) {
        showToast({
          title: response.message,
          type: 'error',
          position: 'bottom',
        });
      }
      return false;
    }

    return true;
  });

  const endTrialDateFormatted = useMemo(() => {
    if (!family?.subscription) return 'Unknown';

    return moment(family.subscription?.trialEndDate).format('MMM DD, YYYY');
  }, [family]);

  const endDateFormatted = useMemo(() => {
    return moment().format('MMM DD, YYYY');
  }, []);

  const isTrial = useMemo(
    () =>
      !!family?.subscription?.trialEndDate &&
      moment(family.subscription.trialEndDate).isAfter(moment()),
    [family, timer],
  );

  const isSubscriptionKeeper = useMemo(
    () => family?.subscription?.ownerId === user?.id,
    [user, family],
  );

  const checkThatUserIsSubscriptionKeeper = useCallback(
    (id: number) => {
      return (
        family?.subscription.status === 'ACTIVE' &&
        family?.subscription?.ownerId === id
      );
    },
    [family],
  );

  const checkThatUserCanBeRemoved = useCallback(
    (id: number) => {
      return (
        (family?.subscription?.ownerId === id &&
          family?.subscription.status !== 'ACTIVE') ||
        family?.subscription?.ownerId !== id
      );
    },
    [family],
  );

  return {
    onSubscribe,
    subscription,
    endTrialDateFormatted,
    endDateFormatted,
    isTrial,
    isSubscribed: true,
    isSubscriptionKeeper,
    checkThatUserIsSubscriptionKeeper,
    checkThatUserCanBeRemoved,
    isCanceled,
  };
};
