import { createAsyncThunk } from '@reduxjs/toolkit';

import { uiActions } from '@/bus/ui';

import { getTypedError } from '@/helpers';
import { fetchItems } from '../thunk';

export const bootstrapItems = createAsyncThunk(
  'invite/bootstrapItems',
  async (_, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'invite', loading: true, global: true }),
      );

      await Promise.all([
        dispatch(fetchItems({ type: 'incoming' })),
        dispatch(fetchItems({ type: 'outgoing' })),
      ]);

      return;
    } catch (e) {
      console.log('error bootstrap invite items thunk', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({
          name: 'invite',
          loading: false,

          global: true,
        }),
      );
    }
  },
);
