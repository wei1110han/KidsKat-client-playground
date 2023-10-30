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

      await apiEvent.cancelItem(payload);
      return { id: payload.id, date: payload.date, type: payload.type };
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
