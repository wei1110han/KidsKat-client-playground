import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { OnboardingState } from './types';

const initialState: OnboardingState = {
  items: {},
  shoudShowQuickTour: true,
};

const slice = createSlice({
  name: 'Onboarding',
  initialState,
  reducers: {
    updateItems: (state, action: PayloadAction<number>) => {
      state.items = {
        ...state.items,
        [action.payload]: true,
      };
    },
    showQuickTour: (state, action: PayloadAction<boolean>) => {
      state.shoudShowQuickTour = action.payload;
    },
  },
});

export default slice.reducer;

export const onboardingActions = {
  ...slice.actions,
};
