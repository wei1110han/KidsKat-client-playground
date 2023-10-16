import { createSlice } from '@reduxjs/toolkit';
import { FriendState } from './types';
import { fetchItems } from './thunk';

const initialState: FriendState = {
  items: [],
  fullItems: [],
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
        state[action.payload.withFiltering ? 'items' : 'fullItems'] =
          action.payload.data.friends;
      }
    });
  },
});

export default slice.reducer;

export const friendActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
};
