import messaging from '@react-native-firebase/messaging';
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

      const deviceToken = await messaging().getToken();

      await apiAuth.signOut({ deviceToken });
    } catch (e) {
      console.log('error sign out thunk', e);
    }
  },
);
