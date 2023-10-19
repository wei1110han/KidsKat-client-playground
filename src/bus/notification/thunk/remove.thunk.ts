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

      console.log(response);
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
