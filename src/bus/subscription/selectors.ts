import { RootState } from '@/store/rootReducer';

export const getItems = (state: RootState) => state.subscription.items;
export const getIsBought = (state: RootState) => state.subscription.isBought;
