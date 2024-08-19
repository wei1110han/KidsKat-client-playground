import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiApp } from '../api';

export const checkAPIConnection = createAsyncThunk(
  'app/checkAPIConnection',
  async () => {
    try {
      const response = await apiApp.checkAPIConnection();

      return response.data.status === 'ok';
    } catch (e) {
      console.log('error check API connection', e);

      return false;
    }
  },
);
