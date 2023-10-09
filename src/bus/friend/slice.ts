import { createSlice } from '@reduxjs/toolkit';
import { FriendState } from './types';
import { fetchItems } from './thunk';

const initialState: FriendState = {
  items: [],
};

const slice = createSlice({
  initialState,
  name: 'Friend',
  reducers: {
    reset: () => initialState,
  },
  extraReducers: builder => {
    builder.addCase(fetchItems.fulfilled, (state, action) => {
      if (action.payload) {
        state.items = action.payload.friends;
      }
    });
  },
});

export default slice.reducer;

export const friendActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
};
