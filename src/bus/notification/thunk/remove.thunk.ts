import { getTypedError } from '@/helpers';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Notification } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiNotification } from '../api';

export const removeItems = createAsyncThunk(
  'notification/removeItems',
  async (payload: Notification.ReqRemoveItems, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'notification_actions', loading: true }),
      );

      const response = await apiNotification.removeItems(payload);

      return [];
    } catch (e) {
      console.log('error remove notification items', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({
          name: 'notification_actions',
          loading: false,
        }),
      );
    }
  },
);

export const removeItem = createAsyncThunk(
  'notification/removeItem',
  async (payload: Notification.ReqRemoveItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'notification_actions', loading: true }),
      );

      const response = await apiNotification.removeItem(payload);

      console.log(response);

      return payload.id;
    } catch (e) {
      console.log('error remove notification item', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({
          name: 'notification_actions',
          loading: false,
        }),
      );
    }
  },
);
