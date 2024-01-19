import { RootState } from '@/store/rootReducer';
import { createSelector } from '@reduxjs/toolkit';
import { Refresh } from './namespace';

export const getDate = (state: RootState) => state.refresh.date;

export const getActions = (state: RootState) => state.refresh.actions;
export const getActionsByType = (type: Refresh.Type) =>
  createSelector([getActions], actions =>
    actions.filter(action => action.type === type),
  );
