import { configureStore } from '@reduxjs/toolkit';

import createRootReducer from './rootReducer';

import { persistStore } from 'redux-persist';
import { useDispatch } from 'react-redux';

export const store = configureStore({
  reducer: createRootReducer,
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware({ serializableCheck: false, thunk: true }),
});

export const persistor = persistStore(store);
