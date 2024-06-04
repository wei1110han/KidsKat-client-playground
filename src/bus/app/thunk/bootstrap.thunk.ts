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
import { inviteActions } from '@/bus/invite';
import { Routes } from '@/navigation/helpers/Routes';
import SplashScreen from 'react-native-splash-screen';

export const bootstrap = createAsyncThunk(
  'app/bootstrap',
  async (_, { dispatch, getState }) => {
    try {
      const token = getToken(getState() as RootState);

      console.log(token);

      if (token) {
        await Promise.allSettled([
          dispatch(userActions.fetchMeAsync()),
          dispatch(familyActions.fetchDetailAsync({})),
          dispatch(tagActions.fetchItemsAsync({})),
          // dispatch(subscriptionActions.fetchItemsAsync({})),
          dispatch(notificationActions.fetchItemsAsync({})),
        ]);
      } else {
        reset({ routes: [{ name: Routes.AUTH_NAVIGATOR }] });
        dispatch(resetAction());
      }
    } catch (e) {
      console.log('error app bootstrap thunk', e);
    } finally {
      SplashScreen.hide();
    }
  },
);
