import { AxiosPromise } from 'axios';
import axios from '@/services/axios';
import { Invite } from './namespace';

export const apiInvite = {
  createItem: (
    data: Invite.ReqCreateItem,
  ): AxiosPromise<Invite.ResCreateItem> =>
    axios({
      url: '/friend',
      method: 'post',
      data,
    }),

  fetchItems: ({
    type,
  }: Invite.ReqFetchItems): AxiosPromise<Invite.ResFetchItems> =>
    axios({
      url: `/friend/invite/${type}`,
      method: 'get',
    }),
};
