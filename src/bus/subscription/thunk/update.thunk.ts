import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiSubscription } from '../api';

export const updateTrial = createAsyncThunk(
  'subscription/updateTrial',
  async (_, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'subscription', loading: true }));

      await apiSubscription.updateTrial();
    } catch (e) {
      console.log('error update trial thunk', e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'subscription', loading: false }),
      );
    }
  },
);
