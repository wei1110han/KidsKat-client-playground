import notifee from '@notifee/react-native';
import { getTypedError } from '@/helpers';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Notification } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiNotification } from '../api';

export const fetchItems = createAsyncThunk(
  'notification/fetchItems',
  async (payload: Notification.ReqFetchItems, { dispatch }) => {
    const { withoutLoading, ...rest } = payload;

    try {
      if (!withoutLoading) {
        dispatch(
          uiActions.toggleLoader({
            name: 'notification',
            loading: true,
            global: true,
          }),
        );
      }

      const response = await apiNotification.fetchItems(rest);

      const data = response.data.data.filter(
        ({ type }) => type !== 'FRIENDSHIP_REQUEST_RECEIVED',
      );
      await notifee.setBadgeCount(data.length);

      return {
        ...response.data,
        data,
      };
    } catch (e) {
      console.log('error fetch notification items', e);

      return getTypedError(e);
    } finally {
      if (!withoutLoading) {
        dispatch(
          uiActions.toggleLoader({
            name: 'notification',
            loading: false,
            global: true,
          }),
        );
      }
    }
  },
);
