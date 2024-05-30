import { createAsyncThunk } from '@reduxjs/toolkit';
import { Tag } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiTag } from '../api';
import { getTypedError } from '@/helpers';

export const fetchItems = createAsyncThunk(
  'tag/fetchItems',
  async (payload: Tag.ReqFetchItems, { dispatch }) => {
    const { withoutLoading, ...rest } = payload;

    try {
      if (!withoutLoading) {
        dispatch(uiActions.toggleLoader({ name: 'tag', loading: true }));
      }

      const response = await apiTag.fetchItems(rest);

      console.log(response.data);

      return response.data;
    } catch (e) {
      console.log('error fetch tag items', e);

      return getTypedError(e);
    } finally {
      if (!withoutLoading) {
        dispatch(uiActions.toggleLoader({ name: 'tag', loading: false }));
      }
    }
  },
);

export const fetchDetail = createAsyncThunk(
  'tag/fetchDetail',
  async (payload: Tag.ReqFetchDetail, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'tag', loading: true }));

      const response = await apiTag.fetchDetail(payload);

      return response.data;
    } catch (e) {
      console.log('error fetch tag detail', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'tag', loading: false }));
    }
  },
);
