import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiAuth } from '../api';

import { Routes, reset } from '@/navigation';
import { appActions } from '@/bus/app';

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
