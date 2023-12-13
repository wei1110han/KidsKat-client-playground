import { createAsyncThunk } from '@reduxjs/toolkit';
import { Friend } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiFriend } from '../api';

export const fetchItems = createAsyncThunk(
  'friend/fetchItems',
  async (payload: Friend.ReqFetchItems, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'friend', loading: true, global: true }),
      );

      const response = await apiFriend.fetchItems(payload);

      return {
        withFiltering: !!Object.keys(payload).length,
        data: response.data,
      };
    } catch (e) {
      console.log('error fetch friend items thunk', e);
    } finally {
      dispatch(
        uiActions.toggleLoader({
          name: 'friend',
          loading: false,
          global: true,
        }),
      );
    }
  },
);
