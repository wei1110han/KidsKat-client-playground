import { format } from 'date-fns';
import { useEffect, useRef, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  VirtualizedList,
  useWindowDimensions,
} from 'react-native';

import { Slide } from '../Slide';
import { useSelector } from 'react-redux';
import { familySelectors } from '@/bus/family';

const getPrevDate = (date: Date) => {
  const _date = new Date(date);

  _date.setMonth(_date.getMonth() - 1);
  return format(_date, 'yyyy-MM-dd');
};

const getNextDate = (date: Date) => {
  const _date = new Date(date);

  _date.setMonth(_date.getMonth() + 1);
  return format(_date, 'yyyy-MM-dd');
};

const getDates = (date = new Date()) => [
  getPrevDate(date),
  format(date, 'yyyy-MM-dd'),
  getNextDate(date),
];

export const Slider = () => {
  const [dates, setDates] = useState(getDates());
  const { width } = useWindowDimensions();

  const ref = useRef<VirtualizedList<unknown>>(null);

  const onMomentumScrollEnd = ({
    nativeEvent,
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = nativeEvent.contentOffset.x / width;
    setDates(prev => (prev[index] ? getDates(new Date(prev[index])) : prev));
  };

  useEffect(() => {
    ref.current?.scrollToOffset({ offset: width, animated: false });
  }, [dates]);

  return (
    <VirtualizedList
      ref={ref}
      initialNumToRender={3}
      showsHorizontalScrollIndicator={false}
      horizontal
      pagingEnabled
      onMomentumScrollEnd={onMomentumScrollEnd}
      getItem={() => dates}
      getItemCount={() => 3}
      keyExtractor={(_, index) => dates[index]}
      renderItem={({ index }) => {
        return <Slide date={dates[index]} />;
      }}
    />
  );
};
