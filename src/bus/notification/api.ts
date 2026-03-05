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

  removeItem: ({
    id,
  }: Notification.ReqRemoveItem): AxiosPromise<Notification.ResRemoveItem> =>
    axios({
      url: `/notifications/${id}`,
      method: 'delete',
    }),

  removeByCategory: (
    category: Notification.NotificationCategory,
  ): AxiosPromise<void> =>
    axios({
      url: `/notifications/category/${category}`,
      method: 'delete',
    }),
};
