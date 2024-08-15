import { createAsyncThunk } from '@reduxjs/toolkit';
import { Child } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiChild } from '../api';
import { getTypedError } from '@/helpers';
import { familyActions } from '@/bus/family';

export const createItem = createAsyncThunk(
  'child/createItem',
  async (payload: Child.ReqCreateItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'child_actions', loading: true }),
      );

      const response = await apiChild.createItem(payload);

      await dispatch(familyActions.fetchDetailAsync({}));

      return response.data;
    } catch (e) {
      console.log('error create child thunk', e);

      return getTypedError(
        e,
        'You already have a kid or pet with this name. Please choose another name.',
      );
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'child_actions', loading: false }),
      );
    }
  },
);
