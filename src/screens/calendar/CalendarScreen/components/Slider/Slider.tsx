import { format } from 'date-fns';
import { useEffect, useRef, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  useWindowDimensions,
} from 'react-native';
import { Slide } from '../Slide';

const getDates = (date = new Date()) => {
  const currentDate = format(date, 'yyyy-MM-dd');

  date.setMonth(date.getMonth() - 1);
  const prevDate = format(date, 'yyyy-MM-dd');

  date.setMonth(date.getMonth() + 2);
  const nextDate = format(date, 'yyyy-MM-dd');

  return [prevDate, currentDate, nextDate];
};

const getInitial = () => {
  const arr = getDates();
  const [start] = getDates(new Date(arr[0]));
  const last = getDates(new Date(arr[2]))[2];

  //   return [start, ...arr, last];
};

export const Slider = () => {
  const [dates, setDates] = useState(getDates());

  const { width } = useWindowDimensions();
  const ref = useRef<ScrollView>(null);

  useEffect(() => {
    ref.current?.scrollTo({ x: width, animated: false });
  }, []);

  const onMomentumScroll = ({
    nativeEvent,
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = nativeEvent.contentOffset.x / (width - 1);

    console.log(index);

    if (!(index - 1) && index + 1 !== dates.length - 1) return;

    const date = dates[index === 1 ? 0 : dates.length - 1];

    if (!date) return;

    const [first, _, last] = getDates(new Date(date));

    // setDates(prev => (index ? [...prev, last] : [first, ...prev]));
  };

  return (
    <ScrollView
      ref={ref}
      onMomentumScrollEnd={onMomentumScroll}
      horizontal
      pagingEnabled
      showsHorizontalScrollIndicator={false}>
      {dates.map(date => (
        <Slide key={date} date={date} />
      ))}
    </ScrollView>
  );
};
