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

    saveDetail: (state, action: PayloadAction<Family.Detail>) => {
      state.detail = action.payload;
    },
    clearItems: state => {
      state.items = [];
    },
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
      // state.myDetail = null;
    },
  },
  extraReducers: builder => {
    builder.addCase(fetchItems.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = data.data;
      }
    });

    builder.addCase(fetchDetail.fulfilled, (state, action) => {
      const payload = action.payload;

      if (!isApiError(payload)) {
        const { data, id } = payload;

        state[id ? 'detail' : 'myDetail'] = data;
      }
    });

    builder.addCase(updateMyDetail.fulfilled, (state, action) => {
      const data = action.payload;
      if (!isApiError(data)) {
        state.myDetail = data;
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
