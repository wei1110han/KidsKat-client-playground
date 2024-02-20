import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { AuthState } from './types';
import { resendCode, signIn, signOut, signUp, validateCode } from './thunk';
import { isApiError } from '@/guards';

const initialState: AuthState = {
  token: '',
};

const slice = createSlice({
  initialState,
  name: 'Auth',
  reducers: {
    saveToken: (state, action: PayloadAction<string>) => {
      state.token = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(signOut.fulfilled, state => {
      state.token = '';
    });
    builder.addCase(validateCode.fulfilled, (state, action) => {
      const payload = action.payload;
      if (!isApiError(payload)) {
        if (!payload.isFromUser) {
          state.token = payload.token;
        }
      }
    });
  },
});

export default slice.reducer;

export const authActions = {
  ...slice.actions,
  signInAsync: signIn,
  signUpAsync: signUp,
  resendCodeAsync: resendCode,
  validateCodeAsync: validateCode,
  signOutAsync: signOut,
};
