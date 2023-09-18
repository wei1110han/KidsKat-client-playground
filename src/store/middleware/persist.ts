import AsyncStorage from '@react-native-async-storage/async-storage';
import { Reducer } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';

export const createPersistReducer = (reducer: Reducer, key: string) =>
  persistReducer(
    {
      key,
      storage: AsyncStorage,
    },
    reducer
  );
