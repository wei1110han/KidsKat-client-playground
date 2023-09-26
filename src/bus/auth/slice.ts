import { createSlice } from '@reduxjs/toolkit';
import { AuthState } from './types';
import { signUp } from './thunk';

const initialState: AuthState = {
  token: '',
};

const slice = createSlice({
  initialState,
  name: 'Auth',
  reducers: {},
  extraReducers: builder => {
    builder.addCase(signUp.fulfilled, (state, action) => {});
  },
});

export default slice.reducer;

export const authActions = {
  ...slice.actions,
  signUpAsync: signUp,
};
