import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Slot } from './namespace';
import { fetchSlotsAsync } from './thunk/fetchSlotsAsync';

interface AvailabilityState {
  friendSlots: Slot[];
  userSlots: Slot[];
}

const initialState: AvailabilityState = {
  friendSlots: [],
  userSlots: [],
};

export const availabilitySlice = createSlice({
  name: 'availability',
  initialState,
  reducers: {
    resetSlots: state => {
      state.friendSlots = [];
      state.userSlots = [];
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchSlotsAsync.fulfilled, (state, action) => {
      state.friendSlots = action.payload.friendSlots;
      state.userSlots = action.payload.userSlots;
    });
  },
});

export const availabilityActions = {
  ...availabilitySlice.actions,
  fetchSlotsAsync,
};

export const availabilityReducer = availabilitySlice.reducer;
