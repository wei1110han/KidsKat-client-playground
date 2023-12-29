import { RootState } from '@/store/rootReducer';
import { createSelector } from '@reduxjs/toolkit';
import { InviteState } from './types';

export const getItems = (state: RootState) => state.invite.items;
export const getByType = (key: keyof InviteState['items']) =>
  createSelector([getItems], items => items[key] || []);
