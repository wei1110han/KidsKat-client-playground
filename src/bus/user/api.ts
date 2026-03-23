import axios, { AxiosPromise } from 'axios';
import { User } from './namespace';

export const apiUser = {
  fetchMe: (): AxiosPromise<User.ResFetchMe> =>
    axios({
      url: '/parents/me',
      method: 'get',
    }),

  fetchDetail: ({
    id,
  }: User.ReqFetchDetail): AxiosPromise<User.ResFetchDetail> =>
    axios({
      url: `/parents/${id}`,
    }),

  createItem: (data: User.ReqCreateItem): AxiosPromise =>
    axios({
      url: '/parents',
      method: 'post',
      data,
    }),

  updateItem: ({ data, id }: User.ReqUpdateItem): AxiosPromise =>
    axios({
      url: `/parents/${id}`,
      method: 'patch',
      data,
    }),

  removeItem: ({ id }: User.ReqRemoveItem): AxiosPromise =>
    axios({
      url: `/parents/${id}`,
      method: 'delete',
    }),

  updateDeviceToken: (data: User.ReqUpdateDeviceToken): AxiosPromise =>
    axios({
      url: '/parents/device-token',
      method: 'post',
      data,
    }),
  updateSettings: (data: User.ReqUpdateSettings) =>
    axios({
      url: '/notification-settings',
      method: 'patch',
      data,
    }),
  updateShowQuickTour: (data: User.ReqUpdateShowQuickTour) =>
    axios({
      url: '/parents/onboarding',
      method: 'patch',
      data,
    }),
};
