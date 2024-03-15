import { createSlice } from '@reduxjs/toolkit';
import { FriendState } from './types';
import { fetchItems, removeItem } from './thunk';
import { isApiError } from '@/guards';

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
      const data = action.payload;

      if (!isApiError(data)) {
        state[data.withFiltering ? 'items' : 'fullItems'] = data.data.friends;
      }
    });

    builder.addCase(removeItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.fullItems = state.fullItems.filter(({ id }) => id !== data);
      }
    });
  },
});

export default slice.reducer;

export const friendActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
  removeItemAsync: removeItem,
};
