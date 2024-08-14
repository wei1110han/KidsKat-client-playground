import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { AppState } from './types';
import { bootstrap, checkAPIConnection, reset } from './thunk';

const initialState: AppState = {
  initialize: false,
  isAPIConnected: true,
};

const slice = createSlice({
  name: 'App',
  initialState,
  reducers: {
    toggleInitialize: (state, action: PayloadAction<boolean>) => {
      state.initialize = action.payload;
    },
    toggleIsAPIConnected: (state, action: PayloadAction<boolean>) => {
      action.payload = state.isAPIConnected;
    },
  },
  extraReducers: builder => {
    builder.addCase(bootstrap.fulfilled, state => {
      state.initialize = true;
    });
    builder.addCase(checkAPIConnection.fulfilled, (state, action) => {
      state.isAPIConnected = action.payload;
    });
  },
});

export default slice.reducer;

export const appActions = {
  ...slice.actions,
  bootstrapAsync: bootstrap,
  checkAPIConnectionAsync: checkAPIConnection,
  reset,
};
