import { createAsyncThunk } from '@reduxjs/toolkit';
import { Invite } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiInvite } from '../api';
import { getTypedError } from '@/helpers';

export const declineItem = createAsyncThunk(
  'invite/declineItem',
  async (payload: Invite.ReqAcceptItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'invite_actions', loading: true }),
      );

      console.log(await apiInvite.declineItem(payload));

      return payload.id;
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
