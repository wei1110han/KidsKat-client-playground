import { RootState } from '@/store';

export const availabilitySelectors = {
  getFriendSlots: (state: RootState) => state.availability.friendSlots,
  getUserSlots: (state: RootState) => state.availability.userSlots,
};
