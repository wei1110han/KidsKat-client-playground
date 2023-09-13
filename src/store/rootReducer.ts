import {combineReducers, createSlice} from '@reduxjs/toolkit';
import {createPersistReducer} from './middleware/persist';

const appReducer = createSlice({name: 'app', initialState: {}, reducers: {}});

const rootReducer = combineReducers({
  app: createPersistReducer(appReducer.reducer, 'APP'),
});

export default rootReducer;
