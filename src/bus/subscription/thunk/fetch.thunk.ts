import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';

import { getSubscriptions } from 'react-native-iap';
import { SUBSCRIPTIONS } from '../constants';
import { getTypedError } from '@/helpers';
import { Subscription } from '../namespace';

export const fetchItems = createAsyncThunk(
  'subscription/fetchItems',
  async (payload: Subscription.ReqFetchItem, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'subscription', loading: true }));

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
