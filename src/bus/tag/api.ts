import { Tag } from './namespace';
import axios, { AxiosPromise } from 'axios';

export const apiTag = {
  fetchItems: (params: Tag.ReqFetchItems): AxiosPromise<Tag.ResFetchItems> =>
    axios({
      url: '/tag',
      method: 'get',
      params,
    }),
  fetchDetail: ({ id }: Tag.ReqFetchDetail): AxiosPromise<Tag.ResFetchDetail> =>
    axios({
      url: `/tag/${id}`,
      method: 'get',
    }),

  createItem: (data: Tag.ReqCreateItem): AxiosPromise<Tag.ResCreateItem> =>
    axios({
      url: '/tag',
      method: 'post',
      data,
    }),

  updateItem: ({
    id,
    data,
  }: Tag.ReqUpdateItem): AxiosPromise<Tag.ResUpdateItem> =>
    axios({
      url: `/tag/${id}`,
      method: 'put',
      data,
    }),

  removeItem: ({ id }: Tag.ReqRemoveItem): AxiosPromise<Tag.ResRemoveItem> =>
    axios({
      url: `/tag/${id}`,
      method: 'delete',
    }),
};
