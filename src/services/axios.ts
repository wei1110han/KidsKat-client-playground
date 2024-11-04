import axios, { AxiosError } from 'axios';
import { API_BASE_DEV, API_BASE_PROD, API_BASE_STAGE } from '@env';
import { store } from '@/store';
import { authActions, authSelectors } from '@/bus/auth';
import { isApiError } from '@/guards';
import { appActions } from '@/bus/app';

const AUTH_ROUTES = [
  '/auth/sign-out',
  '/auth/sign-in',
  '/auth/sign-up',
  '/auth/verify-code',
  '/auth/send-code',
];

export const init = () => {
  axios.defaults.baseURL = `${API_BASE_DEV}/api/v1`;
  // axios.defaults.baseURL = `${API_BASE_PROD}/api/v1`;
  // axios.defaults.baseURL = `${API_BASE_STAGE}/api/v1`;

  // axios.defaults.baseURL = `${'http://192.168.50.107:9000'}/api/v1`;

  // axios.defaults.baseURL = `${'http://localhost:9000'}/api/v1`;
  // axios.defaults.baseURL = `${'http://192.168.31.194:9000'}/api/v1`;

  axios.defaults.timeout = 12000;

  axios.interceptors.request.use(
    async config => {
      if (config.headers) {
        const token = authSelectors.getToken(store.getState());

        if (token) {
          config.headers.Authorization = `Bearer ${token}`;

          // config.headers.Authorization = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjEyLCJmYW1pbHlJZCI6MTYsImlhdCI6MTcxNzQxMDQxNSwiZXhwIjoxNzQ4OTQ2NDE1fQ.3x5lgdOynTjdFFl3IuLReqpILounuW-pCYmTGnY1brs`;
          // config.headers.Authorization = `Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySWQiOjUsImZhbWlseUlkIjo5LCJpYXQiOjE3MTc0MTAxMjEsImV4cCI6MTc0ODk0NjEyMX0.8B9SADgY1o5pYwBAIvf13g2fL49B1Fi9UJeFIiMjWKI`;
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
      store.dispatch(appActions.toggleIsAPIConnected(true));

      return response;
    },
    function (error: AxiosError) {
      console.log(error.code);

      if (error.code === 'ERR_NETWORK' || error.response?.status === 502) {
        store.dispatch(appActions.toggleIsAPIConnected(false));
      }

      if (
        error.response?.status === 401 &&
        !AUTH_ROUTES.includes(error.config?.url as string)
      ) {
        store.dispatch(authActions.signOutAsync());
      }

      if (error.response?.status === 400 && isApiError(error.response.data)) {
      }

      if (error.response?.status !== 401) {
        console.log(
          'url: ',
          error.config?.url,
          '\n',
          JSON.stringify(error.response?.data || {}),
        );
      }

      return Promise.reject(error);
    },
  );
};
