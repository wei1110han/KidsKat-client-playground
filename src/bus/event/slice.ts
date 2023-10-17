import { createSlice } from '@reduxjs/toolkit';
import { EventState } from './types';
import {
  createItem,
  fetchDetail,
  fetchLastItems,
  fetchMainItems,
  fetchSubItems,
} from './thunk';

const initialState: EventState = {
  mainItems: [],
  newItems: [],
  subItems: [],
  lastItems: {
    HEADING_TO: [],
    INVITE: [],
    OPEN_HOUSE: [],
  },
  detail: null,
};

const slice = createSlice({
  name: 'Event',
  initialState,
  reducers: {
    reset: () => initialState,
  },
});

export default slice.reducer;

export const eventActions = {
  ...slice.actions,
  createItemAsync: createItem,
  fetchDetailAsync: fetchDetail,
  fetchMainItemsAsync: fetchMainItems,
  fetchSubItemsAsync: fetchSubItems,
  fetchLastItemsAsync: fetchLastItems,
};
