import notifee from '@notifee/react-native';
import { getMessaging } from '@react-native-firebase/messaging';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiAuth } from '../api';

import { reset } from '@/navigation/helpers';
import { appActions } from '@/bus/app';
import { Routes } from '@/navigation/helpers/Routes';
import { userActions } from '@/bus/user';

export const signOut = createAsyncThunk(
  'auth/signOut',
  async (_, { dispatch }) => {
    try {
      dispatch(appActions.reset());

      reset({ routes: [{ name: Routes.AUTH_NAVIGATOR }] });

      await notifee.setBadgeCount(0);
      await notifee.cancelAllNotifications();

      const deviceToken = await getMessaging().getToken();

      await apiAuth.signOut({ deviceToken });
    } catch (e) {
      console.log('error sign out thunk', e);
    }
  },
);
