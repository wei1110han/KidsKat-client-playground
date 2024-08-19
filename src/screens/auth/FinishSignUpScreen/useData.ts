import { onboardingSelectors } from '@/bus/onboarding';
import { subscriptionSelectors } from '@/bus/subscription';
import { userSelectors } from '@/bus/user';
import { useMemo } from 'react';
import { Platform } from 'react-native';
import { SubscriptionAndroid, SubscriptionIOS } from 'react-native-iap';
import { useSelector } from 'react-redux';

export const useData = () => {
  const user = useSelector(userSelectors.getMe);
  const wasOnBoarded = useSelector(
    onboardingSelectors.getWasOnBoarded(user?.id || 0),
  );
  const subscriptions = useSelector(subscriptionSelectors.getItems);

  const subscription = useMemo(() => {
    const [subscription] = subscriptions;

    if (Platform.OS === 'ios') {
      const _subscription = subscription as SubscriptionIOS;

      return { price: `${_subscription?.localizedPrice || 0}` };
    }

    if (!subscriptions.length) {
      return {
        price: 0,
        offer: {
          token: '',
        },
      };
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

  return { user, wasOnBoarded, subscription };
};
