import { Routes } from '@/navigation/helpers/Routes';
import { RootState } from '@/store/rootReducer';
import { createSelector } from '@reduxjs/toolkit';

export const getHome = (state: RootState) => state.date.home;
export const getCalendar = (state: RootState) => state.date.calendar;
export const getSelectedDate = (route: Routes) =>
  createSelector([getHome, getCalendar], (home, calendar) => {
    if (route === Routes.HOME) return home;
    if (route === Routes.CALENDAR) return calendar;
    return '';
  });
