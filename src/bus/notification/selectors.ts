import { RootState } from '@/store/rootReducer';
import { FRIENDSHIP_TYPES } from './constants';
import { createSelector } from '@reduxjs/toolkit';

export const getItems = (state: RootState) => state.notification.items || [];

export const getFriendshipItems = createSelector([getItems], items =>
  items.filter(({ type }) => FRIENDSHIP_TYPES.includes(type)),
);
export const getGeneralItems = createSelector([getItems], items =>
  items.filter(({ type }) => !FRIENDSHIP_TYPES.includes(type)),
);
