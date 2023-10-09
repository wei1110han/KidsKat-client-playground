import { RootState } from '@/store/rootReducer';

export const getItems = (state: RootState) => state.family.items;
export const getDetail = (state: RootState) => state.family.detail;
export const getMyDetail = (state: RootState) => state.family.myDetail;
