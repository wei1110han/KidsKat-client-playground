import { RootState } from '@/store/rootReducer';

export const getItems = (state: RootState) => state.group.items;
export const getDetail = (state: RootState) => state.group.detail;
