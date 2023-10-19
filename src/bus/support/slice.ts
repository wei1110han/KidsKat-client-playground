import { createContactUs, fetchPrivacyAndTerms } from './thunk';
import { createSlice } from '@reduxjs/toolkit';
import { SupportState } from './types';
import { isApiError } from '@/guards';

const initialState: SupportState = {
  privacyAndTerms: null,
};

const slice = createSlice({
  name: 'Support',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder.addCase(fetchPrivacyAndTerms.fulfilled, (state, action) => {
      const data = action.payload;

      if (isApiError(data)) {
      }
    });
  },
});

export default slice.reducer;

export const supportActions = {
  ...slice.actions,

  fetchPrivacyAndTermsAsync: fetchPrivacyAndTerms,
  createContactUsAsync: createContactUs,
};
