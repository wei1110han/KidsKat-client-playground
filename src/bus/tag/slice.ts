import { createSlice } from '@reduxjs/toolkit';
import { TagState } from './types';

const initialState: TagState = {
  items: [],
};

const slice = createSlice({
  name: 'Tag',
  initialState,
  reducers: {
    reset: () => initialState,
  },
});

export default slice.reducer;

export const tagActions = {
  ...slice.actions,
};
