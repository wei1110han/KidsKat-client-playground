import axios, { AxiosError } from 'axios';
import { API_BASE } from '@env';
import { store } from '@/store';
import { authActions, authSelectors } from '@/bus/auth';
import { isApiError } from '@/guards';
import { Platform } from 'react-native';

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
  axios.defaults.baseURL = `${'http://192.168.1.5:9090'}/api`;
  // axios.defaults.baseURL = `${'http://192.168.0.104:9090'}/api`;

  axios.defaults.timeout = 8000;

  axios.interceptors.request.use(
    async config => {
      if (config.headers) {
        const token = authSelectors.getToken(store.getState());

        if (token) {
          config.headers.Authorization = `${token}`;
        }

        console.log(
          Platform.OS,
          config.url,
          new Date().getTimezoneOffset() / 60,
        );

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
      console.log(error.response);

      if (
        error.response?.status === 401 &&
        !AUTH_ROUTES.includes(error.config?.url as string)
      ) {
        store.dispatch(authActions.signOutAsync());
      }
      if (error.response?.status === 400 && isApiError(error.response.data)) {
        console.info(error.response.data.error);
        console.info(error.request);
        console.info(error.response);
      }
      return Promise.reject(error);
    },
  );
};
