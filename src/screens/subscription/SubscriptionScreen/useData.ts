import { familySelectors } from '@/bus/family';
import { subscriptionActions, subscriptionSelectors } from '@/bus/subscription';
import { isApiError, isIAPError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import { useNavigation } from '@react-navigation/native';
import { useCallback, useEffect, useMemo } from 'react';
import { Platform } from 'react-native';
import { SubscriptionAndroid, SubscriptionIOS, useIAP } from 'react-native-iap';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const family = useSelector(familySelectors.getMyDetail);
  const subscriptions = useSelector(subscriptionSelectors.getItems);

  const navigation = useNavigation();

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

    if (isIAPError(response)) return;

    navigation.goBack();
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
          .pricingPhaseList[0].formattedPrice,
    };
  }, [subscriptions]);

  return { family, subscription, onSubscribe };
};
