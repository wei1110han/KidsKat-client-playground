import { UseScrollReturn } from '@/hooks';
import { VirtualizedList, VirtualizedListProps } from 'react-native';
import { Month } from './components';

interface Props {
  scroll: UseScrollReturn;
  subtrahend: number;
  style?: VirtualizedListProps<unknown>['style'];
}

export const Calendar = ({ scroll, subtrahend, style }: Props) => {
  return (
    <VirtualizedList
      ref={scroll.ref}
      style={style}
      initialNumToRender={3}
      showsHorizontalScrollIndicator={false}
      horizontal
      pagingEnabled
      onMomentumScrollEnd={scroll.onMomentumScrollEnd}
      getItem={() => scroll.dates}
      getItemCount={() => 3}
      keyExtractor={(_, index) => scroll.dates[index].date}
      renderItem={({ index }) => (
        <Month subtrahend={subtrahend} date={scroll.dates[index]} />
      )}
    />
  );
};
