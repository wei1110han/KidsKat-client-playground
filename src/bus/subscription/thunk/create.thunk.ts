import { createAsyncThunk } from '@reduxjs/toolkit';
import { Subscription } from '../namespace';
import { getTypedError } from '@/helpers';
import { uiActions } from '@/bus/ui';
import {
  deepLinkToSubscriptions,
  finishTransaction,
  requestSubscription,
  getAvailablePurchases,
  acknowledgePurchaseAndroid,
  SubscriptionPurchase,
} from 'react-native-iap';
import { SUBSCRIPTIONS } from '../constants';
import { isIAPError } from '@/guards';
import { subscriptionApi } from '../api';
import { Platform } from 'react-native';

const confirmSubscription = async (
  purchase: SubscriptionPurchase | SubscriptionPurchase[],
) => {
  if (Platform.OS === 'android') {
    const purchases = purchase as SubscriptionPurchase[];

    if (purchases[0].purchaseToken) {
      acknowledgePurchaseAndroid({ token: purchases[0].purchaseToken });

      return purchases[0];
    }
  }
  await finishTransaction({
    purchase: purchase as Subscription.CreateItemResult,
  });

  return purchase;
};

export const createItem = createAsyncThunk(
  'subscription/createItem',
  async (payload: Subscription.ReqCreateItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'subscription_actions', loading: true }),
      );

      if (Platform.OS === 'android' && !payload?.offer) {
        throw new Error('Payload is missing on android');
      }

      // await deepLinkToSubscriptions({ sku: SUBSCRIPTIONS.YEARLY });

      const purchase = await requestSubscription({
        ...(Platform.OS === 'android' && {
          subscriptionOffers: [
            {
              sku: SUBSCRIPTIONS.YEARLY,
              offerToken: payload.offer?.token || '',
            },
          ],
        }),
        sku: SUBSCRIPTIONS.YEARLY,
      });

      if (purchase) {
        const result = await confirmSubscription(purchase);
        console.log(result);

        // await subscriptionApi.createItem({
        //   info: purchase,
        //   device: Platform.OS,
        // });

        return true;
      }

      return false;
    } catch (e) {
      console.log('error create subscription item', e);

      if (isIAPError(e)) return e;

      // deepLinkToSubscriptions({ sku: SUBSCRIPTIONS.YEARLY });

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({
          name: 'subscription_actions',
          loading: false,
        }),
      );
    }
  },
);
