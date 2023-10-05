import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { AppState } from './types';
import { bootstrap, reset } from './thunk';

const initialState: AppState = {
  initialize: false,
  onBoarded: {},
};

const slice = createSlice({
  name: 'App',
  initialState,
  reducers: {
    updateOnBoarded: (state, action: PayloadAction<number>) => {
      state.onBoarded = {
        ...state.onBoarded,
        [action.payload]: true,
      };
    },
    toggleInitialize: (state, action: PayloadAction<boolean>) => {
      state.initialize = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(bootstrap.fulfilled, state => {
      state.initialize = true;
    });
  },
});

export default slice.reducer;

export const appActions = {
  ...slice.actions,
  bootstrapAsync: bootstrap,
  reset,
};
