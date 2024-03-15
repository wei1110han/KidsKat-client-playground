import { createAsyncThunk } from '@reduxjs/toolkit';
import { Invite } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiInvite } from '../api';
import { getTypedError } from '@/helpers';

export const fetchItems = createAsyncThunk(
  'invite/fetchItems',
  async (payload: Invite.ReqFetchItems, { dispatch }) => {
    const { withoutLoading, ...rest } = payload;

    try {
      if (!withoutLoading) {
        dispatch(uiActions.toggleLoader({ name: 'invite', loading: true }));
      }

      const response = await apiInvite.fetchItems(rest);

      return {
        type: rest.type,
        requests: response.data.requests,
      };
    } catch (e) {
      console.log('error fetch invite items thunk', e);

      return getTypedError(e);
    } finally {
      if (!withoutLoading) {
        dispatch(uiActions.toggleLoader({ name: 'invite', loading: false }));
      }
    }
  },
);
