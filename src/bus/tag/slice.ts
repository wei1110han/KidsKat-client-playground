import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { TagState } from './types';
import {
  createItem,
  fetchDetail,
  fetchItems,
  removeItem,
  updateItem,
} from './thunk';
import { isApiError } from '@/guards';
import { Tag } from './namespace';

const initialState: TagState = {
  items: [],
  detail: null,
};

const slice = createSlice({
  name: 'Tag',
  initialState,
  reducers: {
    reset: () => initialState,
    saveDetail: (state, action: PayloadAction<Tag.Detail>) => {
      state.detail = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(createItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = [...state.items, data];
      }
    });
    builder.addCase(updateItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        const index = state.items.findIndex(({ id }) => id === data.id);

        if (index !== -1) {
          state.items[index] = data.tag;
        }
      }
    });
    builder.addCase(removeItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = state.items.filter(({ id }) => id !== data.id);

        if (data.id === state.detail?.id) {
          state.detail = null;
        }
      }
    });

    builder.addCase(fetchItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = data?.data;
      }
    });
    builder.addCase(fetchDetail.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.detail = data;
      }
    });
  },
});

export default slice.reducer;

export const tagActions = {
  ...slice.actions,
  createItemAsync: createItem,
  fetchItemsAsync: fetchItems,
  removeItemAsync: removeItem,
  updateItemAsync: updateItem,
  fetchDetailAsync: fetchDetail,
};
