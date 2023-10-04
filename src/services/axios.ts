import _axios, { AxiosError, AxiosInstance } from 'axios';
import ENV from '@/configs';
import { store } from '@/store';
import { authActions, authSelectors } from '@/bus/auth';

const AUTH_ROUTES = [
  '/auth/sign-out',
  '/auth/sign-in',
  '/auth/sign-up',
  '/auth/verify',
  '/auth/resend-code',
];

const axios: AxiosInstance = _axios.create({
  timeout: 8000,
  baseURL: `${ENV.BASE_URL}/api`,
});

axios.interceptors.request.use(
  async config => {
    if (config.headers) {
      const token = authSelectors.getToken(store.getState());

      console.log(token);

      if (token) {
        config.headers.Authorization = `${token}`;
      }
    }
    return config;
  },
  error => {
    return Promise.reject(error);
  },
);

axios.interceptors.response.use(
  function (response) {
    return response;
  },
  function (error: AxiosError) {
    if (
      error.response?.status === 401 &&
      !AUTH_ROUTES.includes(error.config?.url as string)
    ) {
      store.dispatch(authActions.signOutAsync());
    }
    return Promise.reject(error);
  },
);

export default axios;
