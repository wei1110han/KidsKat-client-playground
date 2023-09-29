import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Family } from '../namespace';
import { apiFamily } from '../api';

export const fetchItems = createAsyncThunk(
  'family/fetchItems',
  async (payload: Family.ReqFetchItems, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'family', loading: true }));

      const response = await apiFamily.fetchItems(payload);

      console.log(response.data);
    } catch (e) {
      console.log('error fetch family items thunk', e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'family', loading: false }));
    }
  },
);
