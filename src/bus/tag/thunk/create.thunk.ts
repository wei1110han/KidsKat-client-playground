import { createAsyncThunk } from '@reduxjs/toolkit';
import { Tag } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiTag } from '../api';
import { getTypedError } from '@/helpers';

export const createItem = createAsyncThunk(
  'tag/createItem',
  async (payload: Tag.ReqCreateItem, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'tag_actions', loading: true }));

      const response = await apiTag.createItem(payload);

      console.log(response.data);
    } catch (e) {
      console.log('error create tag item', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'tag_actions', loading: false }));
    }
  },
);
