import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiChild } from '../api';
import { Child } from '../namespace';
import { getTypedError } from '@/helpers';
import { childActions } from '../slice';

export const fetchItems = createAsyncThunk(
  'child/fetchItem',
  async (payload: Child.ReqFetchItems, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'child', loading: true }));

      const response = await apiChild.fetchItems(payload);

      return response.data;
    } catch (e) {
      console.log('error fetch children thunk', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'child', loading: false }));
    }
  },
);

export const fetchDetail = createAsyncThunk(
  'child/fetchDetail',
  async (payload: Child.ReqFetchDetail, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'child', loading: true }));
      dispatch(childActions.clearDetail());

      const response = await apiChild.fetchDetail(payload);

      return response.data;
    } catch (e) {
      console.log('error fetch child detail thunk', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'child', loading: false }));
    }
  },
);
