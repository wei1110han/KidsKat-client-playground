import axios from '@/services/axios';
import { Auth } from './namespace';

export const apiAuth = {
  signUp: (data: Auth.ReqSignUp) =>
    axios({
      method: 'post',
      url: '/',
      data,
    }),

  signIn: (data: Auth.ReqSignIn) =>
    axios({
      method: 'post',
      url: '',
      data,
    }),

  resendCode: (data: Auth.ReqResendCode) =>
    axios({
      method: 'post',
      url: '',
      data,
    }),

  validateCode: (data: Auth.ReqValidateCode) =>
    axios({
      method: 'post',
      url: '',
      data,
    }),
};
