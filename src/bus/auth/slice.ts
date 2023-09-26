import { createSlice } from '@reduxjs/toolkit';
import { AuthState } from './types';
import { resendCode, signUp, validateCode } from './thunk';

const initialState: AuthState = {
  token: '',
};

const slice = createSlice({
  initialState,
  name: 'Auth',
  reducers: {},
  extraReducers: builder => {
    builder.addCase(signUp.fulfilled, (state, action) => {});
    builder.addCase(resendCode.fulfilled, (state, action) => {});
    builder.addCase(validateCode.fulfilled, (state, action) => {
      console.info(action);
    });
  },
});

export default slice.reducer;

export const authActions = {
  ...slice.actions,
  signUpAsync: signUp,
  resendCodeAsync: resendCode,
  validateCodeAsync: validateCode,
};
