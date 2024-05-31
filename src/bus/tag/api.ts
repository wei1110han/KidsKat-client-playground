import { Tag } from './namespace';
import axios, { AxiosPromise } from 'axios';

export const apiTag = {
  fetchItems: (params: Tag.ReqFetchItems): AxiosPromise<Tag.ResFetchItems> =>
    axios({
      url: '/tags',
      method: 'get',
      params,
    }),
  fetchDetail: ({ id }: Tag.ReqFetchDetail): AxiosPromise<Tag.ResFetchDetail> =>
    axios({
      url: `/tags/${id}`,
      method: 'get',
    }),

  createItem: (data: Tag.ReqCreateItem): AxiosPromise<Tag.ResCreateItem> =>
    axios({
      url: '/tags',
      method: 'post',
      data,
    }),

  updateItem: ({
    id,
    data,
  }: Tag.ReqUpdateItem): AxiosPromise<Tag.ResUpdateItem> =>
    axios({
      url: `/tags/${id}`,
      method: 'patch',
      data,
    }),

  removeItem: ({ id }: Tag.ReqRemoveItem): AxiosPromise<Tag.ResRemoveItem> =>
    axios({
      url: `/tags/${id}`,
      method: 'delete',
    }),
};
