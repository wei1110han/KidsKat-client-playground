import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { RefreshState } from './types';
import { dateHandler } from '@/lib';

const initialState: RefreshState = {
  date: dateHandler.getLocalDate(),
};

const slice = createSlice({
  name: 'Refresh',
  initialState,
  reducers: {
    saveDate: (state, action: PayloadAction<string>) => {
      state.date = action.payload;
    },
  },
});

export default slice.reducer;
export const refreshActions = {
  ...slice.actions,
};
