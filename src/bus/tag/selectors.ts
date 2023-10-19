import { RootState } from '@/store/rootReducer';

export const getItems = (state: RootState) => state.tag.items;
export const getDetail = (state: RootState) => state.tag.detail;
