import { createSlice } from '@reduxjs/toolkit';
import { ChildState } from './types';
import { fetchDetail, fetchItems } from './thunk';

const initialState: ChildState = {
  items: [],
  detail: null,
};

const slice = createSlice({
  name: 'Child',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(fetchItems.fulfilled, () => {});
    builder.addCase(fetchDetail.fulfilled, () => {});
  },
});
export default slice.reducer;

export const childActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
  fetchDetailAsync: fetchDetail,
};
