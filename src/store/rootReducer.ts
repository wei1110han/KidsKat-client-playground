import { combineReducers, createSlice } from '@reduxjs/toolkit';
import { createPersistReducer } from './middleware/persist';
import { AppState } from '@/bus/app/types';
import { UiState } from '@/bus/ui/types';
import { uiReducer } from '@/bus/ui';
import { authReducer } from '@/bus/auth';
import { AuthState } from '@/bus/auth/types';
import { appReducer } from '@/bus/app';
import { childReducer } from '@/bus/child';
import { ChildState } from '@/bus/child/types';

const rootReducer = combineReducers({
  app: createPersistReducer(appReducer, 'APP'),
  auth: createPersistReducer(authReducer, 'AUTH'),
  ui: uiReducer,
  child: createPersistReducer(childReducer, 'CHILD'),
});

export type RootState = {
  app: AppState;
  ui: UiState;
  auth: AuthState;
  child: ChildState;
};

export default rootReducer;
