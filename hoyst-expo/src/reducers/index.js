import { combineReducers } from 'redux';
import AuthReducer from './AuthReducer';
import BuildingsReducer from './BuildingsReducer';

export default combineReducers({
  auth: AuthReducer,
  buildings: BuildingsReducer
});
