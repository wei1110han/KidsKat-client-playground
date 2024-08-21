import { createAsyncThunk } from '@reduxjs/toolkit';
import { Event } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiEvent } from '../api';
import { getTypedError } from '@/helpers';
import { refreshActions } from '@/bus/refresh';
import { userActions } from '@/bus/user';

export const createItem = createAsyncThunk(
  'event/createItem',
  async (payload: Event.ReqCreateItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: true }),
      );

      const response = await apiEvent.createItem(payload);

      dispatch(uiActions.toggleRefresh('new_events'));
      dispatch(uiActions.toggleRefresh('new_events'));
      dispatch(userActions.fetchMeAsync());

      dispatch(refreshActions.callActionsAsync({ type: 'event' }));

      return response.data;
    } catch (e) {
      console.log('error create event item', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: false }),
      );
    }
  },
);
