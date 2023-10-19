import { RootState } from '@/store/rootReducer';

export const getPrivacyAndTerms = (state: RootState) =>
  state.support.privacyAndTerms;
