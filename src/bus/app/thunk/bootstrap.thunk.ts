import { getToken } from '@/bus/auth/selectors';
import { userActions } from '@/bus/user';
import { RootState } from '@/store/rootReducer';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { reset as resetAction } from './reset.thunk';
import { reset } from '@/navigation/helpers/RootNavigator';
import { familyActions } from '@/bus/family';
import { tagActions } from '@/bus/tag';
import { subscriptionActions } from '@/bus/subscription';
import { notificationActions } from '@/bus/notification';
import { Routes } from '@/navigation/helpers/Routes';
import SplashScreen from 'react-native-bootsplash';

export const bootstrap = createAsyncThunk(
  'app/bootstrap',
  async (_, { dispatch, getState }) => {
    try {
      const token = getToken(getState() as RootState);

      await Promise.allSettled([
        token && dispatch(userActions.fetchMeAsync()),
        token && dispatch(familyActions.fetchDetailAsync({})),
      ]);

      dispatch(subscriptionActions.fetchItemsAsync({}));

      token && dispatch(tagActions.fetchItemsAsync({}));
      token && dispatch(notificationActions.fetchItemsAsync({}));
      if (!token) {
        reset({ routes: [{ name: Routes.AUTH_NAVIGATOR }] });
        dispatch(resetAction());
      }
    } catch (e) {
      console.log('error app bootstrap thunk', e);
    } finally {
      SplashScreen.hide({ fade: true });
    }
  },
);
