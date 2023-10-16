import { RootState } from '@/store/rootReducer';

export const getItems = (state: RootState) => state.friend.items;
export const getFullItems = (state: RootState) => state.friend.fullItems;
