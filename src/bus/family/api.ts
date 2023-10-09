import { AxiosPromise } from 'axios';
import { Family } from './namespace';
import axios from '@/services/axios';

export const apiFamily = {
  fetchItems: (
    params: Family.ReqFetchItems,
  ): AxiosPromise<Family.ResFetchItems> =>
    axios({ url: '/family', method: 'get', params }),

  fetchDetail: ({
    id,
  }: Family.ReqFetchDetail): AxiosPromise<Family.ResFetchDetail> =>
    axios({ url: `/family/${id ? id : 'my'}`, method: 'get' }),

  inviteItem: (
    data: Family.ReqCreateInviteItem,
  ): AxiosPromise<Family.ResCreateInviteItem> =>
    axios({
      url: '/friend',
      method: 'post',
      data,
    }),
};
