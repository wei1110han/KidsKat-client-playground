import { createAsyncThunk } from '@reduxjs/toolkit';
import { Group } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiGroup } from '../api';
import { getTypedError } from '@/helpers';

export const updateItem = createAsyncThunk(
  'group/updateItem',
  async (payload: Group.ReqUpdateItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'group_actions', loading: true }),
      );

      const response = await apiGroup.updateItem(payload);

      return {
        group: response.data,
        id: payload.id,
      };
    } catch (e) {
      console.log('error update group item', e);
      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'group_actions', loading: false }),
      );
    }
  },
);
