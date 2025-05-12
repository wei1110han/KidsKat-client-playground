import { createAsyncThunk } from '@reduxjs/toolkit';
import { Group } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiGroup } from '../api';
import { getTypedError } from '@/helpers';

export const leaveItem = createAsyncThunk(
  'group/leaveItem',
  async (payload: Group.ReqLeaveItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'group_actions', loading: true }),
      );

      await apiGroup.leaveItem(payload);

      return payload;
    } catch (e) {
      console.log('error leave from group', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'group_actions', loading: false }),
      );
    }
  },
);
