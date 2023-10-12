import { createSlice } from '@reduxjs/toolkit';
import { InviteState } from './types';
import { bootstrapItems, createItem, fetchItems } from './thunk';
import { isApiError } from '@/guards';

const initialState: InviteState = {
  items: {
    incoming: [],
    outgoing: [],
  },
};

const slice = createSlice({
  name: 'Invite',
  initialState,
  reducers: {
    reset: () => initialState,
  },
  extraReducers: builder => {
    builder.addCase(fetchItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items[data.type] = data.requests;
      }
    });
  },
});

export default slice.reducer;

export const inviteActions = {
  ...slice.actions,
  createItemAsync: createItem,
  fetchItemsAsync: fetchItems,
  bootstrapItemsAsync: bootstrapItems,
};
