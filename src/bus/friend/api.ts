import { AxiosPromise } from 'axios';
import { Friend } from './namespace';
import axios from '@/services/axios';

export const apiFriend = {
  fetchItems: (
    params: Friend.ReqFetchItems,
  ): AxiosPromise<Friend.ResFetchItems> =>
    axios({
      url: '/family/myFriends',
      method: 'get',
      params,
    }),

  removeItem: ({ id }: Friend.ReqRemoveItem) =>
    axios({
      url: `/friend/${id}`,
      method: 'delete',
    }),
};
