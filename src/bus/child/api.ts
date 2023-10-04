import axios from '@/services/axios';
import { Child } from './namespace';
import { AxiosPromise } from 'axios';

export const apiChild = {
  fetchItems: (
    params: Child.ReqFetchItems,
  ): AxiosPromise<Child.ResFetchItems> =>
    axios({
      method: 'get',
      url: '/kid',
      params,
    }),
  fetchDetail: ({
    id,
  }: Child.ReqFetchDetail): AxiosPromise<Child.ResFetchDetail> =>
    axios({
      url: `/kid/${id}`,
      method: 'get',
    }),

  createItem: (data: Child.ReqCreateItem): AxiosPromise<Child.ResCreateItem> =>
    axios({
      url: '/kid',
      method: 'post',
      data,
    }),

  updateItem: ({
    data,
    id,
  }: Child.ReqUpdateItem): AxiosPromise<Child.ResUpdateItem> =>
    axios({
      url: `/kid/${id}`,
      method: 'put',
      data,
    }),

  removeItem: ({
    id,
  }: Child.ReqRemoveItem): AxiosPromise<Child.ResCreateItem> =>
    axios({
      url: `/kid/${id}`,
      method: 'delete',
    }),
};
