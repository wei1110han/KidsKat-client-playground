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

      console.log({
        ...data,
        guestForRemoving,
        newGuests,
      });

      const response = await apiEvent.updateItem({
        ...payload,
        data: {
          ...data,
          ...(guestForRemoving.length ? { guestForRemoving } : {}),
          ...(newGuests.length ? { newGuests } : {}),
        },
      });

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
