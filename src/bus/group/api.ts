import axios, { AxiosPromise } from 'axios';
import { Group } from './namespace';

export const apiGroup = {
  createGroup: (
    data: Group.ReqCreateGroup,
  ): AxiosPromise<Group.ResCreateGroup> =>
    axios({ url: '/groups', method: 'post', data }),

  updateItem: ({
    id,
    data,
  }: Group.ReqUpdateItem): AxiosPromise<Group.ResUpdateItem> =>
    axios({
      url: `/groups/${id}`,
      method: 'patch',
      data,
    }),

  removeItem: ({
    id,
  }: Group.ReqRemoveItem): AxiosPromise<Group.ResRemoveItem> =>
    axios({
      url: `/groups/${id}`,
      method: 'delete',
    }),

  fetchItems: (
    params: Group.ReqFetchItems,
  ): AxiosPromise<Group.ResFetchItems> =>
    axios({
      url: '/groups/my',
      method: 'get',
      params,
    }),

  fetchDetail: ({
    id,
  }: Group.ReqFetchDetail): AxiosPromise<Group.ResFetchDetail> =>
    axios({
      url: `/groups/${id}/my`,
      method: 'get',
    }),

  searchItem: ({
    code,
  }: Group.ReqSearchItem): AxiosPromise<Group.ResSearchItem> =>
    axios({
      url: `/groups/${code}`,
      method: 'get',
    }),

  joinItem: ({
    id,
    data,
  }: Group.ReqJoinItem): AxiosPromise<Group.ResJoinItem> =>
    axios({
      url: `/groups/${id}/join`,
      method: 'patch',
      data,
    }),

  leaveItem: ({ id }: Group.ReqLeaveItem): AxiosPromise<Group.ResLeaveItem> =>
    axios({
      url: `/groups/${id}/leave`,
      method: 'patch',
    }),
};
