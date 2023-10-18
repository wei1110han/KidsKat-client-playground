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
import { isApiError } from '@/guards';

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
    builder.addCase(updateItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.detail = data.event;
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
