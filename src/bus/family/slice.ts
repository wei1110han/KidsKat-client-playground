import { PayloadAction, createSlice } from '@reduxjs/toolkit';
import { FamilyState } from './types';
import { fetchDetail, fetchItems, updateMyDetail } from './thunk';
import { isApiError } from '@/guards';
import { Family } from './namespace';

const initialState: FamilyState = {
  items: [],

  myDetail: null,
  detail: null,
};

const slice = createSlice({
  name: 'Family',
  initialState,
  reducers: {
    reset: () => initialState,
    updateItemStatus: (
      state,
      action: PayloadAction<Family.UpdateItemStatusPayload>,
    ) => {
      const { familyId, status } = action.payload;
      state.items = state.items.map(item =>
        item.id === familyId ? { ...item, friendshipStatus: status } : item,
      );
    },
    clearDetail: state => {
      state.detail = null;
    },
    clearMyDetail: state => {
      state.myDetail = null;
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchItems.fulfilled, (state, action) => {
      if (action.payload) {
        state.items = action.payload.families;
      }
    });

    builder.addCase(fetchDetail.fulfilled, (state, action) => {
      if (action.payload) {
        const { data, id } = action.payload;

        state[id ? 'detail' : 'myDetail'] = data.family;
      }
    });

    builder.addCase(updateMyDetail.fulfilled, (state, action) => {
      const data = action.payload;
      if (!isApiError(data)) {
        state.myDetail = data.family;
      }
    });
  },
});

export default slice.reducer;

export const familyActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
  fetchDetailAsync: fetchDetail,
  updateMyDetailAsync: updateMyDetail,
};
