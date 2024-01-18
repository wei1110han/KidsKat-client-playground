import { RootState } from '@/store/rootReducer';

export const getDate = (state: RootState) => state.refresh.date;
