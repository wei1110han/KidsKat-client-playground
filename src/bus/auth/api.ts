import axios from '@/services/axios';
import { Auth } from './namespace';
import { AxiosPromise } from 'axios';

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
      url: '/auth/resend-code',
      data,
    }),

  validateCode: (
    data: Auth.ReqValidateCode,
  ): AxiosPromise<Auth.ResValidateCode> =>
    axios({
      method: 'post',
      url: '/auth/verify',
      data,
    }),

  signOut: (): AxiosPromise =>
    axios({
      method: 'post',
      url: '/auth/sign-out',
    }),
};
