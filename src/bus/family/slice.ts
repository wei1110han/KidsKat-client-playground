import { createSlice } from '@reduxjs/toolkit';
import { FamilyState } from './types';
import { fetchItems, inviteItem } from './thunk';

const initialState: FamilyState = {
  items: [],
};

const slice = createSlice({
  name: 'Family',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(fetchItems.fulfilled, (state, action) => {});
    builder.addCase(inviteItem.fulfilled, (state, action) => {});
  },
});

export default slice.reducer;

export const familyActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
  inviteItemAsync: inviteItem,
};
