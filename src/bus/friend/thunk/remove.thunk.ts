import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiFriend } from '../api';
import { Friend } from '../namespace';
import { getTypedError } from '@/helpers';

export const removeItem = createAsyncThunk(
  'friend/removeItem',
  async (payload: Friend.ReqRemoveItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'friend_actions', loading: true }),
      );

      await apiFriend.removeItem(payload);

      return payload.id;
    } catch (e) {
      console.log('error remove friend item', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'friend_actions', loading: false }),
      );
    }
  },
);
