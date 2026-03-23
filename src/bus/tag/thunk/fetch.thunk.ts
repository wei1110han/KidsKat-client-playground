import { createAsyncThunk } from '@reduxjs/toolkit';
import { Tag } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiTag } from '../api';
import { getTypedError } from '@/helpers';
import { tagActions } from '../slice';
import * as tagSelectors from '../selectors';
import { RootState } from '@/store/rootReducer';
import { appSelectors } from '@/bus/app';

export const fetchItems = createAsyncThunk(
  'tag/fetchItems',
  async (payload: Tag.ReqFetchItems, { dispatch }) => {
    const { withoutLoading, ...rest } = payload;

    try {
      if (!withoutLoading) {
        dispatch(uiActions.toggleLoader({ name: 'tag', loading: true }));
      }

      const response = await apiTag.fetchItems(rest);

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
  async (payload: Tag.ReqFetchDetail, { dispatch, getState }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'tag', loading: true }));

      const tags = tagSelectors.getItems(getState() as RootState);
      const isAPIConnected = appSelectors.getIsAPIConnected(
        getState() as RootState,
      );

      const tag = tags.find(({ id }) => id === payload.id);

      if (tag) {
        dispatch(tagActions.saveDetail(tag));

        if (!isAPIConnected) {
          return tag;
        }
      }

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
