import { UseScrollReturn } from '@/hooks';
import { VirtualizedList, VirtualizedListProps } from 'react-native';
import { Month } from './components';
import { Dispatch, SetStateAction } from 'react';
import { Event } from '@/bus/event';

interface FullSchedule {
  events: Event.Item[];
  date: string;
}

interface Props {
  scroll: UseScrollReturn;
  subtrahend: number;
  style?: VirtualizedListProps<unknown>['style'];
  onOpenFullSchedule: Dispatch<SetStateAction<FullSchedule | null>>;
}

export const Calendar = ({
  scroll,
  subtrahend,
  style,
  onOpenFullSchedule,
}: Props) => {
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
        <Month
          onOpenFullSchedule={onOpenFullSchedule}
          subtrahend={subtrahend}
          date={scroll.dates[index]}
        />
      )}
    />
  );
};
