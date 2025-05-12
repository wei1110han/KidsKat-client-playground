import { createAsyncThunk } from '@reduxjs/toolkit';
import { Group } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiGroup } from '../api';
import { getTypedError } from '@/helpers';

export const removeItem = createAsyncThunk(
  'group/removeItem',
  async (payload: Group.ReqRemoveItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'group_actions', loading: true }),
      );

      await apiGroup.removeItem(payload);

      return payload;
    } catch (e) {
      console.log('error remove group item', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'group_actions', loading: false }),
      );
    }
  },
);
