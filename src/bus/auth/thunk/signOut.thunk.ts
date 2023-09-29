import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiAuth } from '../api';
import { userActions } from '@/bus/user';

export const signOut = createAsyncThunk(
  'auth/signOut',
  async (_, { dispatch }) => {
    try {
      await apiAuth.signOut();

      dispatch(userActions.saveMe(null));
    } catch (e) {
      console.log('error sign out thunk', e);
    }
  },
);
