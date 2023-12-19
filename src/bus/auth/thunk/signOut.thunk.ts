import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiAuth } from '../api';

import { reset } from '@/navigation/helpers';
import { appActions } from '@/bus/app';
import { Routes } from '@/navigation/helpers/Routes';

export const signOut = createAsyncThunk(
  'auth/signOut',
  async (_, { dispatch }) => {
    try {
      dispatch(appActions.reset());

      reset({ routes: [{ name: Routes.AUTH_NAVIGATOR }] });

      await apiAuth.signOut();
    } catch (e) {
      console.log('error sign out thunk', e);
    }
  },
);
