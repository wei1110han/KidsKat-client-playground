import { RootState } from '@/store/rootReducer';

export const getMe = (state: RootState) => state.user.me;
export const getDetail = (state: RootState) => state.user.detail;
export const getHasCompletedOnboarding = (state: RootState) =>
  !!state.user.me && !state.user.me.hasCompletedOnboarding;
