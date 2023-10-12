import { createAsyncThunk } from '@reduxjs/toolkit';
import { Invite } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiInvite } from '../api';
import { getTypedError } from '@/helpers';

export const fetchItems = createAsyncThunk(
  'invite/fetchItems',
  async (payload: Invite.ReqFetchItems, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'invite', loading: true }));

      const response = await apiInvite.fetchItems(payload);

      return {
        type: payload.type,
        requests: response.data.requests,
      };
    } catch (e) {
      console.log('error fetch invite items thunk', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'invite', loading: false }));
    }
  },
);
