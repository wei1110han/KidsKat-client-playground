import { RootState } from '@/store/rootReducer';
import { Event } from './namespace';
import { createSelector } from '@reduxjs/toolkit';
import { groupEventsByDate } from '@/helpers';

export const getMainItems = (state: RootState) => state.event.mainItems || {};
export const getSubItems = (state: RootState) => state.event.subItems || {};
export const getNewItems = (state: RootState) => state.event.newItems || [];
export const getDetail = (state: RootState) => state.event.detail;

export const getLastItems = (state: RootState) => state.event.lastItems;
export const getLastItemsByType = (name: Event.Types) =>
  createSelector([getLastItems], (last) => last[name] || []);
export const getFriendsItems = (state: RootState) =>
  state.event.friendsItems || {};

export const getList = (state: RootState) => state.event.list;
export const getDetailFormList = (id: number) =>
  createSelector([getList], (items) => items.find((item) => item.id === id));
export const getGuestNoteByFamily = (familyId?: number) =>
  createSelector([getDetail], (detail) =>
    detail?.guestNotes?.find((note) => note.familyId === familyId),
  );
export const getEventsByDate = createSelector([getSubItems], (events) =>
  groupEventsByDate(events),
);
