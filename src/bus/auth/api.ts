import { Auth } from './namespace';
import axios, { AxiosPromise } from 'axios';

export const apiAuth = {
  signUp: (data: Auth.ReqSignUp): AxiosPromise =>
    axios({
      method: 'post',
      url: '/auth/sign-up',
      data,
    }),

  signIn: (data: Auth.ReqSignIn): AxiosPromise =>
    axios({
      method: 'post',
      url: '/auth/sign-in',
      data,
    }),

  resendCode: (data: Auth.ReqResendCode): AxiosPromise =>
    axios({
      method: 'post',
      url: '/auth/send-code',
      data,
    }),

  validateCode: (
    _data: Auth.ReqValidateCode,
  ): AxiosPromise<Auth.ResValidateCode> => {
    const { isFromUser, parentId, ...data } = _data;

    return axios({
      method: 'post',
      url: `/auth/verify${parentId ? '-new-phone' : '-code'}`,
      data: parentId
        ? {
            ...data,
            parentId: parentId,
          }
        : data,
    });
  },

  signOut: (data: Auth.ReqSignOut): AxiosPromise =>
    axios({
      method: 'post',
      url: '/auth/sign-out',
      data,
    }),
};
