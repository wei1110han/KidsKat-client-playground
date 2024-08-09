import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { NotificationState } from './types';
import { fetchItems, removeItem, removeItems } from './thunk';
import { isApiError } from '@/guards';
import { Notification } from './namespace';

const initialState: NotificationState = {
  items: [],
};

const slice = createSlice({
  name: 'Notification',
  initialState,
  reducers: {
    reset: () => initialState,

    addNotification: (state, action: PayloadAction<Notification.Item>) => {
      state.items = [action.payload, ...state.items];
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = data.data.filter(
          ({ type }) => type !== 'FRIENDSHIP_REQUEST_RECEIVED',
        );
      }
    });
    builder.addCase(removeItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = [];
      }
    });

    builder.addCase(removeItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = state.items.filter(({ id }) => id !== data);
      }
    });
  },
});

export default slice.reducer;

export const notificationActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
  removeItemsAsync: removeItems,
  removeItemAsync: removeItem,
};
