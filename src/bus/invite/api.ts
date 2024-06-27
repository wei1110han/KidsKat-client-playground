import axios, { AxiosPromise } from 'axios';
import { Invite } from './namespace';

export const apiInvite = {
  createItem: (
    data: Invite.ReqCreateItem,
  ): AxiosPromise<Invite.ResCreateItem> =>
    axios({
      url: '/friends',
      method: 'post',
      data,
    }),

  acceptItem: ({
    id,
    ...data
  }: Invite.ReqAcceptItem): AxiosPromise<Invite.ResAcceptItem> =>
    axios({
      url: '/friends/accept',
      method: 'patch',
      data,
    }),

  declineItem: ({
    id,
    ...data
  }: Invite.ReqDeclineItem): AxiosPromise<Invite.ReqDeclineItem> =>
    axios({
      url: '/friends/decline',
      method: 'delete',
      data,
    }),

  fetchItems: ({
    type,
  }: Invite.ReqFetchItems): AxiosPromise<Invite.ResFetchItems> =>
    axios({
      url: `/friends/invites/${type}`,
      method: 'get',
    }),
};
