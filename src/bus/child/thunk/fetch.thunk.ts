import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiChild } from '../api';
import { Child } from '../namespace';

export const fetchItems = createAsyncThunk(
  'child/fetchItem',
  async (payload: Child.ReqFetchItems, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'kid', loading: true }));

      const response = await apiChild.fetchItems(payload);

      console.log(response.data);
    } catch (e) {
      console.log('error fetch children thunk', e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'kid', loading: false }));
    }
  },
);

export const fetchDetail = createAsyncThunk(
  'child/fetchDetail',
  async (payload: Child.ReqFetchDetail, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'kid', loading: true }));

      const response = await apiChild.fetchDetail(payload);

      console.log(response.data);
    } catch (e) {
      console.log('error fetch child detail thunk', e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'kid', loading: false }));
    }
  },
);
