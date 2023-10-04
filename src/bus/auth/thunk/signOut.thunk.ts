import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiAuth } from '../api';
import { userActions } from '@/bus/user';
import { Routes, reset } from '@/navigation';

export const signOut = createAsyncThunk(
  'auth/signOut',
  async (_, { dispatch }) => {
    try {
      await apiAuth.signOut();

      dispatch(userActions.saveMe(null));

      reset({ routes: [{ name: Routes.AUTH_NAVIGATOR }] });
    } catch (e) {
      console.log('error sign out thunk', e);
    }
  },
);
