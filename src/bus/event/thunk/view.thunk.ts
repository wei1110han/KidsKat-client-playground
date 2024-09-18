import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiEvent } from '../api';
import { getTypedError } from '@/helpers';
import { refreshActions } from '@/bus/refresh';

export const viewItem = createAsyncThunk(
  'event/viewItem',
  async (itemId: number, { dispatch }) => {
    try {
      const response = await apiEvent.updateItem({
        id: itemId,
        data: { viewed: true },
      });

      dispatch(refreshActions.callActionsAsync({ type: 'event' }));

      return { event: response.data, id: itemId };
    } catch (e) {
      console.log('error viewed event item', e);

      return getTypedError(e);
    }
  },
);
