import { createAsyncThunk } from '@reduxjs/toolkit';
import { Tag } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiTag } from '../api';
import { getTypedError } from '@/helpers';
import { friendActions } from '@/bus/friend';

export const updateItem = createAsyncThunk(
  'tag/updateItem',
  async (payload: Tag.ReqUpdateItem, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'tag_actions', loading: true }));

      const response = await apiTag.updateItem(payload);

      dispatch(friendActions.fetchItemsAsync({ tagId: payload.id }));

      return {
        tag: response.data.tag,
        id: payload.id,
      };
    } catch (e) {
      console.log('error update tag item', e);
      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'tag_actions', loading: false }));
    }
  },
);
