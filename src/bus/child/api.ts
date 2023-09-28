import axios from '@/services/axios';
import { Child } from './namespace';

export const apiChild = {
  fetchItems: (params: Child.ReqFetchItems) =>
    axios({
      method: 'get',
      url: '/',
      params,
    }),
  fetchDetail: ({ id }: Child.ReqFetchDetail) =>
    axios({
      url: `/${id}`,
      method: 'get',
    }),
};
