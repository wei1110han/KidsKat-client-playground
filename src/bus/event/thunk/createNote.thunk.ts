import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Event } from '../namespace';
import { apiEvent } from '../api';
import { getTypedError } from '@/helpers';
import { refreshActions } from '@/bus/refresh';

export const createNote = createAsyncThunk(
  'event/createNote',
  async (payload: Event.ReqCreateNote, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: true }),
      );

      const response = await apiEvent.createNoteToHost(payload);

      dispatch(refreshActions.callActionsAsync({ type: 'event' }));

      return { event: response.data, eventId: payload.eventId };
    } catch (e) {
      console.log('error create a note to host', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: false }),
      );
    }
  },
);
