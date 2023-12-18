import { subscriptionActions, subscriptionSelectors } from '@/bus/subscription';
import { userSelectors } from '@/bus/user';
import { isApiError, isIAPError } from '@/guards';
import { showToast } from '@/helpers';
import { useAppDispatch } from '@/hooks';
import { useNavigation } from '@react-navigation/native';
import { useMemo } from 'react';
import { Platform } from 'react-native';
import { SubscriptionAndroid, SubscriptionIOS } from 'react-native-iap';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const user = useSelector(userSelectors.getMe);
  const subscriptions = useSelector(subscriptionSelectors.getItems);

  const navigation = useNavigation();

  console.log(subscriptions);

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

      return { price: `${_subscription?.localizedPrice || 0}` };
    }
    const _subscription = subscription as SubscriptionAndroid;

    return {
      price:
        _subscription?.subscriptionOfferDetails[0].pricingPhases
          .pricingPhaseList[0].formattedPrice,
    };
  }, [subscriptions]);

  return { user, subscription, onSubscribe };
};
