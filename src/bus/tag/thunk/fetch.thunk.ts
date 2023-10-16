import { createAsyncThunk } from '@reduxjs/toolkit';
import { Tag } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiTag } from '../api';

export const fetchItems = createAsyncThunk(
  'tag/fetchItems',
  async (payload: Tag.ReqFetchItems, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'tag', loading: true }));

      const response = await apiTag.fetchItems(payload);

      console.log(response.data);
    } catch (e) {
      console.log('error fetch tag items', e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'tag', loading: false }));
    }
  },
);
