import { RootState } from '@/store/rootReducer';

export const getInitialized = (state: RootState) => state.app.initialize;
export const getIsAPIConnected = (state: RootState) => state.app.isAPIConnected;
