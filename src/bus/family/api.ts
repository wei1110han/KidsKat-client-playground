import axios, { AxiosPromise } from 'axios';
import { Family } from './namespace';

export const apiFamily = {
  fetchItems: (
    params: Family.ReqFetchItems,
  ): AxiosPromise<Family.ResFetchItems> =>
    axios({ url: '/families', method: 'get', params }),

  fetchDetail: ({
    id,
  }: Family.ReqFetchDetail): AxiosPromise<Family.ResFetchDetail> =>
    axios({ url: `/families/${id ? id : 'my'}`, method: 'get' }),

  updateMyDetail: (
    data: Family.ReqUpdateMyDetail,
  ): AxiosPromise<Family.ResUpdateMyDetail> =>
    axios({ data, url: '/families', method: 'patch' }),
};
