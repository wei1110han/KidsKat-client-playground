import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiSupport } from '../api';
import { getTypedError } from '@/helpers';

export const fetchPrivacyAndTerms = createAsyncThunk(
  'support/fetchPrivacyAndTerms',
  async (_, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'support', loading: true }));

      const response = await apiSupport.fetchPrivacyAndTerms();

      console.log(response);
    } catch (e) {
      console.log('error fetch support privacy and terms', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'support', loading: false }));
    }
  },
);
