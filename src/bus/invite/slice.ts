import { createSlice } from '@reduxjs/toolkit';
import { InviteState } from './types';
import {
  acceptItem,
  bootstrapItems,
  createItem,
  declineItem,
  fetchItems,
} from './thunk';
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

    builder.addCase(acceptItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items.incoming = state.items.incoming.filter(
          ({ id }) => id !== data,
        );
      }
    });
    builder.addCase(declineItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items.incoming = state.items.incoming.filter(
          ({ id }) => id !== data,
        );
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
  acceptItemAsync: acceptItem,
  declineItemAsync: declineItem,
};
