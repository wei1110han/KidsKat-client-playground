import { format } from 'date-fns';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  ScrollView,
  View,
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

export const Slider = () => {
  const [dates, setDates] = useState(getDates());
  const [currentIndex, setCurrentIndex] = useState(1);

  const { width } = useWindowDimensions();
  const ref = useRef<ScrollView>(null);

  useEffect(() => {
    ref.current?.scrollTo({ x: width * 2, animated: false });
  }, []);

  const onMomentumScroll = ({
    nativeEvent,
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.ceil(nativeEvent.contentOffset.x / width);

    setCurrentIndex(index);

    if (index !== 1 && index !== dates.length) return;

    const isLeftSwipe = index === 1;

    const date = dates[isLeftSwipe ? 0 : dates.length - 1];

    if (!date) return;

    const [first, _, last] = getDates(new Date(date));

    setDates(prev => (!isLeftSwipe ? [...prev, last] : [first, ...prev]));

    // if (isLeftSwipe) {
    //   setTimeout(() => {
    //     ref.current?.scrollTo({ x: width * 2, animated: false });
    //   }, 100);
    // }
  };

  useLayoutEffect(() => {
    if (currentIndex === 1 && dates.length > 3) {
      ref.current?.scrollTo({ x: width * 2, animated: false });
    }
  }, [currentIndex, dates]);

  return (
    <ScrollView
      ref={ref}
      onMomentumScrollEnd={onMomentumScroll}
      horizontal
      pagingEnabled
      disableIntervalMomentum
      // maintainVisibleContentPosition={
      //   {
      //     // minIndexForVisible: dates.length - 1,
      //   }
      // }
      showsHorizontalScrollIndicator={false}>
      <View style={{ width }} />
      {dates.map((date, i) => (
        <Slide key={date} date={date} />
      ))}
      <View style={{ width }} />
    </ScrollView>
  );
};
