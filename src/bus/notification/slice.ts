import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { NotificationState } from './types';
import { fetchItems, removeItem, removeByCategory } from './thunk';
import { isApiError } from '@/guards';
import { Notification } from './namespace';
import { FRIENDSHIP_TYPES } from './constants';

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
  extraReducers: (builder) => {
    builder.addCase(fetchItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = data.data;
      }
    });
    builder.addCase(removeItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = state.items.filter(({ id }) => id !== data);
      }
    });
    builder.addCase(removeByCategory.fulfilled, (state, action) => {
      const category = action.payload;

      if (!isApiError(category)) {
        switch (category) {
          case Notification.NotificationCategory.FRIENDS:
            state.items = state.items.filter(
              ({ type }) => !FRIENDSHIP_TYPES.includes(type),
            );
            break;
          case Notification.NotificationCategory.EVENTS:
            state.items = state.items.filter(({ type }) =>
              FRIENDSHIP_TYPES.includes(type),
            );
            break;
          default:
            break;
        }
      }
    });
  },
});

export default slice.reducer;

export const notificationActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
  removeItemAsync: removeItem,
  removeByCategoryAsync: removeByCategory,
};
