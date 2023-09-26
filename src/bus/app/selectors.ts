import { RootState } from '@/store/rootReducer';

export const getInitialize = (state: RootState) => state.app.initialize;
export const getWasOnBoarder = (state: RootState) => state.app.wasOnBoarded;
