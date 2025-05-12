import { createAsyncThunk } from '@reduxjs/toolkit';
import { Group } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiGroup } from '../api';
import { getTypedError } from '@/helpers';

export const joinItem = createAsyncThunk(
  'group/joinItem',
  async (payload: Group.ReqJoinItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'group_actions', loading: true }),
      );

      const response = await apiGroup.joinItem(payload);

      return response.data.data;
    } catch (e) {
      console.log('error join to group', e);
      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'group_actions', loading: false }),
      );
    }
  },
);
