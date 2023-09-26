import _axios, { AxiosError, AxiosInstance } from 'axios';
import ENV from '@/configs';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { store } from '@/store';
// import {authActions} from '@/bus/auth';

const axios: AxiosInstance = _axios.create({
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 8000,
  baseURL: `${ENV.BASE_URL}`,
});

axios.interceptors.request.use(
  async config => {
    if (config.headers) {
      const token = await AsyncStorage.getItem('TOKEN');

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
    if (error.response?.status === 401) {
      // store.dispatch(authActions.logoutAsync({}));
    }
    return Promise.reject(error);
  },
);

export default axios;
