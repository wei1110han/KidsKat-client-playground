import { createSlice } from '@reduxjs/toolkit';
import { TagState } from './types';
import { createItem, fetchItems, removeItem, updateItem } from './thunk';

const initialState: TagState = {
  items: [],
};

const slice = createSlice({
  name: 'Tag',
  initialState,
  reducers: {
    reset: () => initialState,
  },
});

export default slice.reducer;

export const tagActions = {
  ...slice.actions,
  createItemAsync: createItem,
  fetchItemsAsync: fetchItems,
  removeItemAsync: removeItem,
  updateItem: updateItem,
};
