import { getTypedError } from '@/helpers';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiUser } from '../api';
import { uiActions } from '@/bus/ui';
import { User } from '../namespace';

import { familyActions } from '@/bus/family';
import { inviteActions } from '@/bus/invite';

export const fetchMe = createAsyncThunk(
  'users/fetchMe',
  async (_, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'user', loading: true }));
      const [response] = await Promise.all([
        apiUser.fetchMe(),
        dispatch(familyActions.fetchDetailAsync({})),
      ]);

      return response.data;
    } catch (e) {
      console.log('error fetch my user', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'user', loading: false }));
    }
  },
);

export const fetchDetail = createAsyncThunk(
  'users/fetchDetail',
  async (payload: User.ReqFetchDetail, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'user', loading: true }));

      const response = await apiUser.fetchDetail(payload);

      return response.data;
    } catch (e) {
      console.log('error fetch detail user', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'user', loading: false }));
    }
  },
);
