import { createAsyncThunk } from '@reduxjs/toolkit';
import { Invite } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiInvite } from '../api';
import { getTypedError } from '@/helpers';
import { friendActions } from '@/bus/friend';
import { notificationActions } from '@/bus/notification';

export const acceptItem = createAsyncThunk(
  'invite/acceptItem',
  async (payload: Invite.ReqAcceptItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'invite_actions', loading: true }),
      );

      await apiInvite.acceptItem(payload);

      dispatch(friendActions.fetchItemsAsync({}));
      dispatch(notificationActions.fetchItemsAsync({}));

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
