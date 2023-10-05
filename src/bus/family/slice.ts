import { createSlice } from '@reduxjs/toolkit';
import { FamilyState } from './types';
import { fetchItems, inviteItem } from './thunk';

const initialState: FamilyState = {
  items: [],
};

const slice = createSlice({
  name: 'Family',
  initialState,
  reducers: {
    reset: () => initialState,
  },
  extraReducers: builder => {
    builder.addCase(fetchItems.fulfilled, (state, action) => {
      if (action.payload) {
        state.items = action.payload.families;
      }
    });
    builder.addCase(inviteItem.fulfilled, (state, action) => {});
  },
});

export default slice.reducer;

export const familyActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
  inviteItemAsync: inviteItem,
};
