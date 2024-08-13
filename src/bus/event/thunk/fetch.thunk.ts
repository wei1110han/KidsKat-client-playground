import { uiActions } from '@/bus/ui';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { Event, eventSelectors } from '@/bus/event';
import { apiEvent } from '../api';
import { getTypedError } from '@/helpers';
import moment from 'moment-timezone';
import { refreshActions } from '@/bus/refresh';
import { eventActions } from '../slice';
import { RootState } from '@/store/rootReducer';
import { appSelectors } from '@/bus/app';

const groupEventByStartDate = (events: Event.Item[]) => {
  const _events: Record<string, Event.Item[]> = {};

  events.forEach(event => {
    const startDate = moment(event.startDate).format('YYYY-MM-DD');
    const endDate = moment(event.endDate).format('YYYY-MM-DD');
    if (startDate !== endDate) {
      const additionalDays = moment(endDate).diff(startDate, 'days');

      _events[startDate] = [...(_events[startDate] ?? []), event];

      for (let index = 1; index <= additionalDays; index++) {
        const key = moment(event.startDate)
          .add(index, 'day')
          .format('YYYY-MM-DD');

        _events[key] = [...(_events[key] ?? []), event];
      }

      return;
    }

    _events[startDate] = [...(_events[startDate] ?? []), event];
  });

  return _events;
};

export const fetchDetail = createAsyncThunk(
  'event/fetchDetail',
  async (payload: Event.ReqFetchDetail, { dispatch, getState }) => {
    const { withoutLoading, ...rest } = payload;

    try {
      const base = {
        action: fetchDetail,
        payload,
        name: 'event/fetchDetail',
      };

      dispatch(
        refreshActions.saveAction({
          ...base,
          type: 'event',
        }),
      );

      const detail = eventSelectors.getDetailFormList(payload.id)(
        getState() as RootState,
      );

      const isAPIConnected = appSelectors.getIsAPIConnected(
        getState() as RootState,
      );

      if (detail) {
        dispatch(eventActions.saveDetail(detail));

        if (!isAPIConnected) {
          return detail;
        }
      } else {
        dispatch(eventActions.clearDetail());
      }

      if (!withoutLoading) {
        dispatch(
          uiActions.toggleLoader({ name: 'event_detail', loading: true }),
        );
      }

      const response = await apiEvent.fetchDetail(rest);

      return response.data;
    } catch (e) {
      console.log('error fetch event detail', e);

      return getTypedError(e);
    } finally {
      if (!withoutLoading) {
        dispatch(
          uiActions.toggleLoader({ name: 'event_detail', loading: false }),
        );
      }
    }
  },
);

export const fetchNewItems = createAsyncThunk(
  'event/fetchNewItems',
  async (payload: Event.ReqFetchNewItems, { dispatch }) => {
    const { withoutLoading, ...rest } = payload;

    try {
      const base = {
        action: fetchNewItems,
        payload,
        name: 'event/fetchNewItems',
      };

      dispatch(
        refreshActions.saveAction({
          ...base,
          type: 'kid',
        }),
      );
      dispatch(
        refreshActions.saveAction({
          ...base,
          type: 'event',
        }),
      );

      if (payload.offset === 0 && !withoutLoading) {
        dispatch(
          uiActions.toggleLoader({
            name: 'new_event',
            loading: true,
            global: true,
          }),
        );
      }

      const date = new Date();
      const startDate = date.toISOString().split('T')[0];

      const endDate = moment(date).add(1, 'months').format('YYYY-MM-DD');

      const response = await apiEvent.fetchNewItems({
        ...rest,
        startDate,
        endDate,
      });

      return { ...response.data, offset: payload.offset };
    } catch (e) {
      console.log('error fetch event main items', e);

      return getTypedError(e);
    } finally {
      if (payload.offset === 0 && !withoutLoading) {
        dispatch(
          uiActions.toggleLoader({
            name: 'new_event',
            loading: false,
            global: true,
          }),
        );
      }
    }
  },
);

export const fetchMainItems = createAsyncThunk(
  'event/fetchMainItems',
  async (payload: Event.ReqFetchMainItems, { dispatch }) => {
    const { withoutLoading, ...rest } = payload;

    try {
      if (!withoutLoading) {
        dispatch(uiActions.toggleLoader({ name: 'event', loading: true }));
      }

      const base = {
        action: fetchMainItems,
        payload,
        name: 'event/fetchMainItems',
      };

      dispatch(
        refreshActions.saveAction({
          ...base,
          type: 'kid',
        }),
      );
      dispatch(
        refreshActions.saveAction({
          ...base,
          type: 'event',
        }),
      );

      const response = await apiEvent.fetchMainItems(rest);

      return {
        ...response.data,
        events: groupEventByStartDate(response.data.data),
      };
    } catch (e) {
      console.log('error fetch event main items', e);

      return getTypedError(e);
    } finally {
      if (!withoutLoading) {
        dispatch(uiActions.toggleLoader({ name: 'event', loading: false }));
      }
    }
  },
);

export const fetchSubItems = createAsyncThunk(
  'event/fetchSubItems',
  async (payload: Event.ReqFetchSubItems, { dispatch }) => {
    const { withoutLoading, ...rest } = payload;
    try {
      if (!withoutLoading) {
        dispatch(
          uiActions.toggleLoader({
            name: 'event_by_day',
            loading: true,
            global: true,
          }),
        );
      }

      const base = {
        action: fetchSubItems,
        payload,
        name: 'event/fetchSubItems',
      };

      dispatch(
        refreshActions.saveAction({
          ...base,
          type: 'kid',
        }),
      );
      dispatch(
        refreshActions.saveAction({
          ...base,
          type: 'event',
        }),
      );

      const response = await apiEvent.fetchSubItems(rest);

      return {
        ...response.data,
        events: groupEventByStartDate(response.data.data),
      };
    } catch (e) {
      console.log('error fetch event sub items', e);

      return getTypedError(e);
    } finally {
      if (!withoutLoading) {
        dispatch(
          uiActions.toggleLoader({
            name: 'event_by_day',
            loading: false,
            global: true,
          }),
        );
      }
    }
  },
);

export const fetchLastItems = createAsyncThunk(
  'event/fetchLastItems',
  async (payload: Event.ReqFetchLastItems, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'last_event', loading: true }));

      const base = {
        action: fetchNewItems,
        payload,
        name: 'event/fetchLastItems',
      };

      dispatch(
        refreshActions.saveAction({
          ...base,
          type: 'kid',
        }),
      );
      dispatch(
        refreshActions.saveAction({
          ...base,
          type: 'event',
        }),
      );

      const response = await apiEvent.fetchLastItems(payload);

      return {
        type: payload.type,
        events: response.data.data,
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

      return {
        ...response.data,
        events: groupEventByStartDate(response.data.data),
      };
    } catch (e) {
      console.log('error fetch event friends items', e);

      return getTypedError(e);
    } finally {
      dispatch(uiActions.toggleLoader({ name: 'event', loading: false }));
    }
  },
);
