import { createSlice } from '@reduxjs/toolkit';
import type { PayloadAction } from '@reduxjs/toolkit';

import type { UiState } from './types';
import type { Ui } from './namespace';

const initialState: UiState = {
  loaders: [],
  forms: [],

  route: '',
};

const slice = createSlice({
  name: 'Ui',
  initialState,
  reducers: {
    toggleLoader: (state: UiState, action: PayloadAction<Ui.Loader>) => {
      const index = state.loaders.findIndex(
        l => l.name === action.payload.name,
      );
      if (index !== -1) {
        state.loaders[index].loading = action.payload.loading;
      } else {
        state.loaders = [...state.loaders, action.payload];
      }
    },

    toggleForm: (state: UiState, action: PayloadAction<Ui.Form>) => {
      const index = state.forms.findIndex(
        form => form.name === action.payload.name,
      );
      if (index !== -1) {
        state.forms = state.forms.filter(
          ({ name }) => name === action.payload.name,
        );
      } else {
        state.forms = [...state.forms, action.payload];
      }
    },

    updateRoute: (state, action: PayloadAction<string>) => {
      state.route = action.payload;
    },
  },
});

export default slice.reducer;

// Action Creators Async
export const uiActions = {
  // Change
  ...slice.actions,
  //Async
};
