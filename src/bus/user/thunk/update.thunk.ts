import { uiActions } from '@/bus/ui';
import { getTypedError } from '@/helpers';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { apiUser } from '../api';
import { User } from '../namespace';
import { familyActions } from '@/bus/family';
import { userActions } from '../slice';

export const updateItem = createAsyncThunk(
  'users/updateItem',
  async (payload: User.ReqUpdateItem, { dispatch }) => {
    try {
      dispatch(uiActions.toggleLoader({ name: 'user_actions', loading: true }));

      await apiUser.updateItem(payload);

      if (!payload.data.phoneNumber) {
        await dispatch(familyActions.fetchDetailAsync({}));
      }
    } catch (e) {
      console.log('error update user item', e);

      return getTypedError(e);
    } finally {
      dispatch(
        uiActions.toggleLoader({ name: 'user_actions', loading: false }),
      );
    }
  },
);

export const updateDeviceToken = createAsyncThunk(
  'users/updateDeviceToken',
  async (payload: User.ReqUpdateDeviceToken) => {
    try {
      await apiUser.updateDeviceToken(payload);
    } catch (e) {
      console.log('error update user device token', e);
    }
  },
);

export const updateSettings = createAsyncThunk(
  'users/updateSettings',
  async (payload: User.ReqUpdateSettings, { dispatch }) => {
    try {
      const response = await apiUser.updateSettings(payload);

      return payload;
    } catch (e) {
      console.log('error update user settings', e);

      return getTypedError(e);
    }
  },
);

export const updateShowQuickTour = createAsyncThunk(
  'users/updateShowQuickTour',
  async (payload: boolean, { dispatch }) => {
    try {
      await Promise.all([
        apiUser.updateShowQuickTour({ hasCompletedOnboarding: payload }),
        dispatch(userActions.fetchMeAsync()),
      ]);

      return payload;
    } catch (e) {
      console.log('error update hasCompletedOnboarding', e);

      return getTypedError(e);
    }
  },
);
