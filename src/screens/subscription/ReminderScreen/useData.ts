import { familySelectors } from '@/bus/family';
import { subscriptionActions, subscriptionSelectors } from '@/bus/subscription';
import { isApiError } from '@/guards';
import { showToast } from '@/layouts';
import { useAppDispatch } from '@/store';
import { addMonths, isPast } from 'date-fns';
import { useEffect, useMemo, useState } from 'react';
import { Platform } from 'react-native';
import { SubscriptionAndroid, SubscriptionIOS } from 'react-native-iap';
import { useSelector } from 'react-redux';

export const useData = () => {
  const dispatch = useAppDispatch();

  const [isOpened, setIsOpened] = useState(false);

  const subscriptions = useSelector(subscriptionSelectors.getItems);

  const family = useSelector(familySelectors.getMyDetail);
  const isBought = useSelector(subscriptionSelectors.getIsBought);

  const isBlocked = useMemo(() => {
    if (!family) return false;

    const date = addMonths(new Date(family.createdAt), 6);

    if (isPast(date) && !isBought) return true;

    return false;
  }, [family]);

  useEffect(() => {
    if (!family) {
      return;
    }

    if (isBlocked) {
      setIsOpened(true);
    }
  }, [isBlocked]);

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
    if (!isBlocked) {
      setIsOpened(false);
    }
  };

  return {
    family,
    isOpened,

    subscription,
    onSubscribe,
    onClose,
    isBlocked,
  };
};
