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

  acceptItem: ({
    id,
    ...data
  }: Invite.ReqAcceptItem): AxiosPromise<Invite.ResAcceptItem> =>
    axios({
      url: '/friend/accept',
      method: 'put',
      data,
    }),

  declineItem: ({
    id,
    ...data
  }: Invite.ReqDeclineItem): AxiosPromise<Invite.ReqDeclineItem> =>
    axios({
      url: '/friend/decline',
      method: 'delete',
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
