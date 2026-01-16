import { ViewMode } from '@/screens/home/constants';
import { FC } from 'react';
import { SlotCard } from './SlotCard';
import { Slot } from '@/bus/availability';

interface FriendSlotCardProps {
  slot: Slot;
  onPress?: (slot: Slot) => void;
}

export const FriendSlotCard: FC<FriendSlotCardProps> = ({ slot, onPress }) => {
  return <SlotCard slot={slot} onPress={onPress} variant={ViewMode.Friends} />;
};
