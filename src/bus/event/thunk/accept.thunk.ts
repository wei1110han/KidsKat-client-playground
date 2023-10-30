import { createAsyncThunk } from '@reduxjs/toolkit';
import { Event } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiEvent } from '../api';

export const acceptItem = createAsyncThunk(
  'event/acceptItem',
  async (payload: Event.ReqAcceptItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: true }),
      );

      const response = await apiEvent.acceptItem(payload);
      console.log(response.data);
    } catch (e) {
      console.log('error accept event item', e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: false }),
      );
    }
  },
);
