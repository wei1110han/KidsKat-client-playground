import { useSelector } from 'react-redux';
import { useAppDispatch } from './useAppDispatch';
import { useMemo } from 'react';
import { userSelectors } from '@/bus/user';
import { subscriptionActions, subscriptionSelectors } from '@/bus/subscription';
import { Platform } from 'react-native';
import { SubscriptionAndroid, SubscriptionIOS } from 'react-native-iap';
import { isApiError, isIAPError } from '@/guards';
import { showToast } from '@/helpers';
import moment from 'moment-timezone';

export const useSubscription = () => {
  const dispatch = useAppDispatch();

  const user = useSelector(userSelectors.getMe);
  const subscriptions = useSelector(subscriptionSelectors.getItems);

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

  const onSubscribe = async () => {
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
      });

      return true;
    }

    if (isIAPError(response)) return false;
  };

  const endTrialDateFormatted = useMemo(() => {
    if (!user?.family.subscription) return 'Unknown';

    return moment(user.family.subscription?.endOfTrial).format('MMMM Do YYYY');
  }, [user]);

  const endDateFormatted = useMemo(() => {
    return moment().format('MMMM Do YYYY');
  }, []);

  const isTrial = useMemo(
    () =>
      !!user?.family.subscription?.endOfTrial &&
      moment(user?.family.subscription?.endOfTrial).isAfter(moment()),
    [user],
  );

  const isSubscribed = true;

  return {
    onSubscribe,
    subscription,
    endTrialDateFormatted,
    endDateFormatted,
    isTrial,
    isSubscribed,
  };
};
