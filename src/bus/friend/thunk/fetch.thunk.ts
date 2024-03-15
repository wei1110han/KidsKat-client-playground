import { createAsyncThunk } from '@reduxjs/toolkit';
import { Friend } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiFriend } from '../api';
import { getTypedError } from '@/helpers';

export const fetchItems = createAsyncThunk(
  'friend/fetchItems',
  async (payload: Friend.ReqFetchItems, { dispatch }) => {
    const { withoutLoading, ...rest } = payload;

    try {
      if (!withoutLoading) {
        dispatch(uiActions.toggleLoader({ name: 'friend', loading: true }));
      }

      const response = await apiFriend.fetchItems(rest);

      return {
        withFiltering: !!Object.keys(rest).length,
        data: response.data,
      };
    } catch (e) {
      console.log('error fetch friend items thunk', e);

      return getTypedError(e);
    } finally {
      if (!withoutLoading) {
        dispatch(
          uiActions.toggleLoader({
            name: 'friend',
            loading: false,
          }),
        );
      }
    }
  },
);
