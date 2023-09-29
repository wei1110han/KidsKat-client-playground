import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiFamily } from '../api';
import { Family } from '../namespace';

export const inviteItem = createAsyncThunk(
  'family/inviteItem',
  async (payload: Family.ReqInviteItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'family_actions', loading: true }),
      );

      const response = await apiFamily.inviteItem(payload);

      console.log(response.data);
    } catch (e) {
      console.log('error invite family items thunk', e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'family_actions', loading: false }),
      );
    }
  },
);
