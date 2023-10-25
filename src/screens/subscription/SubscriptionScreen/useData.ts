import { familySelectors } from '@/bus/family';
import { subscriptionActions, subscriptionSelectors } from '@/bus/subscription';
import { useAppDispatch } from '@/store';
import { useCallback, useEffect, useMemo } from 'react';
import { Platform } from 'react-native';
import { SubscriptionAndroid, SubscriptionIOS, useIAP } from 'react-native-iap';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const family = useSelector(familySelectors.getMyDetail);
  const subscriptions = useSelector(subscriptionSelectors.getItems);

  const onSubscribe = () => {
    dispatch(subscriptionActions.createItemAsync({}));
  };

  const subscription = useMemo(() => {
    const [subscription] = subscriptions;

    if (Platform.OS === 'ios') {
      const _subscription = subscription as SubscriptionIOS;

      return { price: `${_subscription.price}` };
    }
    const _subscription = subscription as SubscriptionAndroid;

    return {
      price:
        _subscription.subscriptionOfferDetails[0].pricingPhases
          .pricingPhaseList[0].formattedPrice,
    };
  }, [subscriptions]);

  return { family, subscription, onSubscribe };
};
