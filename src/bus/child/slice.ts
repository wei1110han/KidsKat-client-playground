import { createSlice } from '@reduxjs/toolkit';
import { ChildState } from './types';
import {
  fetchDetail,
  fetchItems,
  createItem,
  removeItem,
  updateItem,
} from './thunk';
import { isApiError } from '@/guards';

const initialState: ChildState = {
  items: [],
  detail: null,
};

const slice = createSlice({
  name: 'Child',
  initialState,
  reducers: {
    reset: () => initialState,
    clearDetail: state => {
      state.detail = null;
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = data.kids;
      }
    });
    builder.addCase(fetchDetail.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.detail = data.kid;
      }
    });
    builder.addCase(createItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items.push(data.kid);
      }
    });

    builder.addCase(updateItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = state.items.map(item =>
          item.id === data.kid.id ? data.kid : item,
        );
      }
    });
    builder.addCase(removeItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = state.items.filter(({ id }) => id !== data.id);
      }
    });
  },
});
export default slice.reducer;

export const childActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
  fetchDetailAsync: fetchDetail,
  createItemAsync: createItem,
  removeItemAsync: removeItem,
  updateItemAsync: updateItem,
};
