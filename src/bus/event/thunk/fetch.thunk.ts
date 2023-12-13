import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Event } from '../namespace';
import { apiEvent } from '../api';
import { getTypedError } from '@/helpers';
import { addMonths } from 'date-fns';
import { eventActions } from '../slice';

export const fetchDetail = createAsyncThunk(
  'event/fetchDetail',
  async (payload: Event.ReqFetchDetail, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'event_detail', loading: true }));
      dispatch(eventActions.clearDetail());

      const response = await apiEvent.fetchDetail(payload);

      return response.data.event;
    } catch (e) {
      console.log('error fetch event detail', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'event_detail', loading: false }),
      );
    }
  },
);

export const fetchNewItems = createAsyncThunk(
  'event/fetchNewItems',
  async (payload: Event.ReqFetchNewItems, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({
          name: 'new_event',
          loading: true,
          global: true,
        }),
      );

      const date = new Date();
      const startDate = date.toISOString().split('T')[0];

      const endDate = addMonths(date, 1).toISOString().split('T')[0];

      const response = await apiEvent.fetchNewItems({
        ...payload,
        startDate,
        endDate,
      });

      return { ...response.data, offset: payload.offset };
    } catch (e) {
      console.log('error fetch event main items', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({
          name: 'new_event',
          loading: false,
          global: true,
        }),
      );
    }
  },
);

export const fetchMainItems = createAsyncThunk(
  'event/fetchMainItems',
  async (payload: Event.ReqFetchMainItems, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'event', loading: true }));

      const response = await apiEvent.fetchMainItems(payload);

      return response.data;
    } catch (e) {
      console.log('error fetch event main items', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'event', loading: false }));
    }
  },
);

export const fetchSubItems = createAsyncThunk(
  'event/fetchSubItems',
  async (payload: Event.ReqFetchSubItems, { dispatch }) => {
    try {
      dispatch(
        uiActions.toggleLoader({
          name: 'event_by_day',
          loading: true,
          global: true,
        }),
      );

      const response = await apiEvent.fetchSubItems(payload);

      return response.data;
    } catch (e) {
      console.log('error fetch event sub items', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({
          name: 'event_by_day',
          loading: false,
          global: true,
        }),
      );
    }
  },
);

export const fetchLastItems = createAsyncThunk(
  'event/fetchLastItems',
  async (payload: Event.ReqFetchLastItems, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'last_event', loading: true }));

      const response = await apiEvent.fetchLastItems(payload);

      return {
        type: payload.type,
        events: response.data.events,
      };
    } catch (e) {
      console.log('error fetch event last items', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'last_event', loading: false }));
    }
  },
);

export const fetchFriendsItems = createAsyncThunk(
  'event/fetchFriendsItems',
  async (payload: Event.ReqFetchFriendsItems, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'event', loading: true }));

      const response = await apiEvent.fetchFriendsItems(payload);

      return response.data;
    } catch (e) {
      console.log('error fetch event friends items', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'event', loading: false }));
    }
  },
);
