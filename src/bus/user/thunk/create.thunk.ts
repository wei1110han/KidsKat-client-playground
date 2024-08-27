import { uiActions } from '@/bus/ui';
import { getTypedError } from '@/helpers';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiUser } from '../api';
import { User } from '../namespace';
import { AxiosResponse } from 'axios';

export const createItem = createAsyncThunk(
  'users/createItem',
  async (payload: User.ReqCreateItem, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'user_actions', loading: true }));

      const response: AxiosResponse<User.Detail> = await apiUser.createItem(
        payload,
      );

      return response.data;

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
