import { createSlice } from '@reduxjs/toolkit';
import { NotificationState } from './types';
import { fetchItems, removeItems } from './thunk';
import { isApiError } from '@/guards';

const initialState: NotificationState = {
  items: [],
};

const slice = createSlice({
  name: 'Notification',
  initialState,
  reducers: {
    reset: () => initialState,
  },
  extraReducers: builder => {
    builder.addCase(fetchItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
      }
    });
    builder.addCase(removeItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
      }
    });
  },
});

export default slice.reducer;

export const notificationActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
  removeItemsAsync: removeItems,
};
