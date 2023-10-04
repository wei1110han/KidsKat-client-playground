import { authSelectors } from '@/bus/auth';
import { userActions } from '@/bus/user';
import { RootState } from '@/store/rootReducer';
import { createAsyncThunk } from '@reduxjs/toolkit';
import { appActions } from '../slice';
import { Routes, reset } from '@/navigation';

export const bootstrap = createAsyncThunk(
  'app/bootstrap',
  async (_, { dispatch, getState }) => {
    try {
      dispatch(appActions.toggleInitialize(false));
      const token = authSelectors.getToken(getState() as RootState);

      if (token) {
        await Promise.allSettled([dispatch(userActions.fetchMeAsync())]);
      } else {
        reset({ routes: [{ name: Routes.AUTH_NAVIGATOR }] });
        dispatch(userActions.saveMe(null));
      }
    } catch (e) {
      console.log('error app bootstrap thunk', e);
    }
  },
);
