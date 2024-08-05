import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';

import {
  getSubscriptions,
  initConnection,
  getPendingPurchasesIOS,
  finishTransaction,
} from 'react-native-iap';
import { SUBSCRIPTIONS } from '../constants';
import { getTypedError } from '@/helpers';
import { Subscription } from '../namespace';

export const fetchItems = createAsyncThunk(
  'subscription/fetchItems',
  async (payload: Subscription.ReqFetchItem, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'subscription', loading: true }));

      await initConnection();

      // console.log(
      //   await Promise.all(
      //     await (
      //       await getPendingPurchasesIOS()
      //     ).map(purchase => finishTransaction({ purchase })),
      //   ),
      // );

      const subscriptions = await getSubscriptions({
        skus: [SUBSCRIPTIONS.YEARLY],
      });

      return {
        subscriptions,
      };
    } catch (e) {
      console.log('error fetch subscription items', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'subscription', loading: false }),
      );
    }
  },
);
