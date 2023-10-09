import { uiActions } from '@/bus/ui';
import { getTypedError } from '@/helpers';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiUser } from '../api';
import { User } from '../namespace';

export const createItem = createAsyncThunk(
  'users/createItem',
  async (payload: User.ReqCreateItem, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'user_actions', loading: true }));
      const response = await apiUser.createItem(payload);

      console.log(response.data);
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
