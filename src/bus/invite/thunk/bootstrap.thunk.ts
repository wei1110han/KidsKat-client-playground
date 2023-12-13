import { createAsyncThunk } from '@reduxjs/toolkit';
import { Invite } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiInvite } from '../api';
import { getTypedError } from '@/helpers';
import { inviteActions } from '../slice';

export const bootstrapItems = createAsyncThunk(
  'invite/bootstrapItems',
  async (_, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'invite', loading: true, global: true }),
      );

      await Promise.all([
        dispatch(inviteActions.fetchItemsAsync({ type: 'incoming' })),
        dispatch(inviteActions.fetchItemsAsync({ type: 'outgoing' })),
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
