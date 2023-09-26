import { combineReducers, createSlice } from '@reduxjs/toolkit';
import { createPersistReducer } from './middleware/persist';
import { AppState } from '@/bus/app/types';
import { UiState } from '@/bus/ui/types';
import { uiReducer } from '@/bus/ui';
import { authReducer } from '@/bus/auth';
import { AuthState } from '@/bus/auth/types';

const appReducer = createSlice({ name: 'app', initialState: {}, reducers: {} });

const rootReducer = combineReducers({
  app: createPersistReducer(appReducer.reducer, 'APP'),
  ui: uiReducer,
  auth: authReducer,
});

export type RootState = {
  app: AppState;
  ui: UiState;
  auth: AuthState;
};

export default rootReducer;
