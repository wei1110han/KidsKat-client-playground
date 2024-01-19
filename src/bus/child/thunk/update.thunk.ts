import { createAsyncThunk } from '@reduxjs/toolkit';
import { Child } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiChild } from '../api';
import { getTypedError } from '@/helpers';
import { familyActions } from '@/bus/family';
import { refreshActions } from '@/bus/refresh';

export const updateItem = createAsyncThunk(
  'child/updateItem',
  async (payload: Child.ReqUpdateItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'child_actions', loading: true }),
      );

      const response = await apiChild.updateItem(payload);

      await dispatch(familyActions.fetchDetailAsync({}));

      dispatch(refreshActions.callActionsAsync({ type: 'kid' }));

      return response.data;
    } catch (e) {
      console.log('error update child thunk', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'child_actions', loading: false }),
      );
    }
  },
);
