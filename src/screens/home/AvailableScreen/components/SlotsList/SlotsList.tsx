import { ComponentType } from 'react';
import { FlatList, ListRenderItem } from 'react-native';
import { getStyles } from './styles';
import { Slot } from '@/bus/availability';

interface SlotCardComponentProps {
  slot: Slot;
  onPress?: (slot: Slot) => void;
}

interface SlotsListProps {
  data: Slot[];
  onSlotPress?: (slot: Slot) => void;
  CardComponent: ComponentType<SlotCardComponentProps>;
}

export const SlotsList = ({
  data,
  onSlotPress,
  CardComponent,
}: SlotsListProps) => {
  const styles = getStyles();

  const renderItem: ListRenderItem<Slot> = ({ item }) => (
    <CardComponent slot={item} onPress={onSlotPress} />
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
