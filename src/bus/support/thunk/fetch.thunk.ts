import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { supportApi } from '../api';
import { getTypedError } from '@/helpers';

export const fetchPrivacyAndTerms = createAsyncThunk(
  'support/fetchPrivacyAndTerms',
  async (_, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'support', loading: true }));

      const response = await supportApi.fetchPrivacyAndTerms();
    } catch (e) {
      console.log('error fetch support privacy and terms', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'support', loading: false }));
    }
  },
);
