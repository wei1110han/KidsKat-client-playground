import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { RefreshState } from './types';
import { dateHandler } from '@/lib';
import { Refresh } from './namespace';
import { callActions } from './thunk';

const initialState: RefreshState = {
  date: dateHandler.getLocalDate(),
  actions: [],
};

const slice = createSlice({
  name: 'Refresh',
  initialState,
  reducers: {
    saveDate: (state, action: PayloadAction<string>) => {
      state.date = action.payload;
    },
    saveAction: (state, action: PayloadAction<Refresh.Action>) => {
      state.actions = [
        ...state.actions.filter(
          ({ name, type }) =>
            name !== action.payload.name && type !== action.payload.name,
        ),
        action.payload,
      ];
    },
    cleatActionsByType: (state, action: PayloadAction<Refresh.Type>) => {
      state.actions = state.actions.filter(
        ({ type }) => type !== action.payload,
      );
    },
  },
});

export default slice.reducer;
export const refreshActions = {
  ...slice.actions,
  callActionsAsync: callActions,
};
