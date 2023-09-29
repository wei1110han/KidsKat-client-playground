import { getTypedError } from '@/helpers';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiUser } from '../api';
import { uiActions } from '@/bus/ui';

export const fetchMe = createAsyncThunk(
  'users/fetchMe',
  async (_, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'user', loading: true }));
      const response = await apiUser.fetchMe();

      return response.data;
    } catch (e) {
      console.log('error fetch my user', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'user', loading: false }));
    }
  },
);
