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

const RESPONSE_SHAPE = {
  responseShape: 'splitByDate',
};

export const apiEvent = {
  createItem: (data: Event.ReqCreateItem): AxiosPromise<Event.ResCreateItem> =>
    axios({ url: '/event', method: 'post', data }),
  updateItem: ({ id, data }: UpdateParams): AxiosPromise<Event.ResUpdateItem> =>
    axios({ url: `/event/${id}`, method: 'put', data }),

  cancelItem: ({
    id,
    date,
    type,
    ...data
  }: Event.ReqCancelItem): AxiosPromise<Event.ResCancelItem> =>
    axios({ url: `/event/${id}/cancel`, method: 'put', data }),

  fetchDetail: ({
    id,
  }: Event.ReqFetchDetail): AxiosPromise<Event.ResFetchDetail> =>
    axios({ url: `/event/${id}`, method: 'get' }),

  fetchMainItems: (
    params: Event.ReqFetchMainItems,
  ): AxiosPromise<Event.ResFetchMainItems> =>
    axios({
      url: '/event',
      method: 'get',
      params: { ...RESPONSE_SHAPE, ...params },
    }),

  fetchSubItems: (
    params: Event.ReqFetchSubItems,
  ): AxiosPromise<Event.ResFetchSubItems> =>
    axios({
      url: '/event',
      method: 'get',
      params: { ...RESPONSE_SHAPE, ...params },
    }),

  fetchLastItems: (
    params: Event.ReqFetchLastItems,
  ): AxiosPromise<Event.ResFetchLastItems> =>
    axios({ url: '/event/last', method: 'get', params }),

  fetchNewItems: (
    _params: Event.ReqFetchNewItems,
  ): AxiosPromise<Event.ResFetchNewItems> => {
    const { endDate } = getDateRange(new Date().toISOString());

    const params = {
      ..._params,
      isNotReacted: true,
      startDate: new Date().toISOString().split('T')[0],
      endDate,
    };

    return axios({
      url: '/event',
      method: 'get',
      params,
    });
  },

  fetchFriendsItems: (
    params: Event.ReqFetchFriendsItems,
  ): AxiosPromise<Event.ResFetchFriendsItems> =>
    axios({
      url: '/event',
      method: 'get',
      params: { ...RESPONSE_SHAPE, ...params },
    }),

  acceptItem: ({
    id,
    date,
    type,
    ...data
  }: Event.ReqAcceptItem): AxiosPromise<Event.ResAcceptItem> =>
    axios({
      // url: `/event/${id}/participants`,
      url: `/event/${id}/accept`,

      method: 'put',
      data,
    }),
};
