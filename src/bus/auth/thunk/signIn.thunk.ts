import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiAuth } from '../api';
import { Auth } from '../namespace';

export const signIn = createAsyncThunk(
  'auth/signIn',
  async (payload: Auth.ReqSignIn, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'sign_in', loading: true }));

      const response = await apiAuth.signIn(payload);

      console.log(response.data);
    } catch (e) {
      console.log('error sign in thunk', e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'sign_in', loading: false }));
    }
  },
);
