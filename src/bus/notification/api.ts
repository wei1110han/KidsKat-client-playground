import axios, { AxiosPromise } from 'axios';
import { Notification } from './namespace';

export const apiNotification = {
  fetchItems: (
    params: Notification.ReqFetchItems,
  ): AxiosPromise<Notification.ResFetchItems> =>
    axios({
      method: 'get',
      url: '/notifications',
      params,
    }),
  removeItems: (
    params: Notification.ReqRemoveItems,
  ): AxiosPromise<Notification.ResRemoveItems> =>
    axios({
      url: '/notifications',
      method: 'delete',
    }),

  removeItem: ({
    id,
  }: Notification.ReqRemoveItem): AxiosPromise<Notification.ResRemoveItem> =>
    axios({
      url: `/notifications/${id}`,
      method: 'delete',
    }),
};
