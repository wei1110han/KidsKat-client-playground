import { createSlice } from '@reduxjs/toolkit';
import { FamilyState } from './types';
import { createInviteItem, fetchDetail, fetchItems } from './thunk';
import { isApiError } from '@/guards';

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
    builder.addCase(createInviteItem.fulfilled, (state, action) => {
      const data = action.payload;

      if (!isApiError(data)) {
        state.items = state.items.map(item =>
          item.id === data.familyId
            ? { ...item, friendshipStatus: data.status }
            : item,
        );
      }
    });
    builder.addCase(fetchDetail.fulfilled, (state, action) => {
      if (action.payload) {
        const { data, id } = action.payload;

        console.log(data.family);

        state[id ? 'detail' : 'myDetail'] = data.family;
      }
    });
  },
});

export default slice.reducer;

export const familyActions = {
  ...slice.actions,
  fetchItemsAsync: fetchItems,
  createInviteItemAsync: createInviteItem,
  fetchDetailAsync: fetchDetail,
};
