import { FlatList, ListRenderItem } from 'react-native';
import { getStyles } from './styles';
import { Slot } from '@/bus/availability';
import { ViewMode } from '@/screens/home/constants';
import { SlotCard } from '../SlotCard';

interface SlotsListProps {
  data: Slot[];
  onSlotPress?: (slot: Slot) => void;
  variant: ViewMode;
}

export const SlotsList = ({ data, onSlotPress, variant }: SlotsListProps) => {
  const styles = getStyles();

  const renderItem: ListRenderItem<Slot> = ({ item }) => (
    <SlotCard slot={item} onPress={onSlotPress} variant={variant} />
  );

  return (
    <FlatList
      data={data}
      renderItem={renderItem}
      keyExtractor={item => item.id}
      showsVerticalScrollIndicator={false}
      contentContainerStyle={styles.listContent}
    />
  );
};
