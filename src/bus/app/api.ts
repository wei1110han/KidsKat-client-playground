import axios, { AxiosPromise } from 'axios';
import { App } from './namespace';

export const apiApp = {
  checkAPIConnection: (): AxiosPromise<App.ResCheckAPIConnection> =>
    axios({
      url: '/health',
    }),
};
