import { AxiosPromise } from 'axios';
import { Family } from './namespace';
import axios from '@/services/axios';

export const apiFamily = {
  fetchItems: (
    params: Family.ReqFetchItems,
  ): AxiosPromise<Family.ResFetchItems> =>
    axios({ url: '/family', method: 'get', params }),

  inviteItem: (data: Family.ReqInviteItem): AxiosPromise =>
    axios({
      url: '/friend',
      method: 'post',
      data,
    }),
};
