import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Event } from '../namespace';
import { apiEvent } from '../api';
import { getTypedError } from '@/helpers';
import { refreshActions } from '@/bus/refresh';

export const updateItem = createAsyncThunk(
  'event/updateItem',
  async (payload: Event.ReqUpdateItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'event_actions', loading: true }),
      );

      const { guestKids, ...data } = payload.data;

      const newGuests: number[] = [];
      const guestForRemoving: number[] = [];

      if (guestKids) {
        guestKids.forEach(item => {
          if (item.forRemoving) {
            return guestForRemoving.push(item.id);
          }

          newGuests.push(item.id);
        });
      }

      const response = await apiEvent.updateItem({
        ...payload,
        data: {
          ...data,
          ...(guestForRemoving.length ? { guestForRemoving } : {}),
          ...(newGuests.length ? { newGuests } : {}),
        },
      });

      dispatch(refreshActions.callActionsAsync({ type: 'event' }));

      return { event: response.data.event, id: payload.id };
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
