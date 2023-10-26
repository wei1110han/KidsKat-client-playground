import { createAsyncThunk } from '@reduxjs/toolkit';
import { Subscription } from '../namespace';
import { getTypedError } from '@/helpers';
import { uiActions } from '@/bus/ui';
import {
  SubscriptionPurchase,
  finishTransaction,
  requestSubscription,
} from 'react-native-iap';
import { SUBSCRIPTIONS } from '../constants';

export const createItem = createAsyncThunk(
  'subscription/createItem',
  async (payload: Subscription.ReqCreateItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'subscription_actions', loading: true }),
      );

      const purchase = (await requestSubscription({
        sku: SUBSCRIPTIONS.YEARLY,
      })) as Subscription.CreateItemResult;

      if (purchase) {
        finishTransaction({ purchase, isConsumable: true });
        console.info(purchase);

        return true;
      }

      return false;
    } catch (e) {
      console.log('error create subscription item', e);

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
