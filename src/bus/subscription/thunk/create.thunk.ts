import { createAsyncThunk } from '@reduxjs/toolkit';
import { Subscription } from '../namespace';
import { getTypedError } from '@/helpers';
import { uiActions } from '@/bus/ui';
import {
  finishTransaction,
  requestSubscription,
  acknowledgePurchaseAndroid,
  SubscriptionPurchase,
} from 'react-native-iap';
import { SUBSCRIPTIONS } from '../constants';
import { isIAPError } from '@/guards';
import { Platform } from 'react-native';
import { apiSubscription } from '../api';
import { familyActions } from '@/bus/family';

const confirmSubscription = async (
  purchase: SubscriptionPurchase | SubscriptionPurchase[],
) => {
  if (Platform.OS === 'android') {
    const purchases = purchase as SubscriptionPurchase[];

    if (purchases[0].purchaseToken) {
      await acknowledgePurchaseAndroid({
        token: purchases[0].purchaseToken,
        developerPayload: '',
      });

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
        if (Platform.OS === 'ios') {
          const _purchase = purchase as SubscriptionPurchase;

          await confirmSubscription(purchase);

          await apiSubscription.createIosItem({
            transactionId: _purchase.transactionId as string,
            receiptData: _purchase,
          });

          await dispatch(familyActions.fetchDetailAsync({}));

          return true;
        }

        if (Platform.OS === 'android') {
          const _purchase = purchase as SubscriptionPurchase[];

          await confirmSubscription(purchase);

          await apiSubscription.createAndroidItem({
            purchaseToken: _purchase[0].purchaseToken,
            subscriptionId: SUBSCRIPTIONS.YEARLY,
          });

          await dispatch(familyActions.fetchDetailAsync({}));

          return true;
        }

        await confirmSubscription(purchase);

        await dispatch(familyActions.fetchDetailAsync({}));

        return true;
      }

      return false;
    } catch (e: any) {
      console.log('error create subscription item', e);

      if (isIAPError(e)) return e;
      if (
        ['E_ALREADY_OWNED', 'E_USER_CANCELLED', 'E_SERVICE_ERROR'].includes(
          e.code,
        )
      )
        return e;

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
