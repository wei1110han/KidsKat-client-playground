import { createAsyncThunk } from '@reduxjs/toolkit';
import { Tag } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiTag } from '../api';

export const fetchItem = createAsyncThunk(
  'tag/fetchItem',
  async (payload: Tag.ReqFetchItems, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'tag', loading: true }));

      const response = await apiTag.fetchItems(payload);

      console.log(response.data);
    } catch (e) {
      console.log('error remove tag item', e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'tag', loading: false }));
    }
  },
);
