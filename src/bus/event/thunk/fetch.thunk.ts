import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Event } from '../namespace';
import { apiEvent } from '../api';
import { getTypedError } from '@/helpers';

export const fetchDetail = createAsyncThunk(
  'event/fetchDetail',
  async (payload: Event.ReqFetchDetail, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'event_detail', loading: true }));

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
      dispatch(uiActions.toggleLoader({ name: 'new_event', loading: true }));

      const response = await apiEvent.fetchNewItems(payload);
    } catch (e) {
      console.log('error fetch event main items', e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'new_event', loading: false }));
    }
  },
);

export const fetchMainItems = createAsyncThunk(
  'event/fetchMainItems',
  async (payload: Event.ReqFetchMainItems, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'event', loading: true }));

      console.log(payload);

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
      dispatch(uiActions.toggleLoader({ name: 'event_by_day', loading: true }));

      const response = await apiEvent.fetchSubItems(payload);

      return response.data;
    } catch (e) {
      console.log('error fetch event sub items', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'event_by_day', loading: false }),
      );
    }
  },
);

export const fetchLastItems = createAsyncThunk(
  'event/fetchLastItems',
  async (payload: Event.ReqFetchLastItems, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'event', loading: true }));

      const response = await apiEvent.fetchLastItems(payload);

      return {
        type: payload.type,
        events: response.data.events,
      };
    } catch (e) {
      console.log('error fetch event last items', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'event', loading: false }));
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
