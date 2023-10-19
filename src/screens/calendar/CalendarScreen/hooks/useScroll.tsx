import { RefObject, useEffect, useRef, useState } from 'react';
import { getDates } from '../helpers';
import {
  NativeScrollEvent,
  NativeSyntheticEvent,
  VirtualizedList,
  useWindowDimensions,
} from 'react-native';
import { DateObject } from '../helpers/getDates';

export interface Scroll {
  ref: RefObject<VirtualizedList<unknown>>;
  onMomentumScrollEnd: (e: NativeSyntheticEvent<NativeScrollEvent>) => void;
  dates: DateObject[];
}

export const useScroll = () => {
  const [dates, setDates] = useState(getDates());
  const { width } = useWindowDimensions();

  const ref = useRef<VirtualizedList<unknown>>(null);

  const onMomentumScrollEnd = ({
    nativeEvent,
  }: NativeSyntheticEvent<NativeScrollEvent>) => {
    const index = nativeEvent.contentOffset.x / width;
    setDates(prev =>
      prev[index] ? getDates(new Date(prev[index]?.date)) : prev,
    );
  };

  useEffect(() => {
    ref.current?.scrollToOffset({ offset: width, animated: false });
  }, [dates]);

  return { ref, onMomentumScrollEnd, dates };
};
