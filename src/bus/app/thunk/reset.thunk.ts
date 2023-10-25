import { childActions } from '@/bus/child';
import { eventActions } from '@/bus/event';
import { familyActions } from '@/bus/family';
import { friendActions } from '@/bus/friend';
import { inviteActions } from '@/bus/invite';
import { subscriptionActions } from '@/bus/subscription';
import { tagActions } from '@/bus/tag';
import { userActions } from '@/bus/user';
import { createAsyncThunk } from '@reduxjs/toolkit';

export const reset = createAsyncThunk('app/reset', (_, { dispatch }) => {
  dispatch(childActions.reset());
  dispatch(userActions.reset());
  dispatch(familyActions.reset());
  dispatch(friendActions.reset());
  dispatch(inviteActions.reset());
  dispatch(tagActions.reset());
  dispatch(eventActions.reset());
  dispatch(subscriptionActions.reset());
});
