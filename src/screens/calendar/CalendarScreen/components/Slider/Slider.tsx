import { format } from 'date-fns';
import { useEffect, useMemo, useRef, useState } from 'react';
import { VirtualizedList } from 'react-native';

import { Slide } from '../Slide';

import Swiper from 'react-native-swiper';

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

  const ref = useRef<Swiper>(null);

  const nextDateBeforeStart = useMemo(
    () => getDates(new Date(dates[0]))[0],
    [dates],
  );
  const nextDateAfterLast = useMemo(
    () => getDates(new Date(dates[dates.length - 1]))[2],
    [dates],
  );

  const onIndexChange = (index: number) => {
    setIndex(index);

    if (!index || index === dates.length - 1) {
      setDates(prev =>
        !index ? [nextDateBeforeStart, ...prev] : [...prev, nextDateAfterLast],
      );
    }
  };

  useEffect(() => {
    if (!index) {
      ref.current?.scrollBy(1, false);

      const date = new Date().getTime();

      return () => {
        console.log(new Date().getTime() - date);
      };
    }
  }, [index]);

  return (
    <Swiper
      ref={ref}
      onIndexChanged={onIndexChange}
      index={1}
      loop={false}
      horizontal
      renderPagination={() => <></>}>
      {dates.map(date => (
        <Slide key={date} date={date} />
      ))}
    </Swiper>
  );
};
