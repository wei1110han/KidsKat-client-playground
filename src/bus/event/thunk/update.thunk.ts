import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Event } from '../namespace';
import { apiEvent } from '../api';
import { getTypedError } from '@/helpers';

export const updateItem = createAsyncThunk(
  'event/updateItem',
  async (payload: Event.ReqUpdateItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: true }),
      );

      const { guestKids, ...data } = payload.data;

      console.log(guestKids);

      const response = await apiEvent.updateItem({ ...payload, data });

      console.log(response.data.event);

      return response.data;
    } catch (e) {
      console.log('error update event item', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: false }),
      );
    }
  },
);
