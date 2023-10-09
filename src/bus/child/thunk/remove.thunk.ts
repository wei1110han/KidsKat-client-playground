import { createAsyncThunk } from '@reduxjs/toolkit';
import { Child } from '../namespace';
import { uiActions } from '@/bus/ui';
import { apiChild } from '../api';
import { getTypedError } from '@/helpers';
import { familyActions } from '@/bus/family';

export const removeItem = createAsyncThunk(
  'child/removeItem',
  async (payload: Child.ReqRemoveItem, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'child_actions', loading: true }),
      );

      await apiChild.removeItem(payload);

      await dispatch(familyActions.fetchDetailAsync({}));

      return payload;
    } catch (e) {
      console.log('error remove child item thunk', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'child_actions', loading: false }),
      );
    }
  },
);
