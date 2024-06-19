import { uiActions } from '@/bus/ui';
import { getTypedError } from '@/helpers';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiUser } from '../api';
import { User } from '../namespace';
import { familyActions } from '@/bus/family';

export const createItem = createAsyncThunk(
  'users/createItem',
  async (payload: User.ReqCreateItem, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'user_actions', loading: true }));
      console.log(payload);

      await apiUser.createItem(payload);

      // await dispatch(familyActions.fetchDetailAsync({}));
    } catch (e) {
      console.log('error create user item', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'user_actions', loading: false }),
      );
    }
  },
);
