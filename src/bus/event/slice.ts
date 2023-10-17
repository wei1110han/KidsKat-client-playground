import { createSlice } from '@reduxjs/toolkit';
import { EventState } from './types';
import {
  createItem,
  fetchLastItems,
  fetchMainItems,
  fetchSubItems,
  fetchDetail,
  fetchNewItems,
  cancelItem,
  updateItem,
} from './thunk';

const initialState: EventState = {
  mainItems: [],
  newItems: [],
  subItems: [],
  lastItems: {
    HEADING_TO: [],
    INVITE: [],
    OPEN_HOUSE: [],
  },
  detail: null,
};

const slice = createSlice({
  name: 'Event',
  initialState,
  reducers: {
    reset: () => initialState,
  },
  extraReducers: builder => {
    builder.addCase(createItem.fulfilled, () => {});
  },
});

export default slice.reducer;

export const eventActions = {
  ...slice.actions,
  createItemAsync: createItem,
  fetchDetailAsync: fetchDetail,
  fetchMainItemsAsync: fetchMainItems,
  fetchSubItemsAsync: fetchSubItems,
  fetchLastItemsAsync: fetchLastItems,
  fetchNewItemsAsync: fetchNewItems,
  cancelItemAsync: cancelItem,
  updateItemAsync: updateItem,
};
