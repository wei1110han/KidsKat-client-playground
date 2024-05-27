import axios, { AxiosPromise } from 'axios';
import { Support } from './namespace';

export const supportApi = {
  fetchPrivacyAndTerms: (): AxiosPromise<Support.ResFetchPrivacyAndTerms> =>
    axios({
      url: '',
      method: 'get',
    }),
  createContactUs: (data: Support.ReqCreateContactUs): AxiosPromise =>
    axios({
      url: '/parents/contact-us',
      method: 'post',
      data,
    }),
};
