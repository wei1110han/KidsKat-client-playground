import axios, { AxiosPromise } from 'axios';
import { Support } from './namespace';

export const apiSupport = {
  fetchPrivacyAndTerms: (): AxiosPromise<Support.ResFetchPrivacyAndTerms> =>
    axios({
      url: '',
      method: 'get',
    }),
  createContactUs: (data: Support.ReqCreateContactUs): AxiosPromise =>
    axios({
      url: '/parent/contact-us',
      method: 'post',
      data,
    }),
};
