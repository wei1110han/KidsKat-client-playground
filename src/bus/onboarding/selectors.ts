import { RootState } from '@/store/rootReducer';
import { createSelector } from '@reduxjs/toolkit';

export const getItems = (state: RootState) => state.onboarding.items;
export const getWasOnBoarded = (id: number) =>
  createSelector([getItems], object => !!object[id]);
export const getShouldShowQuickTour = (state: RootState) =>
  state.onboarding.shoudShowQuickTour;
