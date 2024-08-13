import { createAsyncThunk } from '@reduxjs/toolkit';
import { Family } from '../namespace';
import { uiActions } from '@/bus/ui';
import { getTypedError } from '@/helpers';
import { apiFamily } from '../api';

export const updateMyDetail = createAsyncThunk(
  'family/updateMyDetail',
  async (payload: Family.ReqUpdateMyDetail, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'family_actions', loading: true }),
      );

      const response = await apiFamily.updateMyDetail(payload);

      console.log(response.data);

      return response.data;
    } catch (e) {
      console.log('error update my family', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'family_actions', loading: false }),
      );
    }
  },
);
