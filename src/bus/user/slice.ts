import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { UserState } from './types';
import {
  createItem,
  fetchDetail,
  fetchMe,
  removeItem,
  updateDeviceToken,
  updateItem,
  updateSettings,
  updateShowQuickTour,
} from './thunk';
import { isApiError } from '@/guards';
import { User } from './namespace';

const initialState: UserState = {
  me: null,
  detail: null,
};

const slice = createSlice({
  name: 'User',
  initialState,
  reducers: {
    saveMe: (state, action: PayloadAction<User.Detail | null>) => {
      state.me = action.payload
        ? {
            ...action.payload,
            previousReminderSettings: state.me?.previousReminderSettings,
          }
        : null;
    },
    savePreviousReminderSettings: (
      state,
      action: PayloadAction<User.ReminderSettings | undefined>,
    ) => {
      if (state.me) {
        state.me.previousReminderSettings = action.payload;
      }
    },
    clearDetail: state => {
      state.detail = null;
    },
    reset: () => initialState,
  },
  extraReducers: builder => {
    builder.addCase(updateSettings.fulfilled, (state, action) => {
      const payload = action.payload;

      if (!isApiError(payload) && state.me) {
        state.me.notificationSettings = payload;
      }
    });
    builder.addCase(fetchMe.fulfilled, (state, action) => {
      const payload = action.payload;

      if (!isApiError(payload)) {
        state.me = {
          ...payload,
          previousReminderSettings: state.me?.previousReminderSettings,
        };
      }
    });
    builder.addCase(fetchDetail.fulfilled, (state, action) => {
      const payload = action.payload;
      if (!isApiError(payload)) {
        state.detail = payload;
      }
    });
  },
});

export default slice.reducer;

export const userActions = {
  ...slice.actions,
  fetchMeAsync: fetchMe,
  createItemAsync: createItem,
  fetchDetailAsync: fetchDetail,
  updateItemAsync: updateItem,
  removeItemAsync: removeItem,
  updateDeviceTokenAsync: updateDeviceToken,
  updateSettingsAsync: updateSettings,
  updateShowQuickTour,
};
