import { createAsyncThunk } from '@reduxjs/toolkit';
import { Group } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiGroup } from '../api';
import { getTypedError } from '@/helpers';

export const createItem = createAsyncThunk(
  'group/createGroup',
  async (payload: Group.ReqCreateGroup, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'group_actions', loading: true }),
      );

      const response = await apiGroup.createGroup(payload);

      return response.data.data;
    } catch (e) {
      console.log('error create group item', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'group_actions', loading: false }),
      );
    }
  },
);
