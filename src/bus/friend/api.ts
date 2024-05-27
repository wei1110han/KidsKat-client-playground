import axios, { AxiosPromise } from 'axios';
import { Friend } from './namespace';

export const apiFriend = {
  fetchItems: ({
    tagId,
  }: Friend.ReqFetchItems): AxiosPromise<Friend.ResFetchItems> =>
    axios({
      url: tagId ? `/tags/kids/${tagId}` : '/families/myFriends',
      method: 'get',
    }),

  removeItem: ({ id }: Friend.ReqRemoveItem) =>
    axios({
      url: `/friends/${id}`,
      method: 'delete',
    }),
};
