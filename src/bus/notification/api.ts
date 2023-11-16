import axios, { AxiosPromise } from 'axios';
import { Notification } from './namespace';

export const apiNotification = {
  fetchItems: (
    params: Notification.ReqFetchItems,
  ): AxiosPromise<Notification.ResFetchItems> =>
    axios({
      method: 'get',
      url: '/notification',
      params,
    }),
  removeItems: (
    params: Notification.ReqRemoveItems,
  ): AxiosPromise<Notification.ResRemoveItems> =>
    axios({
      url: '/notification',
      method: 'delete',
    }),

  removeItem: ({
    id,
  }: Notification.ReqRemoveItem): AxiosPromise<Notification.ResRemoveItem> =>
    axios({
      url: `/notification/${id}`,
      method: 'delete',
    }),
};
