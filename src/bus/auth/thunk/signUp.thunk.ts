import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Auth } from '../namespace';
import { apiAuth } from '../api';
import { AxiosError } from 'axios';
import { ErrorType } from '@/types/base';
import { getTypedError } from '@/helpers';

export const signUp = createAsyncThunk(
  'auth/signUp',
  async (payload: Auth.ReqSignUp, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'sign_up', loading: true }));

      await apiAuth.signUp(payload);
    } catch (e) {
      console.log('error signUn thunk', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'sign_up', loading: false }));
    }
  },
);
