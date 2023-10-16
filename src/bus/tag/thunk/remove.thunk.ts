import { createAsyncThunk } from '@reduxjs/toolkit';
import { Tag } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiTag } from '../api';
import { getTypedError } from '@/helpers';

export const removeItem = createAsyncThunk(
  'tag/removeItem',
  async (payload: Tag.ReqRemoveItem, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'tag_actions', loading: true }));

      const response = await apiTag.removeItem(payload);

      console.log(response.data);
    } catch (e) {
      console.log('error remove tag item', e);
      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'tag_actions', loading: false }));
    }
  },
);
