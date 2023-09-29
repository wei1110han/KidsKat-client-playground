import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { AppState } from './types';
import { bootstrap } from './thunk';

const initialState: AppState = {
  initialize: false,
};

const slice = createSlice({
  name: 'App',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(bootstrap.fulfilled, state => {
      state.initialize = true;
    });
  },
});

export default slice.reducer;

export const appActions = { ...slice.actions, bootstrapAsync: bootstrap };
