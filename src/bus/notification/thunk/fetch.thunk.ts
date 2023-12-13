import { getTypedError } from '@/helpers';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Notification } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiNotification } from '../api';

export const fetchItems = createAsyncThunk(
  'notification/fetchItems',
  async (payload: Notification.ReqFetchItems, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({
          name: 'notification',
          loading: true,
          global: true,
        }),
      );

      const response = await apiNotification.fetchItems(payload);

      return response.data;
    } catch (e) {
      console.log('error fetch notification items', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({
          name: 'notification',
          loading: false,
          global: true,
        }),
      );
    }
  },
);
