import axios, { AxiosPromise } from 'axios';
import { Friend } from './namespace';

export const apiFriend = {
  fetchItems: ({
    tagId,
  }: Friend.ReqFetchItems): AxiosPromise<Friend.ResFetchItems> =>
    axios({
      url: tagId ? `/tag/kids/${tagId}` : '/family/myFriends',
      method: 'get',
    }),

  removeItem: ({ id }: Friend.ReqRemoveItem) =>
    axios({
      url: `/friend/${id}`,
      method: 'delete',
    }),
};
