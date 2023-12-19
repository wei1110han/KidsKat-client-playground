import { uiActions } from '@/bus/ui';
import { getTypedError } from '@/helpers';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiUser } from '../api';
import { User } from '../namespace';
import { familyActions } from '@/bus/family';
import { userSelectors } from '..';
import { RootState } from '@/store/rootReducer';

import { authActions } from '@/bus/auth';
import { getMe } from '../selectors';

export const removeItem = createAsyncThunk(
  'users/removeItem',
  async (payload: User.ReqRemoveItem, { dispatch, getState }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'user_actions', loading: true }));

      await apiUser.removeItem(payload);

      const user = getMe(getState() as RootState);

      if (user?.id === payload.id) {
        dispatch(authActions.signOutAsync());
      }

      await dispatch(familyActions.fetchDetailAsync({}));
    } catch (e) {
      console.log('error remove user item', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'user_actions', loading: false }),
      );
    }
  },
);
