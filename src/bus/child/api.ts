import { Child } from './namespace';
import axios, { AxiosPromise } from 'axios';

export const apiChild = {
  fetchItems: (
    params: Child.ReqFetchItems,
  ): AxiosPromise<Child.ResFetchItems> =>
    axios({
      method: 'get',
      url: '/kids',
      params,
    }),
  fetchDetail: ({
    id,
  }: Child.ReqFetchDetail): AxiosPromise<Child.ResFetchDetail> =>
    axios({
      url: `/kids/${id}`,
      method: 'get',
    }),

  createItem: (data: Child.ReqCreateItem): AxiosPromise<Child.ResCreateItem> =>
    axios({
      url: '/kids',
      method: 'post',
      data,
    }),

  updateItem: ({
    data,
    id,
  }: Child.ReqUpdateItem): AxiosPromise<Child.ResUpdateItem> =>
    axios({
      url: `/kids/${id}`,
      method: 'patch',
      data,
    }),

  removeItem: ({
    id,
  }: Child.ReqRemoveItem): AxiosPromise<Child.ResCreateItem> =>
    axios({
      url: `/kids/${id}`,
      method: 'delete',
    }),
};
