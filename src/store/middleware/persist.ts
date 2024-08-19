import AsyncStorage from '@react-native-async-storage/async-storage';
import { Reducer } from '@reduxjs/toolkit';
import { PersistConfig, persistReducer } from 'redux-persist';
import { RootState } from '../rootReducer';

export const createPersistReducer = (
  reducer: Reducer,
  key: string,
  config?: PersistConfig<RootState>,
): typeof reducer =>
  persistReducer(
    {
      ...config,
      key: `${key}_v2`,
      storage: AsyncStorage,
    },
    reducer,
  );
