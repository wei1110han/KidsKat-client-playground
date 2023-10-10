import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { UserState } from './types';
import { createItem, fetchMe } from './thunk';
import { isApiError } from '@/guards';
import { User } from './namespace';

const initialState: UserState = {
  me: null,
};

const slice = createSlice({
  name: 'User',
  initialState,
  reducers: {
    saveMe: (state, action: PayloadAction<User.Detail | null>) => {
      state.me = action.payload;
    },
    reset: () => initialState,
  },
  extraReducers: builder => {
    builder.addCase(fetchMe.fulfilled, (state, action) => {
      const payload = action.payload;
      if (!isApiError(payload)) {
        state.me = payload.user;
      }
    });
  },
});

export default slice.reducer;

export const userActions = {
  ...slice.actions,
  fetchMeAsync: fetchMe,
  createItemAsync: createItem,
};
