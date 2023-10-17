import { createAsyncThunk } from '@reduxjs/toolkit';
import { Event } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiEvent } from '../api';
import { getTypedError } from '@/helpers';

export const cancelItem = createAsyncThunk(
  'event/cancelItem',
  async (payload: Event.ReqCancelItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: true }),
      );

      const response = await apiEvent.cancelItem(payload);

      console.log(response.data);
    } catch (e) {
      console.log('error cancel event item', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: false }),
      );
    }
  },
);
