import { createAsyncThunk } from '@reduxjs/toolkit';
import { Auth } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiAuth } from '../api';
import { getTypedError } from '@/helpers';
import { userActions } from '@/bus/user';
import { authActions } from '../slice';
import { familyActions } from '@/bus/family';
import { notificationActions } from '@/bus/notification';

export const resendCode = createAsyncThunk(
  'auth/resendCode',
  async (payload: Auth.ReqResendCode, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'resend_code', loading: true }));

      const response = await apiAuth.resendCode(payload);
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

      console.log(payload);

      const response = await apiAuth.validateCode(payload);

      if (!payload.isFromUser) {
        dispatch(authActions.saveToken(response.data.token));
      }

      dispatch(userActions.saveMe(response.data.user));
      await Promise.all([
        dispatch(familyActions.fetchDetailAsync({})),
        dispatch(notificationActions.fetchItemsAsync({})),
      ]);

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
