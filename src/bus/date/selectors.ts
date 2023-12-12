import { RootState } from '@/store/rootReducer';

export const getHome = (state: RootState) => state.date.home;
export const getCalendar = (state: RootState) => state.date.calendar;
