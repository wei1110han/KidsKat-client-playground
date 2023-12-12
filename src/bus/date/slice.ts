import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { DateState } from './types';

const initialState: DateState = {
  calendar: new Date().toISOString().split('T')[0],
  home: '',
};

const slice = createSlice({
  initialState,
  name: 'Date',
  reducers: {
    saveHome: (state, action: PayloadAction<string>) => {
      state.home = action.payload;
    },
    saveCalendar: (state, action: PayloadAction<string>) => {
      state.calendar = action.payload;
    },
  },
});

export default slice.reducer;
export const dateActions = {
  ...slice.actions,
};
