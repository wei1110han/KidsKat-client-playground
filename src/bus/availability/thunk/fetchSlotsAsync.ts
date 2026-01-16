import { createAsyncThunk } from '@reduxjs/toolkit';
import { uiActions } from '@/bus/ui';
import { fetchSlots } from '../api';
import { FetchSlotsParams, SlotsResponse } from '../namespace';

export const fetchSlotsAsync = createAsyncThunk<
  SlotsResponse,
  FetchSlotsParams
>('availability/fetchSlots', async (params, { dispatch }) => {
  const { withoutLoading = false } = params;

  if (!withoutLoading) {
    dispatch(
      uiActions.toggleLoader({ name: 'availability_slots', loading: true }),
    );
  }

  try {
    const response = await fetchSlots();
    return response;
  } finally {
    if (!withoutLoading) {
      dispatch(
        uiActions.toggleLoader({ name: 'availability_slots', loading: false }),
      );
    }
  }
});
