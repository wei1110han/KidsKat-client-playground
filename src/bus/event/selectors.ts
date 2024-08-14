import { RootState } from '@/store/rootReducer';
import { Event } from './namespace';
import { createSelector } from '@reduxjs/toolkit';

export const getMainItems = (state: RootState) => state.event.mainItems || {};
export const getSubItems = (state: RootState) => state.event.subItems || {};
export const getNewItems = (state: RootState) => state.event.newItems || [];
export const getDetail = (state: RootState) => state.event.detail;

export const getLastItems = (state: RootState) => state.event.lastItems;
export const getLastItemsByType = (name: Event.Types) =>
  createSelector([getLastItems], last => last[name] || []);
export const getFriendsItems = (state: RootState) =>
  state.event.friendsItems || {};

export const getDetailFormList = (id: number) => (state: RootState) =>
  state.event.list.find(item => item.id === id);
