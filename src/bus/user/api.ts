import axios, { AxiosPromise } from 'axios';
import { User } from './namespace';

export const apiUser = {
  fetchMe: (): AxiosPromise<User.ResFetchMe> =>
    axios({
      url: '/auth/current-user',
      method: 'get',
    }),

  fetchDetail: ({
    id,
  }: User.ReqFetchDetail): AxiosPromise<User.ResFetchDetail> =>
    axios({
      url: `/parent/${id}`,
    }),

  createItem: (data: User.ReqCreateItem): AxiosPromise =>
    axios({
      url: '/parent',
      method: 'post',
      data,
    }),

  updateItem: ({ data, id }: User.ReqUpdateItem): AxiosPromise =>
    axios({
      url: `/parent/${id}`,
      method: 'put',
      data,
    }),

  removeItem: ({ id }: User.ReqRemoveItem): AxiosPromise =>
    axios({
      url: `/parent/${id}`,
      method: 'delete',
    }),

  updateDeviceToken: (data: User.ReqUpdateDeviceToken): AxiosPromise =>
    axios({
      url: '/parent/device-token',
      method: 'post',
      data,
    }),
  updateSettings: (data: User.ReqUpdateSettings) =>
    axios({
      url: '/parent/settings',
      method: 'put',
      data,
    }),
};
