import { createAsyncThunk } from '@reduxjs/toolkit';
import { Tag } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiTag } from '../api';
import { getTypedError } from '@/helpers';

export const fetchItems = createAsyncThunk(
  'tag/fetchItems',
  async (payload: Tag.ReqFetchItems, { dispatch }) => {
    const { withoutLoader = false, ...rest } = payload;

    try {
      if (!withoutLoader) {
        dispatch(uiActions.toggleLoader({ name: 'tag', loading: true }));
      }

      const response = await apiTag.fetchItems(rest);

      return response.data;
    } catch (e) {
      console.log('error fetch tag items', e);

      return getTypedError(e);
    } finally {
      if (!withoutLoader) {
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
