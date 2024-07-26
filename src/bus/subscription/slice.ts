import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { SubscriptionState } from './types';
import { createItem, fetchItems, updateTrial } from './thunk';
import { isApiError, isIAPError } from '@/guards';

const initialState: SubscriptionState = {
  isBought: false,
  items: [],
};

const slice = createSlice({
  name: 'Subscription',
  initialState,
  reducers: {
    reset: state => {
      state.isBought = false;
    },
    updateIsBought: (state, action: PayloadAction<boolean>) => {
      state.isBought = action.payload;
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = data.subscriptions;
      }
    });
    builder.addCase(createItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data) && !isIAPError(data) && typeof data === 'boolean') {
        // state.isBought = data;
      }
    });
  },
});

export default slice.reducer;

export const subscriptionActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
  createItemAsync: createItem,
  updateTrialAsync: updateTrial,
};
