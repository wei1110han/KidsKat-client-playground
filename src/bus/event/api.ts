import { getDateRange } from '@/helpers';
import axios, { AxiosPromise } from 'axios';
import { Event } from './namespace';

type UpdateParams = {
  id: number;
  data: Omit<Event.ReqUpdateItem['data'], 'guestKids'> & {
    guestForRemoving?: number[];
    newGuests?: number[];
  };
};

export const apiEvent = {
  createItem: (data: Event.ReqCreateItem): AxiosPromise<Event.ResCreateItem> =>
    axios({ url: '/events', method: 'post', data }),
  updateItem: ({ id, data }: UpdateParams): AxiosPromise<Event.ResUpdateItem> =>
    axios({
      url: data?.viewed !== undefined ? `events/${id}/viewed` : `/events/${id}`,
      method: 'patch',
      data,
    }),

  cancelItem: ({
    id,
    date,
    type,
    ...data
  }: Event.ReqCancelItem): AxiosPromise<Event.ResCancelItem> =>
    axios({ url: `/events/${id}/cancel`, method: 'patch', data }),

  fetchDetail: ({
    id,
  }: Event.ReqFetchDetail): AxiosPromise<Event.ResFetchDetail> =>
    axios({ url: `/events/${id}`, method: 'get' }),

  fetchMainItems: (
    params: Event.ReqFetchMainItems,
  ): AxiosPromise<Event.ResFetchMainItems> =>
    axios({
      url: '/events',
      method: 'get',
      params,
    }),

  fetchSubItems: (
    params: Event.ReqFetchSubItems,
  ): AxiosPromise<Event.ResFetchSubItems> =>
    axios({
      url: '/events',
      method: 'get',
      params,
    }),

  fetchLastItems: (
    params: Event.ReqFetchLastItems,
  ): AxiosPromise<Event.ResFetchLastItems> =>
    axios({ url: '/events/last', method: 'get', params }),

  fetchNewItems: (
    _params: Event.ReqFetchNewItems,
  ): AxiosPromise<Event.ResFetchNewItems> => {
    const { endDate } = getDateRange(new Date().toISOString());

    const params = {
      ..._params,
      isReacted: false,
      startDate: new Date().toISOString().split('T')[0],
      endDate,
      excludeOwnEvents: true,
    };

    return axios({
      url: '/events',
      method: 'get',
      params,
    });
  },

  fetchFriendsItems: (
    params: Event.ReqFetchFriendsItems,
  ): AxiosPromise<Event.ResFetchFriendsItems> =>
    axios({
      url: '/events',
      method: 'get',
      params,
    }),

  acceptItem: ({
    id,
    date,
    type,
    ...data
  }: Event.ReqAcceptItem): AxiosPromise<Event.ResAcceptItem> =>
    axios({
      url: `/events/${id}/participants`,

      method: 'patch',
      data,
    }),
};
