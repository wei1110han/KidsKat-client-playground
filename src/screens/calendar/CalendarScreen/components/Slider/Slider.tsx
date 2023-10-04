import { format } from 'date-fns';
import { useEffect, useMemo, useRef, useState } from 'react';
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

export const Slider = () => {
  const [dates, setDates] = useState(getDates());
  const [index, setIndex] = useState(1);

  const { width } = useWindowDimensions();
  const ref = useRef<ScrollView>(null);

  const onMomentumScroll = async ({
    nativeEvent,
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = Math.ceil(nativeEvent.contentOffset.x / width);
    setIndex(index);

    if (index !== 1 && index !== dates.length) return;

    const isLeftSwipe = index === 1;

    const date = dates[isLeftSwipe ? 0 : dates.length - 1];

    if (!date) return;

    const [first, _, last] = getDates(new Date(date));
    console.log(dates);

    setDates(prev => (!isLeftSwipe ? [...prev, last] : [first, ...prev]));

    // if (isLeftSwipe) {
    //   setTimeout(() => {
    //     console.log(dates);

    //     ref.current?.scrollTo({ x: width * 2, animated: false });
    //   }, 100);
    // }
  };

  const nextDateBeforeStart = useMemo(
    () => getDates(new Date(dates[0]))[0],
    [dates],
  );
  const nextDateAfterLast = useMemo(
    () => getDates(new Date(dates[dates.length - 1]))[2],
    [dates],
  );

  return (
    <ScrollView
      ref={ref}
      onMomentumScrollEnd={onMomentumScroll}
      horizontal
      pagingEnabled
      disableIntervalMomentum
      onScrollAnimationEnd={() => {
        console.log('e');
      }}
      onContentSizeChange={() => {
        if (index === 1) {
          ref.current?.scrollTo({ x: width * 2, animated: false });
        }
      }}
      showsHorizontalScrollIndicator={false}>
      <Slide date={nextDateBeforeStart} />
      {dates.map(date => (
        <Slide key={date} date={date} />
      ))}
      <Slide date={nextDateAfterLast} />
    </ScrollView>
  );
};
