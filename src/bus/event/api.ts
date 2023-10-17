// import { Event } from './namespace';
// import axios from '@/services/axios';

import axios, { AxiosPromise } from 'axios';
import { Event } from './namespace';

export const apiEvent = {
  createItem: (data: Event.ReqCreateItem): AxiosPromise<Event.ResCreateItem> =>
    axios({ url: '/event', method: 'post', data }),
  updateItem: ({
    id,
    data,
  }: Event.ReqUpdateItem): AxiosPromise<Event.ResUpdateItem> =>
    axios({ url: `/event/${id}`, method: 'put', data }),

  cancelItem: ({
    id,
  }: Event.ReqCancelItem): AxiosPromise<Event.ResCancelItem> =>
    axios({ url: `/event/${id}/cancel`, method: 'put' }),

  fetchDetail: ({
    id,
  }: Event.ReqFetchDetail): AxiosPromise<Event.ResFetchDetail> =>
    axios({ url: `/event/${id}`, method: 'get' }),

  fetchMainItems: (
    params: Event.ReqFetchMainItems,
  ): AxiosPromise<Event.ResFetchMainItems> =>
    axios({ url: '/event', method: 'get', params }),

  fetchSubItems: (
    params: Event.ReqFetchSubItems,
  ): AxiosPromise<Event.ResFetchSubItems> =>
    axios({ url: '/event', method: 'get', params }),

  fetchLastItems: (
    params: Event.ReqFetchLastItems,
  ): AxiosPromise<Event.ResFetchLastItems> =>
    axios({ url: '/event', method: 'get', params }),

  fetchNewItems: (
    params: Event.ReqFetchNewItems,
  ): AxiosPromise<Event.ResFetchNewItems> =>
    axios({ url: '/event', method: 'get', params }),
};
