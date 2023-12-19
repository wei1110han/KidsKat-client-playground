import { createAsyncThunk } from '@reduxjs/toolkit';
import { Subscription } from '../namespace';
import { getTypedError } from '@/helpers';
import { uiActions } from '@/bus/ui';
import { finishTransaction, requestSubscription } from 'react-native-iap';
import { SUBSCRIPTIONS } from '../constants';
import { isIAPError } from '@/guards';
import { subscriptionApi } from '../api';
import { Platform } from 'react-native';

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

      const purchase = (await requestSubscription({
        ...(Platform.OS === 'android' && {
          subscriptionOffers: [
            {
              sku: SUBSCRIPTIONS.YEARLY,
              offerToken: payload.offer?.token || '',
            },
          ],
        }),
        sku: SUBSCRIPTIONS.YEARLY,
      })) as Subscription.CreateItemResult;

      if (purchase) {
        await finishTransaction({
          purchase,
          isConsumable: true,
        });

        await subscriptionApi.createItem({
          info: purchase,
          device: Platform.OS,
        });

        return false;
      }

      return false;
    } catch (e) {
      console.log('error create subscription item', e);

      if (isIAPError(e)) return e;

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
