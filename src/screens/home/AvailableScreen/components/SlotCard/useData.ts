import { useCallback } from 'react';
import { ViewMode } from '@/screens/home/constants';
import { Slot } from '@/bus/availability';

interface UseDataProps {
  slot: Slot;
  variant: ViewMode;
  onPress?: (slot: Slot) => void;
}

export const useData = ({ slot, variant, onPress }: UseDataProps) => {
  const handlePress = useCallback(() => {
    onPress?.(slot);
  }, [onPress, slot]);

  const showBadge = variant === ViewMode.Mine;

  return {
    handlePress,
    showBadge,
  };
};
