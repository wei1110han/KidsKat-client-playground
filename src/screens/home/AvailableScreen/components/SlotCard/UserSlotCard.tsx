import { ViewMode } from '@/screens/home/constants';
import { FC } from 'react';
import { SlotCard } from './SlotCard';
import { Slot } from '@/bus/availability';

interface UserSlotCardProps {
  slot: Slot;
  onPress?: (slot: Slot) => void;
}

export const UserSlotCard: FC<UserSlotCardProps> = ({ slot, onPress }) => {
  return <SlotCard slot={slot} onPress={onPress} variant={ViewMode.Mine} />;
};
