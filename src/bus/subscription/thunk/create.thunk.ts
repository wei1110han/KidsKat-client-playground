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
import { familyActions, familySelectors } from '@/bus/family';
import { subscriptionSelectors } from '..';
import { RootState } from '@/store/rootReducer';

const IS_SUBSCRIPTION_HOLDER_ERROR_KEY = 'IS_HOLDER_OF_ANOTHER_FAMILY';

const confirmSubscription = async (
  purchase: SubscriptionPurchase | SubscriptionPurchase[],
  familyId: number,
) => {
  if (Platform.OS === 'android') {
    const purchases = purchase as SubscriptionPurchase[];

    if (purchases[0].purchaseToken) {
      await acknowledgePurchaseAndroid({
        token: purchases[0].purchaseToken,
        developerPayload: JSON.stringify({ familyId }),
      });

      await finishTransaction({
        purchase: purchase as Subscription.CreateItemResult,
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
  async (payload: Subscription.ReqCreateItem, { dispatch, getState }) => {
    try {
      const isSubscriptionHolder =
        subscriptionSelectors.getIsSubscriptionHolder(getState() as RootState);

      if (isSubscriptionHolder) {
        throw new Error(IS_SUBSCRIPTION_HOLDER_ERROR_KEY);
      }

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

      // family?.subscription.receipt.

      if (purchase) {
        const _purchase =
          Platform.OS === 'ios'
            ? (purchase as SubscriptionPurchase)
            : (purchase as SubscriptionPurchase[])[0];

        console.log(_purchase.transactionReceipt);

        const family = familySelectors.getMyDetail(getState() as RootState);

        await confirmSubscription(purchase, family?.id || 0);

        if (Platform.OS === 'ios') {
          await apiSubscription.createIosItem({
            transactionId: _purchase.transactionId as string,
            receiptData: _purchase,
          });
        } else {
          await apiSubscription.createAndroidItem({
            purchaseToken: _purchase.purchaseToken || '',
            subscriptionId: SUBSCRIPTIONS.YEARLY,
          });
        }

        await dispatch(familyActions.fetchDetailAsync({}));

        return true;
      }

      return false;
    } catch (e: any) {
      console.log('error create subscription item', e);

      if (e.message === IS_SUBSCRIPTION_HOLDER_ERROR_KEY) {
        return {
          error: {
            message:
              'This Apple/Google ID is already subscribed. Please use a different one.',
          },
        };
      }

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
