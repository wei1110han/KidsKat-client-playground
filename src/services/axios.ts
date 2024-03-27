import axios, { AxiosError } from 'axios';
import { API_BASE, API_BASE_DEV } from '@env';
import { store } from '@/store';
import { authActions, authSelectors } from '@/bus/auth';
import { isApiError } from '@/guards';

const AUTH_ROUTES = [
  '/auth/sign-out',
  '/auth/sign-in',
  '/auth/sign-up',
  '/auth/verify',
  '/auth/resend-code',
];

export const init = () => {
  console.log(API_BASE);

  // axios.defaults.baseURL = `${API_BASE}/api`;
  axios.defaults.baseURL = `${API_BASE_DEV}/api`;

  // axios.defaults.baseURL = `${'http://192.168.1.6:9090'}/api`;
  // axios.defaults.baseURL = `${'http://192.168.0.104:9090'}/api`;

  axios.defaults.timeout = 8000;

  axios.interceptors.request.use(
    async config => {
      if (config.headers) {
        const token = authSelectors.getToken(store.getState());

        if (token) {
          config.headers.Authorization = `${token}`;
        }

        config.headers['timezoneOffset'] = new Date().getTimezoneOffset() / 60;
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

      if (error.response?.status === 400 && isApiError(error.response.data)) {
      }

      if (error.response?.status !== 401) {
        console.info('\n');
        console.log(
          'server data response:\n',
          JSON.stringify(error.response?.data),
          '\n',
        );
        console.log('request body:\n', error.config?.data, '\n');
        console.log('params:\n', error.config?.params, '\n');
        console.log('url:\n', error.config?.url, '\n');
        console.info('\n');
      }

      return Promise.reject(error);
    },
  );
};
