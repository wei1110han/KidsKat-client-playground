import { RootState } from '@/store/rootReducer';

export const getItems = (state: RootState) => state.child.items;
export const getDetail = (state: RootState) => state.child.detail;
