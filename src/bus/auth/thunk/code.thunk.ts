import { createAsyncThunk } from '@reduxjs/toolkit';
import { Auth } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiAuth } from '../api';
import { getTypedError } from '@/helpers';
import { userActions } from '@/bus/user';

export const resendCode = createAsyncThunk(
  'auth/resendCode',
  async (payload: Auth.ReqResendCode, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'resend_code', loading: true }));

      const response = await apiAuth.resendCode(payload);

      console.log(response.data);
    } catch (e) {
      console.log('error resend code thunk', e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'resend_code', loading: false }));
    }
  },
);

export const validateCode = createAsyncThunk(
  'auth/validateCode',
  async (payload: Auth.ReqValidateCode, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'validate_code', loading: true }),
      );

      const response = await apiAuth.validateCode(payload);

      dispatch(userActions.saveMe(response.data.user));
      return { ...response.data, isFromUser: payload.isFromUser };
    } catch (e) {
      console.log('error validate code thunk', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'validate_code', loading: false }),
      );
    }
  },
);
