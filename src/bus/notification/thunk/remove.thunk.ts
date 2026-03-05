import { getTypedError } from '@/helpers';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Notification } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiNotification } from '../api';

export const removeByCategory = createAsyncThunk(
  'notification/removeByCategory',
  async (category: Notification.NotificationCategory, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'notification_actions', loading: true }),
      );

      await apiNotification.removeByCategory(category);

      return category;
    } catch (e) {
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

      await apiNotification.removeItem(payload);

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
