import axios from '@/services/axios';
import { AxiosPromise } from 'axios';
import { User } from './namespace';

export const apiUser = {
  fetchMe: (): AxiosPromise<User.ResFetchMe> =>
    axios({
      url: '/auth/current-user',
      method: 'get',
    }),

  createItem: (data: User.ReqCreateItem): AxiosPromise =>
    axios({
      url: '/parent',
      method: 'post',
      data,
    }),
};
