import notifee from '@notifee/react-native';
import { getTypedError } from '@/helpers';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Notification } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiNotification } from '../api';
import { FRIENDSHIP_TYPES } from '../constants';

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

      const generalNotifications = response.data.data.filter(
        ({ type }) => !FRIENDSHIP_TYPES.includes(type),
      );
      await notifee.setBadgeCount(generalNotifications.length);

      return response.data;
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
