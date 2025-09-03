import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Event } from '../namespace';
import { apiEvent } from '../api';
import { getTypedError } from '@/helpers';
import { refreshActions } from '@/bus/refresh';

export const updateNote = createAsyncThunk(
  'event/updateNote',
  async (payload: Event.ReqUpdateNote, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: true }),
      );

      const response = await apiEvent.updateNoteToHost(payload);

      dispatch(refreshActions.callActionsAsync({ type: 'event' }));

      return { event: response.data, noteId: payload.noteId };
    } catch (e) {
      console.log('error update a note to host', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: false }),
      );
    }
  },
);
