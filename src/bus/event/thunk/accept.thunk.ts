import { createAsyncThunk } from '@reduxjs/toolkit';
import { Event } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiEvent } from '../api';
import { getTypedError } from '@/helpers';

export const acceptItem = createAsyncThunk(
  'event/acceptItem',
  async (payload: Event.ReqAcceptItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: true }),
      );

      const response = await apiEvent.acceptItem(payload);

      return {
        data: response.data,
        date: payload.date,
        id: payload.id,
        type: payload.type,
        hasChildren: !!payload.comingKids.length,
      };
    } catch (e) {
      console.log('error accept event item', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: false }),
      );
    }
  },
);
