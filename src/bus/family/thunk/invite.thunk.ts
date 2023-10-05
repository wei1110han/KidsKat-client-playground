import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiFamily } from '../api';
import { Family } from '../namespace';
import { getTypedError } from '@/helpers';

export const createInviteItem = createAsyncThunk(
  'family/createInviteItem',
  async (payload: Family.ReqCreateInviteItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'family_actions', loading: true }),
      );

      const response = await apiFamily.inviteItem(payload);

      return {
        familyId: payload.friendFamilyId,
        status: response.data.friendship.status,
      };
    } catch (e) {
      console.log('error invite family items thunk', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'family_actions', loading: false }),
      );
    }
  },
);
