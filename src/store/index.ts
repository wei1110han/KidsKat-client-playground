import { configureStore } from '@reduxjs/toolkit';

import createRootReducer from './rootReducer';

import { persistStore } from 'redux-persist';

export const store = configureStore({
  reducer: createRootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({
      serializableCheck: false,
      thunk: true,
      immutableCheck: false,
    }),
});

export const persistor = persistStore(store);

export type { RootState } from './rootReducer';
