import { RootState } from '@/store/rootReducer';
import { createSelector } from '@reduxjs/toolkit';

export const getInitialized = (state: RootState) => state.app.initialize;
export const getOnBoarded = (state: RootState) => state.app.onBoarded;
export const getWasOnBoarded = (id: number) =>
  createSelector([getOnBoarded], object => !!object[id]);
