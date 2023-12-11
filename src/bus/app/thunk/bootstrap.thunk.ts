import { authSelectors } from '@/bus/auth';
import { userActions } from '@/bus/user';
import { RootState } from '@/store/rootReducer';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { appActions } from '../slice';
import { Routes, reset } from '@/navigation';
import { familyActions } from '@/bus/family';
import { tagActions } from '@/bus/tag';
import { subscriptionActions } from '@/bus/subscription';
import { notificationActions } from '@/bus/notification';
import { inviteActions } from '@/bus/invite';

export const bootstrap = createAsyncThunk(
  'app/bootstrap',
  async (_, { dispatch, getState }) => {
    try {
      dispatch(appActions.toggleInitialize(false));
      const token = authSelectors.getToken(getState() as RootState);

      if (token) {
        await Promise.allSettled([
          dispatch(userActions.fetchMeAsync()),
          dispatch(familyActions.fetchDetailAsync({})),
          dispatch(tagActions.fetchItemsAsync({})),
          dispatch(subscriptionActions.fetchItemsAsync({})),
          dispatch(notificationActions.fetchItemsAsync({})),
          dispatch(inviteActions.fetchItemsAsync({ type: 'incoming' })),
        ]);
      } else {
        reset({ routes: [{ name: Routes.AUTH_NAVIGATOR }] });
        dispatch(appActions.reset());
      }
    } catch (e) {
      console.log('error app bootstrap thunk', e);
    }
  },
);
