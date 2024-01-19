import { createAsyncThunk } from '@reduxjs/toolkit';
import { Refresh } from '../namespace';
import { refreshSelectors } from '..';
import { RootState } from '@/store/rootReducer';

export const callActions = createAsyncThunk(
  'refresh/callActions',
  async ({ type }: Refresh.ReqCallActions, { dispatch, getState }) => {
    const actions = refreshSelectors.getActionsByType(type)(
      getState() as RootState,
    );

    await Promise.all(
      actions.map(async ({ action, payload }) => {
        await dispatch(action(payload));
      }),
    );

    console.log(actions);

    return type;
  },
);
