import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Auth } from '../namespace';
import { apiAuth } from '../api';

export const signUp = createAsyncThunk(
  'auth/signIn',
  async (payload: Auth.ReqSignUp, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'sign_up', loading: true }));

      const response = await apiAuth.signUp(payload);

      console.log(response.data);
    } catch (e) {
      console.log('error signUn thunk', e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'sign_up', loading: false }));
    }
  },
);
