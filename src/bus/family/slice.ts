import { createSlice } from '@reduxjs/toolkit';
import { FamilyState } from './types';
import { createInviteItem, fetchItems } from './thunk';
import { isApiError } from '@/guards';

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
    builder.addCase(createInviteItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = state.items.map(item =>
          item.id === data.familyId
            ? { ...item, friendshipStatus: data.status }
            : item,
        );
      }
    });
  },
});

export default slice.reducer;

export const familyActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
  createInviteItemAsync: createInviteItem,
};
