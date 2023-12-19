import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { supportApi } from '../api';
import { getTypedError } from '@/helpers';
import { Support } from '../namespace';

export const createContactUs = createAsyncThunk(
  'support/createContactUs',
  async (payload: Support.ReqCreateContactUs, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({ name: 'support_actions', loading: true }),
      );
      
      const response = await supportApi.createContactUs(payload);

      console.log(response.data);
    } catch (e) {
      console.log('error create support contact us', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'support_actions', loading: false }),
      );
    }
  },
);
