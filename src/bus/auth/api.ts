import axios from '@/services/axios';
import { Auth } from './namespace';

export const apiAuth = {
  signUp: (data: Auth.ReqSignUp) =>
    axios({
      method: 'post',
      url: '',
      data,
    }),
};
