import { PayloadAction, createSlice, isFulfilled } from '@reduxjs/toolkit';
import { GroupState } from './types';
import {
  createItem,
  fetchItems,
  fetchDetail,
  updateItem,
  removeItem,
  searchItem,
  joinItem,
  leaveItem,
} from './thunk';
import { Group } from './namespace';
import { isApiError } from '@/guards';

const initialState: GroupState = {
  items: [],
  detail: null,
};

const isUpdateItemsFulfilled = isFulfilled(createItem, joinItem);
const isRemoveItemsFulfilled = isFulfilled(removeItem, leaveItem);
const isFindItemsFulfilled = isFulfilled(fetchDetail, searchItem);

const slice = createSlice({
  name: 'Group',
  initialState,
  reducers: {
    reset: () => initialState,
    clearDetail: state => {
      state.detail = null;
    },
    clearItems: state => {
      state.items = [];
    },
    saveDetail: (state, action: PayloadAction<Group.Detail>) => {
      state.detail = action.payload;
    },
    createItem: (state, action: PayloadAction<Group.Item>) => {
      const data = action.payload;

      state.items = [...state.items, data];
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = data?.data;
      }
    });

    builder.addCase(updateItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        const updatedItem = data.group.data;

        const index = state.items.findIndex(({ id }) => id === updatedItem.id);
        if (index !== -1) {
          state.items[index] = updatedItem;
        }

        if (state.detail?.id === updatedItem.id) {
          state.detail = updatedItem;
        }
      }
    });

    builder.addMatcher(
      action => isFindItemsFulfilled(action),
      (state, action) => {
        const data = action.payload;

        if (!isApiError(data)) {
          state.detail = data;
        }
      },
    );

    builder.addMatcher(
      action => isUpdateItemsFulfilled(action),
      (state, action) => {
        const data = action.payload;

        if (!isApiError(data)) {
          state.items = [...state.items, data].sort(
            (group, nextGroup) => group.id - nextGroup.id,
          );
        }
      },
    );

    builder.addMatcher(
      action => isRemoveItemsFulfilled(action),
      (state, action) => {
        const data = action.payload;

        if (!isApiError(data)) {
          state.items = state.items.filter(({ id }) => id !== data.id);

          if (data.id === state.detail?.id) {
            state.detail = null;
          }
        }
      },
    );
  },
});

export default slice.reducer;

export const groupActions = {
  ...slice.actions,
  createItemAsync: createItem,
  updateItemAsync: updateItem,
  removeItemAsync: removeItem,
  fetchItemsAsync: fetchItems,
  fetchDetailAsync: fetchDetail,
  searchItemAsync: searchItem,
  joinItemAsync: joinItem,
  leaveItemAsync: leaveItem,
};
