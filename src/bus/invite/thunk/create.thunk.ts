import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiInvite } from '../api';
import { Invite } from '../namespace';
import { getTypedError } from '@/helpers';
import { familyActions } from '@/bus/family';

export const createItem = createAsyncThunk(
  'invite/createItem',
  async (payload: Invite.ReqCreateItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'invite_actions', loading: true }),
      );

      const response = await apiInvite.createItem(payload);

      dispatch(
        familyActions.updateItemStatus({
          familyId: payload.friendFamilyId,
          status: response.data.status || response.data.friendship.status,
        }),
      );

      return;
    } catch (e) {
      console.log('error create invite thunk', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'invite_actions', loading: false }),
      );
    }
  },
);
