import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { AppState } from './types';

const initialState: AppState = {
  initialize: false,
  wasOnBoarded: false,
};

const slice = createSlice({
  name: 'App',
  initialState,
  reducers: {
    saveInitialize: (state: AppState, action: PayloadAction<boolean>) => {
      state.initialize = action.payload;
    },
    toggleWasOnBoarded: (state: AppState, action: PayloadAction<boolean>) => {
      state.wasOnBoarded = action.payload;
    },
  },
});

export default slice.reducer;

export const appActions = slice.actions;
